/* Ackordlabbet – data. Ackordbeteckningar, musik åk 7–9 (MU.7-9.2.5).
   Varje uppgift: symbolen som visas, det sagda namnet, ackordets toner och en förklaring.
   Tonerna är kontrollerade mot en egen ackordtabell i verify.cjs. */
window.ACK = {
  NIVAER: [
    { n: 1, intro: "Nivå ett. Bygg ackordet med tre tangenter." },
    { n: 2, intro: "Nivå två. Nu ligger grundtonen på andra tangenter, och några är svarta." },
    { n: 3, intro: "Nivå tre. Fyra toner i varje ackord." }
  ],

  TONER: [
    { id: "C", namn: "C", svar: "C", vit: true },
    { id: "C#", namn: "C♯", svar: "Ciss", vit: false },
    { id: "D", namn: "D", svar: "D", vit: true },
    { id: "D#", namn: "D♯", svar: "Dess", vit: false },
    { id: "E", namn: "E", svar: "E", vit: true },
    { id: "F", namn: "F", svar: "F", vit: true },
    { id: "F#", namn: "F♯", svar: "Fiss", vit: false },
    { id: "G", namn: "G", svar: "G", vit: true },
    { id: "G#", namn: "G♯", svar: "Giss", vit: false },
    { id: "A", namn: "A", svar: "A", vit: true },
    { id: "A#", namn: "A♯", svar: "Bess", vit: false },
    { id: "B", namn: "B", svar: "B", vit: true }
  ],

  /* midi för varje tangent, en oktav från mitten-C */
  MIDI: { C: 60, "C#": 61, D: 62, "D#": 63, E: 64, F: 65, "F#": 66, G: 67, "G#": 68, A: 69, "A#": 70, B: 71 },

  UPPGIFTER: [
    { niva: 1, symbol: "C", sagd: "C-dur", toner: ["C", "E", "G"],
      forklaring: "C-dur är C, E och G. Grundton, stor ters och ren kvint." },
    { niva: 1, symbol: "F", sagd: "F-dur", toner: ["F", "A", "C"],
      forklaring: "F-dur är F, A och C. Samma avstånd som i C-dur, men från F." },
    { niva: 1, symbol: "G", sagd: "G-dur", toner: ["G", "B", "D"],
      forklaring: "G-dur är G, B och D. B ligger fyra halva steg över G – en stor ters." },
    { niva: 1, symbol: "Am", sagd: "A-moll", toner: ["A", "C", "E"],
      forklaring: "A-moll är A, C och E. Liten ters i stället för stor – därför moll." },
    { niva: 1, symbol: "Em", sagd: "E-moll", toner: ["E", "G", "B"],
      forklaring: "E-moll är E, G och B. G ligger tre halva steg över E." },

    { niva: 2, symbol: "D", sagd: "D-dur", toner: ["D", "F#", "A"],
      forklaring: "D-dur är D, Fiss och A. Fiss är den svarta tangenten mellan F och G." },
    { niva: 2, symbol: "A", sagd: "A-dur", toner: ["A", "C#", "E"],
      forklaring: "A-dur är A, Ciss och E. Ciss är den svarta tangenten mellan C och D." },
    { niva: 2, symbol: "E", sagd: "E-dur", toner: ["E", "G#", "B"],
      forklaring: "E-dur är E, Giss och B. Giss är den svarta tangenten mellan G och A." },
    { niva: 2, symbol: "Bm", sagd: "B-moll", toner: ["B", "D", "F#"],
      forklaring: "B-moll är B, D och Fiss. Liten ters: B till D är tre halva steg." },
    { niva: 2, symbol: "Gm", sagd: "G-moll", toner: ["G", "A#", "D"],
      forklaring: "G-moll är G, Bess och D. Bess kallas också Aiss." },

    { niva: 3, symbol: "G7", sagd: "G-sju", toner: ["G", "B", "D", "F"],
      forklaring: "G7 är G, B, D och F. Den lilla septiman F vill vidare till C." },
    { niva: 3, symbol: "C7", sagd: "C-sju", toner: ["C", "E", "G", "A#"],
      forklaring: "C7 är C, E, G och Bess. Bess ligger ett helt steg under C." },
    { niva: 3, symbol: "Dm7", sagd: "D-moll-sju", toner: ["D", "F", "A", "C"],
      forklaring: "Dm7 är D, F, A och C. Molltreklang med liten septima." },
    { niva: 3, symbol: "Am7", sagd: "A-moll-sju", toner: ["A", "C", "E", "G"],
      forklaring: "Am7 är A, C, E och G. Samma toner som C6, men grundtonen är A." },
    { niva: 3, symbol: "Fmaj7", sagd: "F stor septima", toner: ["F", "A", "C", "E"],
      forklaring: "Fmaj7 är F, A, C och E. Stor septima: E ligger ett halvt steg under F." }
  ],

  FRAGA: "Bygg ackordet.",
  FEL: [
    "Nästan. Prova igen.",
    "Titta på de gröna tangenterna."
  ],
  NIVA_KLAR: "Nivån är klar!",
  ALLA_KLARA: "Alla nivåer är klara!",
  SLUT_RAD: "Du kan läsa ackordbeteckningar.",
  KLAR: "Klar",
  SPELA: "Spela"
};
