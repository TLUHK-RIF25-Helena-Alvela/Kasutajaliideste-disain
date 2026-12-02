# Kasutajaliideste-disain

Repository for subject Kasutajaliideste-disain

TLÜ Haapsalu kolledži tunniplaani uus kasutajaliides (kujundussuund B): RIF 2 päeva- ja nädala vaade päris tunniplaani andmetega.

[Figma link lähteinfo jms](https://www.figma.com/design/NyhcnRRWZcO9afyvJfg2Wk/HK-tunniplaan?node-id=1-2&t=VpyIZifrB1K7Gf7c-1)

[Figma kujundus: Tunniplaan – Süsteem](https://www.figma.com/design/fvD0NG5egR90XVHLFoBEui/Tunniplaan---S%C3%BCsteem?node-id=30-85)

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
- `src/main.js` – loeb andmed, arvutab oleku kella järgi, päeva- ja nädala vaade, navigeerimine
- `src/styles/main.css` – stiilid, kasutab ainult tokeneid
- `src/styles/tokens.css` – disainitokenid (CSS-muutujad)
- `src/data/timetable.json` – RIF 2 tunnid, loob `npm run fetch-data`
- `scripts/fetch-timetable.js` – andmete laadimise skript
- `docs/` – lähteülesanne, otsused, disainisüsteem ja kujundussuunad

### Testimine

Leht näitab olekut kella järgi. Teise aja proovimiseks lisa aadressile `?aeg=`. Päeva valimiseks kasuta `#paev=`, nädala valimiseks `#nadal=`:

```text
http://localhost:5173/?aeg=2026-11-12T12:00                   # tund käib
http://localhost:5173/?aeg=2026-11-12T09:00                   # järgmine tund
http://localhost:5173/?aeg=2026-11-12T18:00                   # tunnid läbi
http://localhost:5173/?aeg=2026-11-11T12:00                   # tunde pole
http://localhost:5173/?aeg=2026-11-12T12:00#paev=2026-11-13   # muu päev
http://localhost:5173/?aeg=2026-11-12T12:00#nadal=2026-11-09  # nädal, tund käib
http://localhost:5173/?aeg=2026-11-12T12:00#nadal=2026-11-23  # nädal, laupäeval tund
```

Nädala vaate 7 veergu on näha alates 1200 px laiusest, kitsamal ekraanil on päevad üksteise all.

Leht vajab serverit (`npm run dev` või GitHub Pages). Otse failina avades andmeid ei laadita.
