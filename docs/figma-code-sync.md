# Figma ja koodi sünkroonimine

Kuidas Figma kujundus ja kood selles projektis kooskõlas püsivad: tööriist, allikas, muudatuse liikumine mõlemas suunas, tõendid ja juhend seadistuse kordamiseks.

- Figma fail: [Tunniplaan – Süsteem](https://www.figma.com/design/fvD0NG5egR90XVHLFoBEui/Tunniplaan---S%C3%BCsteem?node-id=30-85)
- Repo: `TLUHK-RIF25-Helena-Alvela/Kasutajaliideste-disain`

## 1. Tööriist

| Osa | Mis |
| --- | --- |
| Agent | Claude Code VS Code'i laiendusena |
| Ühendus | Figma ametlik MCP server `https://mcp.figma.com/mcp` |
| Seadistus | `.mcp.json` repo juurkaustas (commit `a06359a`) |
| Käivitus | Claude Code'is käsk `/mcp` → `figma` → sisselogimine Figma kontoga brauseris |
| Kontroll | küsimus „Loe Figma failist muutujate kogumikud ja ütle, mitu muutujat igas on." |

`.mcp.json`:

```json
{
  "mcpServers": {
    "figma": {
      "type": "http",
      "url": "https://mcp.figma.com/mcp"
    }
  }
}
```

Kontrollküsimuse vastus (2.12.2026): failis on 6 muutujate kogumikku, kokku 57 muutujat. See on sama arv mis `src/styles/tokens.css`-is.

| Kogumik | Muutujaid | Moodid |
| --- | --- | --- |
| Color Primitives | 9 | Mode 1 |
| Color Tokens | 14 | Light |
| Spacing | 7 | Mode 1 |
| Radius | 4 | Mode 1 |
| Typography Primitives | 11 | Mode 1 |
| Typography Tokens | 12 | Desktop, Mobile |

## 2. Mis on allikas

- **Figma on allikas** kujundusele ja tokenitele (värvid, kiri, vahed, raadiused, komponentide variandid).
- **Kood järgib Figmat.** CSS kasutab ainult `tokens.css` muutujaid. BEM-klasside nimed on samad mis Figma kihtide nimed (nt `view-tab`, `day-column`, `lesson-card`, `calendar-day`).
- **Koodis leitud probleemid viiakse tagasi Figmasse.** Kui kood leiab olukorra, mida Figma ei kata (päris andmed, kitsas ekraan, kontrast), parandatakse Figma või lisatakse sinna märkus. Otsus kirjutatakse faili `docs/decisions.md`.

## 3. Kuidas muudatus liigub

### Figma → kood

1. Muudan Figmas (komponent, tekstistiil, muutuja).
2. Annan Claude Code'ile prompti: mis Figmas muutus ja mida koodis kontrollida.
3. Claude Code loeb Figmat MCP kaudu, muudab koodi ja kontrollib lehte brauseris.
4. Vaatan muudatuse üle ja teen **commiti** (commit on tõend).

Näidisprompt (kasutatud 2.12.2026):

> Figma → kood sünkroonimine: Figmas on tekstistiil Label/md nüüd ilma suurtähtedeta (Case: None). Leia main.css-ist kõik `text-transform: uppercase` reeglid ja eemalda need nendelt elementidelt, mis kasutavad Label/md stiili (view-tab, badge, group-select jne).

### Kood → Figma

1. Koodis või brauseris tuleb välja probleem (nt tekst ei mahu 320 px laiusele).
2. Annan Claude Code'ile prompti: mis väärtus koodis on ja millist Figma komponenti muuta.
3. Claude Code muudab Figma faili MCP kaudu (`use_figma`) ja raporteerib, mida muutis.
4. Kontrollin Figmas üle ja salvestan **Figma versiooni** (versiooniajalugu on tõend). 


Näidisprompt (kasutatud 2.12.2026):

> Kood → Figma sünkroonimine. Vaata src/styles/main.css, milline space-muutuja on .view-tab külgpadding (padding-left/right). Muuda Figma failis komponendikomplekti `view-tab` paddingLeft ja paddingRight sama muutuja peale. Raporteeri.

## 4. Tõendid

### Commitid

| Commit | Suund | Mis |
| --- | --- | --- |
| `a06359a` | seadistus | Figma MCP seadistus `.mcp.json` |
| `0f5d625` | kood → Figma ja Figma → kood | `view-tab` külgpadding `space-2`; Label/md suurtähed eemaldatud; kuvatõmmised `sync-before.png`, `sync-after.png` |
| `5bbb157` | – | tunniplaani andmete skript ja `timetable.json` (päris andmed, mille põhjal kood leidis uusi olukordi) |
| `5ee65a3` | Figma → kood | päeva vaade Figma kaadrite `main-view--*` järgi |
| `6f8de7d` | Figma → kood | nädala vaade Figma kaadrite `main-view--week-desktop` ja `main-view--week-mobile` järgi |
| `032022e` | Figma → kood | kuu vaade Figma kaadrite `main-view--month-desktop` ja `main-view--month-mobile` järgi |

### Kood → Figma: vaatenupu külgpadding

`view-tab` külgpadding oli Figmas `space-4` (16 px). 320 px laiusel ei mahtunud neli nuppu („Täna", „Homme", „Nädal", „Kuu") ühele reale. Kõigis neljas Figma variandis ja koodis on nüüd `space-2` (8 px).

| Enne | Pärast |
| --- | --- |
| ![view-tab enne: külgpadding space-4](images/sync-before.png) | ![view-tab pärast: külgpadding space-2](images/sync-after.png) |

### Figma → kood: suurtähed

Figmas muudeti tekstistiil Label/md suurtähtedest tavatähtedeks (Case: None). Koodist eemaldati `text-transform: uppercase` (commit `0f5d625`). Nüüd pole suurtähti kusagil lehel.

### Figma → kood: vaated

Päeva, nädala ja kuu vaade on tehtud Figma kaadrite ja komponentide järgi (`next-lesson-card`, `day-column`, `lesson-card`, `calendar-cell`, `calendar-day`, `lesson-chip`). Commitid `5ee65a3`, `6f8de7d`, `032022e`. Kõrvalekalded Figmast on kirjas failis `docs/decisions.md`.

## 5. Koodist leitud olukorrad, mis viidi Figmasse või kirja

Päris andmetega töötav kood leidis olukordi, mida Figma kaadrid ei katnud.

| Olukord | Mis tehti | Kus kirjas |
| --- | --- | --- |
| Valitud päev on väljaspool laaditud andmeid | Päeva tulp näitab „Selle päeva andmeid pole laaditud", mitte „Tunde pole" | `decisions.md` 02.12 „Vahemikust väljas päev"; Figma: päeva vaate märkus „Kood: …" |
| Nädala 7 veergu ei mahu alla 1200 px (ainenimed murdusid keset sõna) | 7 veergu alates 75em (1200 px), kitsamal ekraanil päevad üksteise all | `decisions.md` 02.12 „Nädala vaade 7 veeruna alates 1200 px"; Figma: nädala vaate märkus „Kood: …" |
| Andmetes on laupäevaseid tunde, 120 px veerg on nende jaoks liiga kitsas | Kitsas on tunnita päev, mitte nädalavahetus | `decisions.md` 02.12 „Nädalavahetus kitsas ainult tunnita"; Figma: nädala vaate märkus „Kood: …" |
| Desktopi kuu vaates on kiibid lõigatud, täielikke tunde ei näe | Desktopis viib klõps päeval päeva vaatesse (`#paev=`); Figmasse lisati `calendar-day` hover-variant | `decisions.md` 03.12 „Desktopis viib päevale klõps päevavaatesse"; Figma: kuu vaate märkus „Kood: …" |
| Figma 60% läbipaistev hall number teise kuu päeval: kontrast ~2,6:1 | Ilma läbipaistvuseta (5,5:1), ka Figmas | `decisions.md` 03.12 „Teise kuu päevad ilma läbipaistvuseta"; Figma: kuu vaate märkus „Kood: …" |
| Tunnita tänasel päeval polnud Figmas rohelist äärist | Täna on alati roheline ääris, ka Figma tühjades vaadetes | `decisions.md` 02.12 „Tänane päev alati rohelise äärisega"; Figma: päeva vaate märkus „Kood: …" |

Figmas tehtud muudatused (3.12.2026, Claude Code + Figma MCP):

- `badge` instantside vanad ülekirjutused lähtestatud (silt oli lõigatud).
- Tühja tänase päeva `day-column` sai rohelise äärise (sõlmed `93:865`, `93:948`).
- Päeva, nädala ja kuu vaate juurde tekstimärkus „Kood: …", mis kirjeldab, kuidas kood Figmast erineb (sõlmed `104:871`, `104:872`, `104:873`).
- `calendar-day` ja `calendar-cell` `state=outside`: läbipaistvus 1 (sõlmed `67:133`, `67:108`).
- Uus variant `calendar-day` `state=hover` (sõlm `104:881`).
- Komponentide kirjeldused uuendatud (`calendar-day`, `calendar-cell`, `day-column`); vana `lesson-row` märgitud „VANANENUD".

## 6. Seadistuse kordamine teisele inimesele

Vaja: VS Code, Node.js 18+, Claude'i konto (Claude Code), Figma konto, millel on Figma failile ligipääs (kirjutamiseks muutmisõigus).

1. **Klooni repo** ja paigalda sõltuvused:
   ```bash
   git clone https://github.com/TLUHK-RIF25-Helena-Alvela/Kasutajaliideste-disain.git
   cd Kasutajaliideste-disain
   npm install
   ```
2. **Paigalda Claude Code** VS Code'i laiendusena ja logi sisse.
3. **Ava repo kaust VS Code'is.** `.mcp.json` on repos olemas, eraldi seadistust pole vaja. Claude Code küsib esimesel korral, kas lubada projekti MCP server `figma`. Vasta jah.
4. **Logi Figmasse sisse:** kirjuta Claude Code'is `/mcp`, vali `figma` → Authenticate. Brauser avab Figma lehe. Luba ligipääs.
5. **Kontrolli ühendust:** küsi „Loe Figma failist https://www.figma.com/design/fvD0NG5egR90XVHLFoBEui muutujate kogumikud ja ütle, mitu muutujat igas on." Õige vastus: 6 kogumikku, 57 muutujat (kui faili pole vahepeal muudetud).
6. **Käivita leht:** `npm run dev` → `http://localhost:5173/`.
7. **Sünkrooni** punkti 3 näidispromptide järgi. Pärast Figma → kood muudatust tee commit. Pärast kood → Figma muudatust salvesta Figma versioon.
