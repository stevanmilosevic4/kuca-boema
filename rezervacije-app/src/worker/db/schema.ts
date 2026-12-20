/**
 * Šema baze (Cloudflare D1 / SQLite).
 *
 * Pravila:
 * - Svaka tabela ima restaurant_id: model dozvoljava više lokala, interfejs ne.
 * - Datum i vreme rezervacije su lokalno vreme Beograda: date "2026-12-24", time "19:30".
 * - Vremenske oznake (kreirano, potvrđeno...) su UTC u milisekundama.
 * - Nijedan broj ni tekst iz briefa nije u kodu: sve je u restaurants.settings.
 */
import { sql } from "drizzle-orm";
import {
  index,
  integer,
  primaryKey,
  sqliteTable,
  text,
  uniqueIndex,
} from "drizzle-orm/sqlite-core";

const id = () =>
  text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID());
const restaurantId = () => text("restaurant_id").notNull();
const createdAt = () =>
  integer("created_at")
    .notNull()
    .default(sql`(unixepoch('subsec') * 1000)`);

// ---------------------------------------------------------------- restoran

export const restaurants = sqliteTable("restaurants", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  address: text("address").notNull(),
  phone: text("phone").notNull(),
  phone2: text("phone2"),
  email: text("email"),
  timezone: text("timezone").notNull().default("Europe/Belgrade"),
  /** JSON: vidi src/shared/settings.ts (RestaurantSettings). */
  settings: text("settings", { mode: "json" }).notNull(),
  createdAt: createdAt(),
});

export const closedDates = sqliteTable(
  "closed_dates",
  {
    restaurantId: restaurantId(),
    date: text("date").notNull(),
    note: text("note"),
  },
  (t) => [primaryKey({ columns: [t.restaurantId, t.date] })],
);

// ---------------------------------------------------------------- sala

export const floors = sqliteTable("floors", {
  id: id(),
  restaurantId: restaurantId(),
  name: text("name").notNull(),
  cols: integer("cols").notNull(),
  rows: integer("rows").notNull(),
  sort: integer("sort").notNull().default(0),
});

/**
 * Sto. Trajni sto ima validDate = null.
 * Spajanje ili deljenje za jedan dan pravi privremene stolove sa validDate
 * (npr. "8a", "8b" ili "5+6"); parentIds su stolovi od kojih su nastali.
 * "Vrati" briše privremene stolove tog dana.
 */
export const tables = sqliteTable(
  "tables",
  {
    id: id(),
    restaurantId: restaurantId(),
    floorId: text("floor_id")
      .notNull()
      .references(() => floors.id),
    name: text("name").notNull(),
    seats: integer("seats"), // prazno dok Zoran ne upiše
    x: integer("x").notNull(),
    y: integer("y").notNull(),
    w: integer("w").notNull().default(1),
    h: integer("h").notNull().default(1),
    active: integer("active", { mode: "boolean" }).notNull().default(true),
    validDate: text("valid_date"),
    parentIds: text("parent_ids", { mode: "json" }).$type<string[]>(),
    kind: text("kind", { enum: ["table", "merge", "split"] })
      .notNull()
      .default("table"),
    sort: integer("sort").notNull().default(0),
  },
  (t) => [index("tables_floor_date").on(t.floorId, t.validDate)],
);

export const elements = sqliteTable("elements", {
  id: id(),
  restaurantId: restaurantId(),
  floorId: text("floor_id")
    .notNull()
    .references(() => floors.id),
  kind: text("kind", { enum: ["door", "bar", "kitchen", "other"] }).notNull(),
  label: text("label"),
  x: integer("x").notNull(),
  y: integer("y").notNull(),
  w: integer("w").notNull().default(1),
  h: integer("h").notNull().default(1),
});

// ---------------------------------------------------------------- osoblje

export const users = sqliteTable(
  "users",
  {
    id: id(),
    restaurantId: restaurantId(),
    name: text("name").notNull(),
    email: text("email"),
    passwordHash: text("password_hash"),
    pinHash: text("pin_hash"),
    role: text("role", { enum: ["manager", "host", "waiter"] }).notNull(),
    status: text("status", { enum: ["active", "revoked"] })
      .notNull()
      .default("active"),
    /** Na koje događaje osoba prima push: new_request, access_request, waiting, late. */
    pushEvents: text("push_events", { mode: "json" })
      .$type<string[]>()
      .notNull()
      .default(sql`'[]'`),
    theme: text("theme", { enum: ["light", "dark", "system"] })
      .notNull()
      .default("system"),
    createdAt: createdAt(),
    approvedBy: text("approved_by"),
  },
  (t) => [uniqueIndex("users_email").on(t.restaurantId, t.email)],
);

export const devices = sqliteTable("devices", {
  id: id(),
  restaurantId: restaurantId(),
  userId: text("user_id").references(() => users.id),
  tokenHash: text("token_hash").notNull().unique(),
  label: text("label"),
  inVenue: integer("in_venue", { mode: "boolean" }).notNull().default(false),
  lastSeenAt: integer("last_seen_at"),
  createdAt: createdAt(),
});

export const sessions = sqliteTable("sessions", {
  id: id(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id),
  deviceId: text("device_id").references(() => devices.id),
  tokenHash: text("token_hash").notNull().unique(),
  expiresAt: integer("expires_at").notNull(),
  lastActiveAt: integer("last_active_at").notNull(),
  createdAt: createdAt(),
});

export const magicLinks = sqliteTable("magic_links", {
  tokenHash: text("token_hash").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id),
  expiresAt: integer("expires_at").notNull(),
  usedAt: integer("used_at"),
});

