# Disainisüsteem

Tunniplaani põhivaate kujundusväärtused ja komponendid. Lähtepunkt on kujundussuund B ([directions/B.md](directions/B.md), [image.png](directions/image.png)).
Kõik väärtused on CSS-muutujatena failis [src/styles/tokens.css](../src/styles/tokens.css) ja vastavad Figma faili [Tunniplaan – Süsteem](https://www.figma.com/design/fvD0NG5egR90XVHLFoBEui/Tunniplaan---S%C3%BCsteem?node-id=30-85) muutujatele.

**Reeglid**

- Komponendid (`src/styles/main.css`) kasutavad ainult semantilisi tokeneid. Primitiive kasutavad ainult tokenid ise.
- Nimi Figmas ja koodis on sama: kaldkriips → sidekriips, värvidel eesliide `color-` (`text/primary` → `--color-text-primary`).
- Uue väärtuse asemel kasuta olemasolevat. Kui uut on päriselt vaja, lisa see Figmasse, faili `tokens.css` ja siia.

## Värvid

### Primitiivid

| Muutuja             | Väärtus   |
| ------------------- | --------- |
| `--color-red-600`   | `#d0043c` |
| `--color-red-800`   | `#b20e10` |
| `--color-green-400` | `#a4d65e` |
| `--color-gray-50`   | `#f3f6f9` |
| `--color-gray-100`  | `#e4eaf0` |
| `--color-gray-400`  | `#9aa4a6` |
| `--color-gray-600`  | `#5b6566` |
| `--color-gray-800`  | `#3c4445` |
| `--color-white`     | `#ffffff` |

### Semantilised tokenid

| Muutuja                        | Viitab    | Kasutus                                                                                         |
| ------------------------------ | --------- | ----------------------------------------------------------------------------------------------- |
| `--color-surface-page`         | gray-100  | Lehe taust                                                                                      |
| `--color-surface-card`         | white     | Päis, kaardid, tunni rida (mobiilis kõik, desktopis järgmine tund), noolenupud desktopis, hover |
| `--color-surface-card-muted`   | gray-50   | Tavaline tunnikaart päeva tulbas; hover valgel taustal olevatel nuppudel                        |
| `--color-text-primary`         | gray-800  | Põhitekst, pealkirjad, ikoonid                                                                  |
| `--color-text-secondary`       | gray-600  | Lisainfo: lõpuaeg, ainekood, ruum ja õppejõud loendis, nädal, kooli nimi                        |
| `--color-text-accent`          | red-600   | Järgmise tunni kellaaeg                                                                         |
| `--color-text-on-action`       | white     | Tekst aktiivsel vaatenupul                                                                      |
| `--color-action-primary`       | red-600   | Aktiivse vaatenupu taust                                                                        |
| `--color-action-primary-hover` | red-800   | Aktiivse vaatenupu hover                                                                        |
| `--color-action-secondary`     | gray-100  | Vaateriba taust, noolenupud mobiilis                                                            |
| `--color-border-accent`        | red-600   | Päise ülaserv, järgmise tunni raam, fookusääris                                                 |
| `--color-border-default`       | gray-800  | Rühmanupu piirjoon                                                                              |
| `--color-border-subtle`        | gray-400  | Kaardi eraldusjoon, puuduva ruumi katkendjoon                                                   |
| `--color-status-today`         | green-400 | Sildi „Täna" taust                                                                              |

### Kontrast

Arvutatud värvikoodide põhjal (WCAG 2.2 AA: tekst 4,5:1, juhtelemendi piir ja fookus 3:1).

| Värv                     | Valgel | gray-50 taustal | gray-100 taustal |
| ------------------------ | ------ | --------------- | ---------------- |
| `--color-text-primary`   | 9,98:1 | 9,20:1          | 8,23:1           |
| `--color-text-secondary` | 6,00:1 | 5,53:1          | 4,95:1           |
| `--color-text-accent`    | 5,58:1 | 5,14:1          | 4,60:1           |
| `--color-border-subtle`  | 2,55:1 | 2,35:1          | 2,10:1           |

- Valge tekst punasel: 5,58:1, hover'il 7,09:1.
- `--color-text-primary` rohelisel sildil: 5,87:1. `--color-text-secondary` rohelisele ei sobi (3,53:1).
- Roheline valgel on 1,70:1, seega ainult taustaks, mitte tekstiks ega juhtelemendi piiriks.
- `--color-border-subtle` on ainult kaunistuseks: puuduvat ruumi ütleb ka tekst.

## Kiri

Üks font: Inter (Google Fonts, kaalud 400, 600, 700), varuks system-ui ja sans-serif. Primitiiv `--font-family-base`, tokenid `--heading-font-family` ja `--body-font-family`.

Suuruste skaala: `--font-size-xs` 12, `-sm` 14, `-base` 16, `-lg` 20, `-xl` 24, `-2xl` 32, `-3xl` 48 (koodis rem).
Kaalud: `--font-weight-regular` 400, `-semibold` 600, `-bold` 700.

| Stiil Figmas | Suuruse token     | Mobiil | Desktop | Kaalu token              | Reavahe | Kus                      |
| ------------ | ----------------- | ------ | ------- | ------------------------ | ------- | ------------------------ |
| Display/md   | `--display-size`  | 32     | 48      | `--heading-weight` (700) | 1.2     | Järgmise tunni kellaaeg  |
| Headline/md  | `--headline-size` | 20     | 32      | `--heading-weight` (700) | 1.2     | Järgmise tunni aine nimi |

| Body/md | `--body-size-md` | 16 | 16 | `--body-weight` (400) | 1.4 | Õppejõud kaardil |
| Title/md | `--title-size` | 20 | 24 | `--heading-weight` (700) | 1.2 | „Minu tunniplaan" (`h1`) |
| Body/md-strong | `--body-size-md` | 16 | 16 | `--body-weight-strong` (600) | 1.4 | Kuupäev, „Ruum", päeva nimi, tunnikaardi aeg ja aine nimi |
| Body/sm | `--body-size-sm` | 14 | 14 | `--body-weight` (400) | 1.4 | Nädal, kuupäev tulbas, ruum · õppejõud, „Tunde pole" |
| Label/md | `--label-size` | 12 | 14 | `--label-weight` (600) | 1.2 | Vaatenupud, rühm, silt, „Järgmine tund" |

Reavahe tokenid: `--line-height-heading` 1.2 ja `--line-height-body` 1.4.
Mobiilis muutuvad ainult viited (`@media (width < 40em)` failis `tokens.css`), komponendid fondisuurusi ise üle ei kirjuta.
`tokens.css` sisaldab tekstistiile ka klassidena (`.text-display-md` jne). Põhivaade neid praegu ei kasuta.

## Vahed

Vahe `--space-N` on N × 4 px (koodis rem).

| Muutuja     | Väärtus |
| ----------- | ------- |
| `--space-1` | 4 px    |
| `--space-2` | 8 px    |
| `--space-3` | 12 px   |
| `--space-4` | 16 px   |
| `--space-5` | 20 px   |
| `--space-6` | 24 px   |
| `--space-8` | 32 px   |

Ikoonide mõõduks kasutatakse samuti vahesid: 20 px (`--space-5`) ja 16 px (`--space-4`, rühmanupu nool).

## Raadiused

| Muutuja         | Väärtus | Kasutus                                         |
| --------------- | ------- | ----------------------------------------------- |
| `--radius-sm`   | 8 px    | Vaateriba ja -nupud, ikoonnupud, ruumisilt      |
| `--radius-md`   | 16 px   | Tunnikaart (`lesson-card`)                      |
| `--radius-lg`   | 24 px   | Järgmise tunni kaart, päeva tulp (`day-column`) |
| `--radius-full` | 999 px  | Silt „Täna", rühmanupp                          |

## Mõõdud ilma tokenita

Nende jaoks tokenit pole, väärtused on otse failis `main.css`.

| Väärtus          | Kus                                                          |
| ---------------- | ------------------------------------------------------------ |
| 1 px             | Kaardi ja päeva tulba eraldusjoon                            |
| 1.5 px           | Rühmanupu piir, ruumisildi piir (täis- või katkendjoon)      |
| 2 px             | Järgmise tunni raam, tänase päeva ääris, fookusääris ja nihe |
| 4 px             | Päise ülaserv                                                |
| 0.375rem (6)     | Edenemisriba kõrgus                                          |
| 2.75rem (44)     | Ikoonnupud, rühmanupu miinimumkõrgus, kuu vaate mobiili lahter |
| 3rem (48)        | Vaateriba miinimumkõrgus                                     |
| 7.5rem (120)     | Nädala vaates tunnita laupäeva ja pühapäeva veerg            |
| 75em (1200)      | Nädala ja kuu vaate murdepunkt (7 veergu / desktopi ruudustik) |
| 6.75rem (108)    | Kuu vaate päeva lahtri (`calendar-day`) miinimumkõrgus       |
| 1.75rem (28)     | Kuu vaate päeva numbri ring                                  |
| 0.375rem (6)     | Kuu vaate mobiili punkt (`calendar-cell__dot`)               |
| 23.75rem (380)   | Vaateriba laius desktopis                                    |
| 25rem (400)      | Päeva tulba algne laius desktopis                            |
| 27.5rem (440)    | Kuupäevariba ja järgmise tunni kaardi algne laius desktopis  |
| 35rem (560)      | Päeva tulba laius, kui suurt kaarti pole                     |

## Paigutus

Mobiil on esimene. Põhimurdepunkt on **40em (640 px)**: komponentides `min-width: 40em`, tokenites `width < 40em`. Nädala ja kuu vaatel on lisaks **75em (1200 px)**, sest 7 veergu mahub alles sellest laiusest (kitsamas veerus murduvad ainenimed keset sõna ja kuu kiibid jääksid loetamatuks).

**Päeva vaade**

- **Mobiil:** päises on pealkiri ja rühm ühel real, nende all kuupäevariba ja vaated. Kaart ja päevatulp on üksteise all. Ainekoodi ja kooli nime ei kuvata.
- **Desktop:** päises on kooli nimi ja pealkiri, vaated ja rühm (kitsamal laiusel murduvad kahele reale). Kuupäevariba on põhialal. Järgmise tunni kaart ja päeva tulp on kõrvuti, kui mõlemale mahub (440 + 400 px), muidu üksteise all. Kui kaarti pole (tunnid läbi, muu päev, tunde pole), on päeva tulp 560 px laiune.
- 320 px laiusel ei tohi midagi üle joosta.

**Nädala vaade**

- **Alla 1200 px:** päevad üksteise all, tunnita päev on õhuke rida.
- **Alates 1200 px:** 7 veergu (E–P), tühi päev on tavaline veerg tekstiga „Tunde pole". Esmaspäevast reedeni on veerud võrdse laiusega, tunnita laupäev ja pühapäev 120 px. Tunniga nädalavahetuse päev on sama lai kui teised.
- Päeva tundide arv pole piiratud: veerg kasvab sisu järgi.

**Kuu vaade**

- **Alla 1200 px:** valges kaardis kalender (`calendar-cell`, 44 px), nädalapäevad lühendina (E, T, K …). Tunniga päeval punkt. Päevale klõpsates valitakse see ja kalendri all näidatakse selle päeva tunnid (`day-column`). Teise vaatesse ei liiguta.
- **Alates 1200 px:** ruudustik (`calendar-day`), nädalapäevad täisnimega. Lahtris kuni 3 tunnikiipi, rohkemate korral „+N veel". Lahter kasvab sisu järgi, vähemalt 108 px. Päevale klõpsates avaneb selle päeva päevavaade, brauseri tagasi-nupp toob kuu tagasi.
- Eelmise ja järgmise kuu päevad on näha hallina, aga need pole klõpsatavad.

## Komponendid

### Päis (`header`)

Osad: `header__brand`, `header__school` (ainult desktop), `header__title` (`h1`). Valge taust, ülaservas 4 px punane joon. Kõrgus kasvab sisu järgi.

### Vaated (`view-tabs`, `view-tab`)

`<nav aria-label="Vaade">` nelja võrdse laiusega nupuga: Täna, Homme, Nädal, Kuu. `view-tab--active` on punane ja saab `aria-current="page"`. Hover: aktiivsel `--color-action-primary-hover`, teistel `--color-surface-card`. Nupu külgpadding --space-2 kõikjal, Figma ja kood on sünkroonis.
Täna ja Homme avavad päevavaate (aktiivne on see, mis vastab valitud päevale; muul päeval pole ükski aktiivne). Nädal ja Kuu avavad parajasti vaadatava päeva nädala või kuu ja on oma vaates aktiivsed.

### Rühma valik (`group-select`)

`<button>` noolega. Desktopis „Rühm: RIF 2", mobiilis „RIF 2"; `aria-label` on mõlemal „Rühm: RIF 2". Praegu staatiline.

### Kuupäevariba (`date-nav`)

Osad: `date-nav__prev`, `date-nav__date`, `date-nav__day`, `date-nav__week`, `date-nav__next`. Lehel on kaks koopiat (`header__date-nav` mobiilis, `main__date-nav` desktopis), korraga on nähtav üks.

- **Päevavaade:** „Neljapäev, 12. november" ja „46. nädal". Nooled liiguvad päeva kaupa, URL `#paev=2026-11-12`.
- **Nädala vaade:** desktopis „9.–15. november 2026", mobiilis „9.–15. november" (nagu Figmas), all „46. nädal". Üle kuu piiri „30. november – 6. detsember". Nooled liiguvad nädala kaupa, URL `#nadal=2026-11-09` (esmaspäev). Noolte `aria-label` on „Eelmine nädal" ja „Järgmine nädal".
- **Kuu vaade:** „November 2026", nädalarida (`date-nav__week`) on peidus. Nooled liiguvad kuu kaupa, URL `#kuu=2026-11`. Noolte `aria-label` on „Eelmine kuu" ja „Järgmine kuu".

Link ja brauseri tagasi-nupp töötavad kõigis vaadetes.

### Ikoonnupp (`icon-button`)

Ruut 44 × 44 px, alati `aria-label` („Eelmine päev", „Järgmine päev"). Taust mobiilis `--color-action-secondary`, desktopis `--color-surface-card`.

### Järgmise tunni kaart (`next-lesson-card`)

Valge kaart ainult tänasel päeval, kui tund käib või järgmine tund pole veel alanud. Muul juhul kaarti ei näidata.

- `status=current`: silt „Käimasolev tund" + edenemisriba.
- `status=next`: silt „Järgmine tund", ribata.

Osad: silt (`__badge`, `h2`, `badge` stiilis), kellaaeg (`__time`, punane), aine nimi (`__name`, `h3`), ainekood (`__code`, ainult desktop), edenemisriba, eraldusjoon, ruum (`room-tag`) ja õppejõud ikoonidega.

### Silt (`badge`)

Rohelise taustaga olekusilt „Täna".

### Ruumisilt (`room-tag`)

- `room-tag--set`: täisjoon, ruumi nimi (Body/md-strong).
- `room-tag--missing`: katkendjoon, tekst „tunniplaanis märkimata" (Body/sm, hall).

Tunnikaardil kuvatakse puuduv ruum tekstina „Ruum märkimata".

### Edenemisriba (`progress-bar`)

Käimasoleva tunni edenemine. Täidis (`__fill`, `--color-action-primary`) näitab tunnist möödunud osa, ülejäänu on `--color-status-today`. Laius arvutatakse algus- ja lõpuajast ning uueneb kord minutis. Ekraanilugejale `role="progressbar"` ja protsent („62% tunnist möödunud").

### Päeva tulp (`day-column`)

Valge kaart: päis (`__head`: päeva nimi `__day` ehk `h2`, silt `__badge`, kuupäev `__date`) ja tunnid (`__lessons`, `ol`).

- `day-column--today`: tänasel päeval alati silt „Täna" ja 2 px roheline ääris (`--color-status-today`), ka siis, kui tunde pole.
- Tundideta päeval „Tunde pole" (`__empty`).
- Väljaspool laaditud andmete vahemikku „Selle päeva andmeid pole laaditud".

- `day-column--collapsed` (nädala vaade, tunnita päev): alla 1200 px õhuke hall rida (`--color-surface-card-muted`, polster `--space-2` / `--space-3`, päeva nimi hall, ilma „Tunde pole" tekstita). Alates 1200 px tavaline veerg tekstiga „Tunde pole". Tänane tunnita päev saab ka õhukese reana sildi „Täna" ja rohelise äärise.
- `week__day` / `week__day--narrow`: päeva tulp nädala veerus; `--narrow` = tunnita laupäev või pühapäev (120 px).

### Tunnikaart (`lesson-card`)

- Vaikimisi hall taust (`--color-surface-card-muted`).
- `lesson-card--next`: valge taust, 2 px punane raam, punane aeg. Päevavaates käimasoleva või järgmise tunni jaoks, nädala vaates järgmise tunni jaoks.
- `lesson-card--current`: nagu `--next`, lisaks edenemisriba. Ainult nädala vaates, sest päevavaates näitab riba suur kaart.
- Ainekoodi tulbas ei kuvata.

### Nädal (`week`)

Seitse `day-column` tulpa (E–P), mis tulevad mallist `#day-column-template`. Iga tulp on `<section>`, mille pealkiri on päeva nimi (`h2`).

Kui osa nädalast on väljaspool laaditud andmeid, näitab lehe ülaosas teade (`main__status`) „Osa selle nädala päevi on väljaspool laaditud andmeid." ja päeva tulbas on „Andmeid pole laaditud". Kogu nädal väljaspool: „Selle nädala andmeid pole laaditud."

### Kuu (`month`)

Konteiner `main__month`: kalender `month` (nädalapäevade rida `month__weekdays`, read `month__week`, päevad `month__day`) ja mobiilis valitud päeva ala `main__selected-day`.

- Nädalapäevade rida on ekraanilugeja eest peidetud. Iga päev on `<button>`, mille `aria-label` nimetab nädalapäeva, kuupäeva ja tundide arvu: „Neljapäev, 26. november, 2 tundi" (või „tunde pole", „andmeid pole laaditud").
- Tänasel päeval on `aria-current="date"`, mobiilis valitud päeval `aria-pressed="true"`.
- Teise kuu päevad on `<div aria-hidden="true">`, mitte nupud.
- Kuu andmete vahemiku teated on samad mis nädalal: „Osa selle kuu päevi on väljaspool laaditud andmeid." / „Selle kuu andmeid pole laaditud."

### Kuu päev mobiilis (`calendar-cell`)

44 px kõrgune lahter: number (`__number`, Body/md) ja punkt (`__dot`, 6 px, `--color-action-primary`), kui päeval on tunde.

- `calendar-cell--today`: roheline taust (`--color-status-today`), number paksem, punkt tume (`--color-text-primary`). Jääb roheliseks ka siis, kui päev on valitud.
- `calendar-cell--selected`: helehall taust (`--color-action-secondary`), number paksem. Vaikimisi on valitud täna (teises kuus kuu 1. päev).
- `calendar-cell--outside`: teise kuu päev, number `--color-text-secondary`.
- Hover: `--color-surface-card-muted`.

Valitud päeva tunnid on all `day-column` komponendina (`selected-day`): hallid tunnikaardid ilma punase esiletõstuta. Tänasel päeval on roheline ääris ja silt „Täna".

### Kuu päev desktopis (`calendar-day`)

Valge lahter (`--radius-sm`, polster `--space-2`, vahe `--space-1`): number 28 px ringis (`__number`, Label/md), tunnikiibid (`__lesson`) ja vajadusel „+N veel" (`__more`).

- `calendar-day--today`: 2 px roheline ääris, numbriring roheline.
- `calendar-day--outside`: hall taust (`--color-surface-card-muted`), number `--color-text-secondary`.
- Hover: `--color-surface-card-muted`. Valitud olekut desktopis pole, sest klõps avab päevavaate.

### Tunnikiip (`lesson-chip`)

Üherealine silt „10:00 Veebiraamistike rakendamine" (Body/sm, polster `--space-1` / `--space-2`, `--radius-sm`). Liiga pikk tekst lõigatakse „…"-ga.

- Vaikimisi `--color-action-secondary`.
- `lesson-chip--next`: tänase päeva käimasolev või järgmine tund, `--color-action-primary` + `--color-text-on-action`.

### Ikoonid

Joonikoonid Figmast, inline SVG, `stroke="currentColor"`, `aria-hidden="true"`. Kasutusel: nool vasakule, paremale ja alla, asukoht, inimene.

## Värvide tähendus

- **Roheline** (`--color-status-today`) = täna: silt „Täna", tänase päeva ääris, edenemisriba ülejäänud osa, kuu vaates tänase päeva lahter / numbriring.
- **Punane** (`--color-border-accent`, `--color-text-accent`, `--color-action-primary`) = käimasolev või järgmine tund: kaardi kellaaeg, tunnikaardi raam ja aeg, edenemisriba täidis, kuu vaate punane kiip.
- Punast kasutatakse lisaks päise ülaservas, aktiivsel vaatenupul, fookusäärisel ja kuu vaate mobiili punktis (päeval on tunde).
- **Helehall** (`--color-action-secondary`) = kuu vaates kasutaja valitud päev (mobiil).

## Üldised reeglid

- **Fookus:** `:focus-visible` on 2 px ääris `--color-border-accent`, 2 px nihkega.
- **Pikk tekst:** aine nimi murdub (`overflow-wrap: anywhere`, `hyphens: auto`, `lang="et"`).
- **Tume teema:** puudub.
