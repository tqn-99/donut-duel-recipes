// Donut Duel — Donat Kampung Gula Aren (donat pasar Indonesia).
//
// Resep ditulis sebagai lima blok yang digabung dengan satu baris
// kosong di antaranya: kepala resep, adonan, glaze, 9 langkah, dan
// penutup. Tiap langkah bernomor ditutup isyarat kematangan supaya
// pemula tahu persis kapan lanjut (speckled, no dry flour, silky,
// doubled, slow dent, deep golden, no longer dripping, coats a
// spoon, sets shiny). Takaran memakai rasio adonan ragi enriched
// yang masuk akal: 500 g tepung, hidrasi 60% dari susu + telur,
// gula 12%, mentega 12%, ragi 1,4%, garam 1,2%; proofing 2 tahap
// dengan poke test; goreng 175°C 60-75 detik per sisi; glaze gula
// aren + santan dibuat sepresisi adonannya.
//
// Editor: satu resep donat saja tanpa varian/lauk; 995 karakter
// mendekati cap 1000 karena byte lebih kecil menang tie-break.

import { mkdirSync, writeFileSync } from "node:fs";

const HEAD =
  "Donat Kampung Gula Aren - Indonesian Palm-Sugar Donuts\n" +
  "Makes 12 - 2 h 20 min (25 min active)\n" +
  "Cloud-soft, crisp-edged rings in smoky palm-sugar glaze.";

const DOUGH =
  "Dough\n" +
  "500 g bread flour\n" +
  "60 g caster sugar\n" +
  "7 g instant yeast\n" +
  "6 g fine salt\n" +
  "2 eggs (100 g)\n" +
  "200 ml warm milk (40°C)\n" +
  "60 g soft butter\n" +
  "1 L oil, for frying";

const GLAZE =
  "Glaze\n" +
  "150 g gula aren (palm sugar)\n" +
  "60 ml coconut milk\n" +
  "Pinch of salt";

const STEPS =
  "1. Mix flour, sugar and yeast, then salt, until speckled.\n" +
  "2. Beat eggs into the milk; mix until no dry flour shows.\n" +
  "3. Knead 8-10 min; add butter, knead 5 min more until silky.\n" +
  "4. Cover; rest 60-75 min until doubled.\n" +
  "5. Roll 1.5 cm thick; cut 12 rings (8 cm, 3 cm hole); rest 30-35 min until puffy; a poke leaves a slow dent.\n" +
  "6. Fry at 175°C, 3 at a time, 60-75 s a side, until deep golden.\n" +
  "7. Drain 2 min on a rack until no longer dripping.\n" +
  "8. Simmer palm sugar, coconut milk and salt 3-4 min until it coats a spoon.\n" +
  "9. Dip warm donuts; rest 10 min until the glaze sets shiny.";

const SERVE = "Serve warm - pillowy inside, crackling glaze.";

// Satu baris kosong antar blok; tanpa newline di akhir teks.
const ENTRY = [HEAD, DOUGH, GLAZE, STEPS, SERVE].join("\n\n");

// Gate kompetisi: teks UTF-8 1 sampai 1000 karakter.
if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(
    `Entry is ${ENTRY.length} characters; gate requires 1 to 1000.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