export const accessRequests = sqliteTable("access_requests", {
  id: id(),
  restaurantId: restaurantId(),
  name: text("name").notNull(),
  deviceId: text("device_id").references(() => devices.id),
  ipHash: text("ip_hash"),
  status: text("status", { enum: ["pending", "approved", "rejected"] })
    .notNull()
    .default("pending"),
  decidedBy: text("decided_by"),
  decidedAt: integer("decided_at"),
  userId: text("user_id"),
  createdAt: createdAt(),
});

export const pushSubscriptions = sqliteTable("push_subscriptions", {
  id: id(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id),
  deviceId: text("device_id").references(() => devices.id),
  endpoint: text("endpoint").notNull().unique(),
  p256dh: text("p256dh").notNull(),
  auth: text("auth").notNull(),
  lastOkAt: integer("last_ok_at"),
  failCount: integer("fail_count").notNull().default(0),
  createdAt: createdAt(),
});

// ---------------------------------------------------------------- gosti i rezervacije

export const guests = sqliteTable(
  "guests",
  {
    id: id(),
    restaurantId: restaurantId(),
    phone: text("phone").notNull(), // E.164, npr. +381605009551
    name: text("name"),
    email: text("email"),
    heardFrom: text("heard_from"),
    note: text("note"),
    createdAt: createdAt(),
  },
  (t) => [
    uniqueIndex("guests_phone").on(t.restaurantId, t.phone),
    index("guests_email").on(t.restaurantId, t.email),
  ],
);

export const RESERVATION_STATUSES = [
  "pending", // na čekanju
  "confirmed", // potvrđena
  "rejected", // odbijena
  "cancelled", // otkazana
  "arrived", // došli
  "no_show", // nisu došli
  "finished", // završena
] as const;

export const reservations = sqliteTable(
  "reservations",
  {
    id: id(),
    restaurantId: restaurantId(),
    guestId: text("guest_id")
      .notNull()
      .references(() => guests.id),
    date: text("date").notNull(),
    time: text("time").notNull(),
    durationMin: integer("duration_min").notNull(),
    partySize: integer("party_size").notNull(),
    // Bajadere: šta je gost uneo i šta je osoblje upisalo
    bajMode: text("baj_mode", { enum: ["none", "grams", "quick"] })
      .notNull()
      .default("none"),
    bajGrams: integer("baj_grams"),
    bajQuick: text("baj_quick"), // "2" | "4" | "6" | "unsure"
    bajText: text("baj_text"),
    bajGramsFinal: integer("baj_grams_final"),
    note: text("note"),
    status: text("status", { enum: RESERVATION_STATUSES })
      .notNull()
      .default("pending"),
    source: text("source", { enum: ["online", "manual", "import"] }).notNull(),
    lang: text("lang", { enum: ["sr", "en"] }).notNull().default("sr"),
    createdAt: createdAt(),
    createdBy: text("created_by"),
    confirmedBy: text("confirmed_by"),
    confirmedAt: integer("confirmed_at"),
    reason: text("reason"), // razlog odbijanja ili otkazivanja
    notifiedVia: text("notified_via"), // sms | viber | whatsapp | email | call
    notifiedBy: text("notified_by"),
    notifiedAt: integer("notified_at"),
    arrivedAt: integer("arrived_at"),
    finishedAt: integer("finished_at"),
    externalRef: text("external_ref"), // za vezu sa kasom kasnije
  },
  (t) => [
    index("res_date").on(t.restaurantId, t.date),
    index("res_status").on(t.restaurantId, t.status),
    index("res_guest").on(t.guestId),
  ],
);

export const reservationTables = sqliteTable(
  "reservation_tables",
  {
    reservationId: text("reservation_id")
      .notNull()
      .references(() => reservations.id, { onDelete: "cascade" }),
    tableId: text("table_id")
      .notNull()
      .references(() => tables.id),
  },
  (t) => [
    primaryKey({ columns: [t.reservationId, t.tableId] }),
    index("rt_table").on(t.tableId),
  ],
);

/** Nezavršeni zahtevi: telefon sačuvan pre slanja forme. */
export const leads = sqliteTable(
  "leads",
  {
    id: id(),
    restaurantId: restaurantId(),
    phone: text("phone").notNull(),
    name: text("name"),
    email: text("email"),
    payload: text("payload", { mode: "json" }),
    status: text("status", { enum: ["open", "called", "converted"] })
      .notNull()
      .default("open"),
    reservationId: text("reservation_id"),
    firstSeenAt: createdAt(),
    lastSeenAt: integer("last_seen_at").notNull(),
  },
  (t) => [index("leads_phone").on(t.restaurantId, t.phone)],
);

// ---------------------------------------------------------------- sistem

export const auditLog = sqliteTable(
  "audit_log",
  {
    id: id(),
    restaurantId: restaurantId(),
    userId: text("user_id"),
    action: text("action").notNull(),
    entity: text("entity").notNull(),
    entityId: text("entity_id"),
    before: text("before", { mode: "json" }),
    after: text("after", { mode: "json" }),
    at: createdAt(),
  },
  (t) => [index("audit_at").on(t.restaurantId, t.at)],
);

export const rateLimits = sqliteTable(
  "rate_limits",
  {
    key: text("key").notNull(),
    window: integer("window").notNull(),
    count: integer("count").notNull().default(0),
  },
  (t) => [primaryKey({ columns: [t.key, t.window] })],
);

export const problemReports = sqliteTable("problem_reports", {
  id: id(),
  restaurantId: restaurantId(),
  userId: text("user_id"),
  text: text("text").notNull(),
  screen: text("screen"),
  createdAt: createdAt(),
});
