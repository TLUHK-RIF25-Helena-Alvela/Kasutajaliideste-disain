# Kasutajaliideste-disain

Repository for subject Kasutajaliideste-disain

TLÜ Haapsalu kolledži tunniplaani uus kasutajaliides (kujundussuund B): RIF 2 päeva-, nädala- ja kuu vaade päris tunniplaani andmetega.

[Figma link lähteinfo jms](https://www.figma.com/design/NyhcnRRWZcO9afyvJfg2Wk/HK-tunniplaan?node-id=1-2&t=VpyIZifrB1K7Gf7c-1)

[Figma kujundus: Tunniplaan – Süsteem](https://www.figma.com/design/fvD0NG5egR90XVHLFoBEui/Tunniplaan---S%C3%BCsteem?node-id=30-85)

**Avaldatud leht:** https://tluhk-rif25-helena-alvela.github.io/Kasutajaliideste-disain/

Leht näitab olekut seadme kella järgi. Kindla aja proovimiseks lisa aadressile `?aeg=`, nt [12.11 kell 12:00 (tund käib)](https://tluhk-rif25-helena-alvela.github.io/Kasutajaliideste-disain/?aeg=2026-11-12T12:00). Rohkem näiteid on osas [Testimine](#testimine).

- Kasutajatest: [docs/user-test.md](docs/user-test.md)
- Figma ja koodi sünkroonimine: [docs/figma-code-sync.md](docs/figma-code-sync.md)

## Käivitamine

Vaja on [Node.js](https://nodejs.org/)-i (koos npm-iga).

```bash
npm install     # paigaldab sõltuvused (Vite)
npm run dev     # käivitab arendusserveri: http://localhost:5173/
```

Muud käsud:

```bash
npm run build   # loob tootmisversiooni kausta dist/
npm run preview # näitab tootmisversiooni kohalikult
```

### Tunniplaani andmed

```bash
npm run fetch-data   # laeb RIF 2 tunnid ja salvestab src/data/timetable.json
```

Skript laeb kolledži tunniplaanist `.ics` faili (üks päring) vahemikus eelmise kuu 1. kuupäevast kuni 3 kuud ette ja teisendab selle JSON-iks. Lisateeke pole vaja (Node 18+). Andmed ei uuene ise: käivita käsk uuesti, kui tahad värskeid andmeid, ja commiti muutunud `timetable.json`.

## Failistruktuur

- `index.html` – lehe semantiline struktuur ning tunnikaardi ja päeva tulba mallid (`<template>`)
- `src/main.js` – loeb andmed, arvutab oleku kella järgi, päeva-, nädala- ja kuu vaade, navigeerimine
- `src/styles/main.css` – stiilid, kasutab ainult tokeneid
- `src/styles/tokens.css` – disainitokenid (CSS-muutujad)
- `src/data/timetable.json` – RIF 2 tunnid, loob `npm run fetch-data`
- `scripts/fetch-timetable.js` – andmete laadimise skript
- `docs/` – lähteülesanne, otsused, disainisüsteem ja kujundussuunad

### Testimine

Leht näitab olekut kella järgi. Teise aja proovimiseks lisa aadressile `?aeg=`. Päeva valimiseks kasuta `#paev=`, nädala valimiseks `#nadal=`, kuu valimiseks `#kuu=`:

```text
http://localhost:5173/?aeg=2026-11-12T12:00                   # tund käib
http://localhost:5173/?aeg=2026-11-12T09:00                   # järgmine tund
http://localhost:5173/?aeg=2026-11-12T18:00                   # tunnid läbi
http://localhost:5173/?aeg=2026-11-11T12:00                   # tunde pole
http://localhost:5173/?aeg=2026-11-12T12:00#paev=2026-11-13   # muu päev
http://localhost:5173/?aeg=2026-11-12T12:00#nadal=2026-11-09  # nädal, tund käib
http://localhost:5173/?aeg=2026-11-12T12:00#nadal=2026-11-23  # nädal, laupäeval tund
http://localhost:5173/?aeg=2026-11-12T12:00#kuu=2026-11       # kuu, täna 12.11
http://localhost:5173/?aeg=2026-11-12T12:00#kuu=2026-10       # kuu väljaspool laaditud andmeid
```

Nädala vaate 7 veergu ja kuu vaate ruudustik on näha alates 1200 px laiusest. Kitsamal ekraanil on nädalas päevad üksteise all ja kuus kalender, mille all on valitud päeva tunnid.

Leht vajab serverit (`npm run dev` või GitHub Pages). Otse failina avades andmeid ei laadita.
