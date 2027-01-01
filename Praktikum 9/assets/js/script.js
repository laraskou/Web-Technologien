const getViewportWidth = () => window.innerWidth || document.documentElement.clientWidth;

console.log(`Die Viewport-Breite beträgt: ${getViewportWidth()} Pixel.`);

const vergleicheModulId = (a, b) => a.modulId.localeCompare(b.modulId);

class Lehrperson {
  constructor(id, nachname) {
    this.id = id;
    this.nachname = nachname;
  }
}

class Termin {
  constructor(beginn, dauer, wochentag, raum) {
    this.beginn = beginn;
    this.dauer = dauer;
    this.wochentag = wochentag;
    this.raum = raum;
  }
}

const KURS_TYPEN = Object.freeze({
  VORLESUNG: "V",
  UEBUNG: "Ü",
  PRAKTIKUM: "P",
  UEBUNG_PRAKTIKUM: "ÜPP",
  SEMINARISTISCHE_VORLESUNG: "SV",
  TUTORIUM: "T",
  SEMINAR: "S",
  PROJEKT: "PR",
  ORGANISATORISCH: "Org"
});

class Kurs {
  constructor(modulId, name, typ, studiengang, semester, gruppenbuchstabe, lehrperson, termin) {
    this.modulId = modulId;
    this.name = name;
    this.typ = typ;
    this.studiengang = studiengang;
    this.semester = semester;
    this.gruppenbuchstabe = gruppenbuchstabe;
    this.lehrperson = lehrperson;
    this.termin = termin;
    const generierteId = `${this.modulId}-${this.termin.wochentag}-${this.termin.beginn}-${this.termin.raum}`;
    Object.defineProperty(this, "id", {
      value: generierteId,
      writable: false,
      enumerable: true,
      configurable: false
    });
  }
  istValiderTyp(typ) {
    return Object.values(KURS_TYPEN).includes(typ);
  }
}

class Studiengang {
  constructor(id, name, kurse = []) {
    this.id = id;
    this.name = name;
    this.kurse = kurse;
    this.kurse.sort(vergleicheModulId);
  }

  getKursById(id) {
    return this.kurse.find(kurs => kurs.id === id);
  }
}

class Semesterplan {
  static #naechsteId = 1;

  constructor(name, semester, studiengang) {
    this.id = Semesterplan.#naechsteId++;
    this.name = name;
    this.semester = semester;
    this.studiengang = studiengang;
    this.kurse = [];
  }

  addKurse(kurse) {
    this.kurse.push(...kurse);
    this.kurse.sort(vergleicheModulId);
  }

  getAnzahlKurse() {
    return this.kurse.length;
  }

  getAnzahlStunden() {
    return this.kurse.reduce((summe, kurs) => summe + kurs.termin.dauer, 0);
  }
}


const lehrperson1 = new Lehrperson("MU01", "Müller");
const lehrperson2 = new Lehrperson("SC02", "Schmidt");
const lehrperson3 = new Lehrperson("WE03", "Weber");


const termin1 = new Termin(10, 2, "Dienstag", "A.E.03");
const termin2 = new Termin(12, 2, "Mittwoch", "B.1.04");
const termin3 = new Termin(8, 2, "Donnerstag", "C.2.12");

const kurs1 = new Kurs(
  "WT",
  "Web-Technologien",
  KURS_TYPEN.VORLESUNG,
  "INPBPI2019",
  "WiSe 26/27",
  "A",
  lehrperson1,
  termin1
);

const kurs2 = new Kurs(
  "DB1",
  "Datenbanken 1",
  KURS_TYPEN.UEBUNG,
  "INPBPI2019",
  "WiSe 26/27",
  "B",
  lehrperson2,
  termin2
);

const kurs3 = new Kurs(
  "MCI",
  "Mensch-Computer-Interaktion",
  KURS_TYPEN.PRAKTIKUM,
  "INPBPI2019",
  "WiSe 26/27",
  "A",
  lehrperson3,
  termin3
);

const studiengang = new Studiengang(
  "INPBPI2019",
  "Bachelor Informatik - VR Praktische Informatik (StgPO 2019)",
  [kurs1, kurs2, kurs3]
);

const semesterplan = new Semesterplan(
  "Mein 1. Semesterplan",
  "WiSe 26/27",
  "INPBPI2019"
);
semesterplan.addKurse([kurs1, kurs2, kurs3]);

console.log("Automatisch generierte Kurs-IDs:");
console.log(kurs1.id);
console.log(kurs2.id);
console.log(kurs3.id);

console.log("Kurs-Typ-Validierung:");
console.log(kurs1.istValiderTyp("V"));
console.log(kurs1.istValiderTyp("XYZ"));

console.log("Suche im Studiengang:");
console.log(studiengang.getKursById(kurs2.id));
console.log(studiengang.getKursById("GIBTS-NICHT"));

console.log("Semesterplan-Auswertung:");
console.log(`Plan-ID: ${semesterplan.id}`); 
console.log(`Anzahl Kurse: ${semesterplan.getAnzahlKurse()}`);
console.log(`Gesamtstunden: ${semesterplan.getAnzahlStunden()}`); 


console.log(`${studiengang.name} (${studiengang.id}):`);
for (const kurs of studiengang.kurse) {
  console.log(`${kurs.modulId}: ${kurs.name}`);
}
console.log(""); 
console.log(`${semesterplan.name} (${semesterplan.semester}):`);
for (const kurs of semesterplan.kurse) {
  console.log(`${kurs.modulId}: ${kurs.name}`);
}

const plan1 = new Semesterplan("PI-Plan", "WS 2026/27", "INPBPI2019");
plan1.addKurse([kurs1, kurs2, kurs3]);

const plan2 = new Semesterplan("WI-Plan", "WS 2026/27", "WIPB");
plan2.addKurse([kurs1, kurs2]);

const plan3 = new Semesterplan("DB-Plan", "SS 2026", "INPBPI2019");
plan3.addKurse([kurs2]);

const plaene = [plan1, plan2, plan3];