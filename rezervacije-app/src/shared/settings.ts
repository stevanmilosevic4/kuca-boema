/**
 * Oblik podešavanja restorana (kolona restaurants.settings).
 *
 * Vrednosti ovde NISU podešavanja koja aplikacija koristi u radu.
 * DEFAULT_SETTINGS služi samo da se baza napuni pri prvom postavljanju
 * (scripts/seed.ts). Posle toga sve se menja u aplikaciji, u Podešavanjima.
 */

/** ISO dan u nedelji: 1 = ponedeljak ... 7 = nedelja. */
export type Weekday = "1" | "2" | "3" | "4" | "5" | "6" | "7";

export interface DayHours {
  open: boolean;
  from: string; // "09:00"
  to: string; // "23:00"
}

export interface LangTexts {
  /** Rečenica iznad telefona i emaila. */
  aboveContact: string;
  /** Saglasnost ispod forme. */
  consent: string;
  /** Uz telefon restorana. */
  callHint: string;
  /** Ekran posle slanja. */
  sentTitle: string;
  sentBody: string;
  /** Preko najveće grupe. */
  bigGroup: string;
  /** Rođendani i proslave. */
  celebration: string;
}

export interface MessageTemplates {
  confirm: string;
  reject: string;
  reminder: string;
}

export interface RestaurantSettings {
  hours: Record<Weekday, DayHours>;
  /** Prvi i poslednji termin, ako se razlikuju od radnog vremena. null = kao radno vreme. */
  slotOverrides: Partial<Record<Weekday, { first: string; last: string } | null>>;
  form: {
    daysAhead: number;
    maxParty: number;
    slotStepMin: number;
    /** Koliko dugmadi za broj gostiju (1..N), posle toga plus/minus. */
    partyButtons: number;
    /** Koliko dana kao brza dugmad (Danas, Sutra, ...). */
    quickDays: number;
  };
  bajadere: {
    /** Grami po osobi, za procenu kod brzog izbora. */
    gramsPerPerson: number;
    /** Brzi izbor: broj osoba po dugmetu. */
    quickPersons: number[];
  };
  reservation: {
    defaultDurationMin: number;
  };
  staff: {
    pinTimeoutMin: number;
    /** Posle koliko minuta zahtev na čekanju postaje upadljiv. */
    waitingHighlightMin: number;
    /** Ponovni push za zahtev koji čeka. null = isključeno. */
    pendingRepushMin: number | null;
    /** Podsetnik da potvrđena rezervacija kasni. null = isključeno. */
    lateReminderMin: number | null;
  };
  texts: { sr: LangTexts; en: LangTexts };
  templates: { sr: MessageTemplates; en: MessageTemplates };
  rejectReasons: string[];
  heardFromOptions: { sr: string[]; en: string[] };
  privacyPolicy: { sr: string; en: string };
}

export const DEFAULT_SETTINGS: RestaurantSettings = {
  hours: {
    "1": { open: false, from: "09:00", to: "23:00" },
    "2": { open: true, from: "09:00", to: "23:00" },
    "3": { open: true, from: "09:00", to: "23:00" },
    "4": { open: true, from: "09:00", to: "23:00" },
    "5": { open: true, from: "09:00", to: "23:00" },
    "6": { open: true, from: "09:00", to: "23:00" },
    "7": { open: true, from: "10:00", to: "20:00" },
  },
  slotOverrides: {},
  form: {
    daysAhead: 60,
    maxParty: 15,
    slotStepMin: 30,
    partyButtons: 8,
    quickDays: 5,
  },
  bajadere: {
    // Početna vrednost. Menadžer je ispravlja u Podešavanjima.
    gramsPerPerson: 250,
    quickPersons: [2, 4, 6],
  },
  reservation: { defaultDurationMin: 180 },
  staff: {
    pinTimeoutMin: 20,
    waitingHighlightMin: 15,
    pendingRepushMin: 15,
    lateReminderMin: 15,
  },
  texts: {
    sr: {
      aboveContact: "Rezervaciju vam potvrđujemo na ovaj broj telefona ili email.",
      consent:
        "Slanjem zahteva prihvatate da Kuća Boema koristi vaše podatke radi rezervacije. Broj telefona čuvamo čim ga unesete, da bismo mogli da vas pozovemo.",
      callHint: "Za posebne želje ili detalje, pozovite nas.",
      sentTitle: "Rezervacija je poslata.",
      sentBody: "Bićete kontaktirani na broj telefona koji ste ostavili.",
      bigGroup:
        "Za veće društvo dogovaramo meni telefonom. Pozovite nas i rado ćemo vam pomoći.",
      celebration:
        "Rođendane i proslave dogovaramo telefonom, da sve pripremimo kako treba. Pozovite nas.",
    },
    en: {
      aboveContact: "We will confirm your reservation by phone or email.",
      consent:
        "By sending this request you agree that Kuća Boema uses your details to handle your reservation. We save your phone number as soon as you enter it, so we can call you back.",
      callHint: "For special requests or details, give us a call.",
      sentTitle: "Your request has been sent.",
      sentBody: "We will contact you on the phone number you provided.",
      bigGroup:
        "For larger groups we agree the menu by phone. Give us a call and we will gladly help.",
      celebration:
        "Birthdays and celebrations are arranged by phone, so we can prepare everything properly. Give us a call.",
    },
  },
  templates: {
    sr: {
      confirm:
        "Poštovani {ime}, potvrđujemo rezervaciju u Kući Boema za {datum} u {vreme}, {broj} osoba. Vidimo se! Kuća Boema, 060 500 9551",
      reject:
        "Poštovani {ime}, nažalost ne možemo da potvrdimo rezervaciju za {datum} u {vreme}. {razlog} Pozovite nas na 060 500 9551 da nađemo drugi termin. Kuća Boema",
      reminder:
        "Poštovani {ime}, podsećamo vas na rezervaciju u Kući Boema sutra, {datum} u {vreme}, {broj} osoba. Kuća Boema, 060 500 9551",
    },
    en: {
      confirm:
        "Dear {ime}, your reservation at Kuća Boema is confirmed for {datum} at {vreme}, {broj} guests. See you soon! Kuća Boema, +381 60 500 9551",
      reject:
        "Dear {ime}, unfortunately we cannot confirm your reservation for {datum} at {vreme}. {razlog} Please call us on +381 60 500 9551 to find another time. Kuća Boema",
      reminder:
        "Dear {ime}, a reminder of your reservation at Kuća Boema tomorrow, {datum} at {vreme}, {broj} guests. Kuća Boema, +381 60 500 9551",
    },
  },
  rejectReasons: [
    "Popunjeni smo u tom terminu.",
    "Restoran je tada zatvoren za privatnu proslavu.",
    "Ne možemo da primimo toliku grupu u tom terminu.",
  ],
  heardFromOptions: {
    sr: ["Preporuka prijatelja", "Google", "Instagram", "Facebook", "Prolazio/la sam", "Drugo"],
    en: ["Friend's recommendation", "Google", "Instagram", "Facebook", "Walked by", "Other"],
  },
  privacyPolicy: { sr: "", en: "" },
};
