# Otsused

Esialgu valisin edasiarendamiseks algselt Suuna A, kuna selle selge ja kõrge kontrastiga "Järgmine tund" kaart lahendab kõige otsemalt tudengi põhikasutusjuhtumi ehk kiire infovajaduse järgmise tunni kohta. Kuid süsteemi luues tundsin siiski, et suund B täidab eesmärki paremini. Sisult olid suunad sarnased. Mõlemad tegi Claude sama lähteülesande ja andmete põhjal.
Suund B-s on visuaalne hierarhia paigas. Käimasolev või järgmine loeng on koheselt esil ning järgnevad tunnid jäävad veidi tahaplaanile.
Suund B on rahulik ja selge. Punane on ainult kellaaeg, mitte nagu suunas A, kus on terve kaart punane. See seostub paremini moodboardil välja toodud märksõnaaga "rahulik".

Disainiotsusena võin välja tuua, et mobiilivaates on esimesena nähtavale vaid täna ja praegu oluline sisu. Selline lahendus sobitub täiuslikult Haapsalu kolledži kaasaegse identiteediga ja vähendab tudengi hommikust stressi.
Värvidega peab veel veidi katsetama. Kindlasti tahan HK rohelist veidi kasutada, mida B suunas saab kenasti teha, et ei muutuks liialt häirivaks.

Suunas A oli tundinde vahel märgitud ka vahetunni aeg. Suunda B ma seda hetkel sisse ei pannud. Eeldus, et kasutaja suudab selle ise välja mõelda.

## Vanad otsused, mis ei kehti.

## 2026-11-12 – Päevavaade on avavaade

**Otsus:** avavaates on tänane päev, nädalavaade on teisel tasandil.
**Põhjus:** põhikasutusjuhtum on "kus ja mis kell on järgmine tund".
**Alternatiivid:** nädalavaade avavaatena
**Allikas või eeldus:** eeldus, et tudeng vaatab tunniplaani peamiselt sama päeva kohta. Näiteks lõunalt kooli poole kõndides.

## 2026-11-10 – Kuupäevanooled ja rühma rippmenüü jäävad esialgu ära

**Otsus:** kuupäev ja rühm „RIF 2" on päises tavalise tekstina, ilma noolte ja rippmenüüta.
**Põhjus:** kontrollitud andmeid on ainult ühe päeva (12.11.2026) ja ühe rühma kohta. Toimivad nooled näitaksid tühja päeva, mittetoimivad aga eksitaksid kasutajat.
**Alternatiivid:** nooled ja rippmenüü keelatud (`disabled`) olekus, et paigutus vastaks Figmale; toimivad nooled tühja päeva teatega.
**Allikas või eeldus:** lähteülesanne nõuab 12. novembri RIF2 päevavaadet; reegel „ära lisa funktsioone, mida lähteülesanne ei nõua".

## 2026-11-10 – HK roheline ainult rühmatähise ringina

**Otsus:** roheline `#A4D65E` on kasutusel ainult rühmatähise „RIF 2" ümber oleva ringina.
**Põhjus:** soov tuua suunast B kaasa HK roheline, ilma et see konkureeriks punase „Järgmine tund" kaardiga. Rohelise kontrast valgel on u 1,6:1, seega sobib see ainult kaunistuseks, mitte tekstiks.
**Alternatiivid:** roheline olekusilt („Täna"), nagu suunas B; suund A ilma roheliseta.
**Allikas või eeldus:** autori otsus; WCAG 2.2 1.4.3 ja 1.4.11. Kui rühmatähis muutub rippmenüüks, tuleb piirjoone kontrast tõsta vähemalt 3:1 peale.

## 2026-11-10 – Puuduv ruum kuvatakse selgelt

**Otsus:** kui ruum pole tunniplaanis märgitud, on kaardil „Ruum: tunniplaanis märkimata" ja loendis „Ruum märkimata".
**Põhjus:** ruum on põhikasutusjuhtumi osa. Tühi koht jätaks mulje, et info on kadunud või leht katki, ja ruumi välja mõelda ei tohi.
**Alternatiivid:** ruumi rida peita; kriips „–".
**Allikas või eeldus:** tunniplaani kuvatõmmis (veerg KOHT tühi); suuna A kujundus.

## 2026-11-10 – Järgmine tund arvutatakse kellaaja järgi

**Otsus:** kaart näitab käimasolevat tundi („Käimasolev tund"), selle puudumisel järgmist („Järgmine tund"). Kui kõik tunnid on läbi, on kaardil „Selle päeva tunnid on läbi." Silt „Täna" on päises ainult tunniplaani päeval.
**Põhjus:** brief'i järgi puudub praegu „täna ja praegu" fookus. Staatiline „järgmine tund" muutuks pärast esimest tundi valeks.
**Alternatiivid:** alati esimene tund esile tõstetud (staatiline kavand).
**Allikas või eeldus:** brief „Mis puudub"; eeldus, et kasutaja seadme kell on Eesti ajas.

## 2026-11-10 – Ainekood ja maht jäävad põhivaatest välja

**Otsus:** põhivaates on aeg, aine nimi, ruum ja õppejõud. Ainekood (nt HKI5122.HK) ja maht on andmefailis, aga ei kuvata.
**Põhjus:** tudeng otsib vahetunnis aega, ainet ja ruumi; kood ja maht lisavad müra.
**Alternatiivid:** kood väikeses kirjas aine nime all (nagu suunas B).
**Allikas või eeldus:** suund A; väidete tabel nr 9 („Aine kood ei pea olema esmases vaates").

## 2026-11-10 – Mobiil esimesena, murdepunkt 800 px

**Otsus:** kitsal ekraanil on kaart ja loend üksteise all, alates 800 px kõrvuti (kaart vasakul).
**Põhjus:** põhikasutus on telefonis portrait-vaates; järgmine tund peab olema nähtav ilma kerimata.
**Alternatiivid:** eraldi mobiili- ja arvutivaade.
**Allikas või eeldus:** brief „Kasutusolukorrad"; suuna A mobiili- ja arvutikavand.

## 2026-11-23 – Navigeerimine

**Otsus:** Lisan siiski vaated Täna/Homme/Nädal/Kuu.
**Põhjus:** õpilane leiab need samast kohast kus vanas tunniplaanis harjunud.
**Alternatiivid:** dropdown näiteks.
**Allikas või eeldus:** suund B eelvaade.

## 2026-11-23 – puuduva info eristamine

**Otsus:** Kui ruum( või muu info) pole märgitud, siis on eraldi silt katkendjoonega.
**Põhjus:** Info eristamine paremini ja selgemalt.
**Alternatiivid:** Suunas A oli puuduv ruum lihtsalt tekts.
**Allikas või eeldus:** Info selgus ja eristatavus.

2026-12-02 - vaatenupu külgpadding
**Otsus:** Vaatenupu külgpadding space-2 kõikjal
**Põhjus:** üks väärtus Figmas ja koodis.
**Alternatiiv:** eraldi mobiili- ja desktopiväärtus.
**Allikas:** kontroll 320 px laiusel.

2026-12-02 – Tunniplaani andmed .ics failist Node'i skriptiga

**Otsus:** tunniplaani andmed laeb skript `scripts/fetch-timetable.js` (käsk `npm run fetch-data`) kolledži tunniplaani `.ics` failist (`iCal.php`) ja salvestab need faili `src/data/timetable.json`. Leht loeb ainult seda JSON-faili. Vahemik on eelmise kuu 1. kuupäevast kuni 3 kuud ette, ühe päringuga.
**Põhjus:** tunniplaani server ei luba päringuid teiselt domeenilt (CORS-päised puuduvad), seega brauser ei saa andmeid otse lugeda. Node'is CORS ei kehti. `.ics` on standardne vorming kindlate väljadega (algus, lõpp, aine, ruum), HTML-tabeli parsimine läheks katki iga kujundusmuudatusega. JSON repos töötab ka GitHub Pagesis ilma serverita ja andmed on kontrollitavad.
**Alternatiivid:** HTML-tabeli (`tunniplaan.php`) parsimine; Vite proxy (töötab ainult `npm run dev` ajal, Pagesis mitte); avalik CORS-proksi (ebausaldusväärne, päringud käivad kolmanda osapoole kaudu); andmed käsitsi koodi (nagu varem `timetable.js`).
**Allikas või eeldus:** tunniplaani lehe `js/ext.js` uurimine ja päringute proovimine (2.12.2026). Eeldus: `.ics` ajad on Eesti aeg (`X-WR-TIMEZONE:Europe/Tallinn`). Puudus: andmed ei uuene ise, skript tuleb käsitsi uuesti käivitada (hiljem nt GitHub Actions).

## 2026-12-02 – Päeva vaade päris andmetega, olek kella järgi

**Otsus:** leht loeb tunnid failist `src/data/timetable.json` ja näitab olekut kella järgi (uueneb kord minutis): tund käib → suur kaart „Käimasolev tund" + edenemisriba; järgmine tund pole alanud → „Järgmine tund"; tunnid läbi, muu päev või tunde pole → suurt kaarti ei näidata.
**Põhjus:** brief'i järgi puudub praegu „täna ja praegu" fookus. Staatiline kavand näitaks pärast esimest tundi vale infot.
**Alternatiivid:** staatiline 12.11 vaade (eelmine kodutöö); alati esimene tund esile tõstetud.
**Allikas või eeldus:** brief „Mis puudub"; Figma vaated `main-view--*` (05 Main view). Eeldus: kasutaja seadme kell on Eesti ajas.

## 2026-12-02 – Andmed fetch()-iga, failina avamine ei tööta

**Otsus:** leht loeb JSON-i `fetch()`-iga. Kui `index.html` avatakse otse failina, näitab leht teadet „Ava leht serveri kaudu".
**Põhjus:** üks andmefail, lihtsam kood. GitHub Pagesis ja `npm run dev` ajal töötab.
**Alternatiivid:** skript kirjutab lisaks `timetable.js` faili, mida leht loeb tavalise `<script>` sildiga (töötaks ka failina, aga kaks andmefaili).
**Allikas või eeldus:** brauserid keelavad `file://` aadressilt `fetch()` päringu.

## 2026-12-02 – Tänane päev alati rohelise äärisega

**Otsus:** tänase päeva tulbal on alati silt „Täna" ja roheline ääris, ka siis, kui tunde pole. Punane tähendab ainult käimasolevat või järgmist tundi.
**Põhjus:** kasutaja peab kohe nägema, et vaatab tänast päeva. Ühel värvil on üks tähendus.
**Alternatiivid:** Figma `main-view--*--empty` vaade, kus tunnita tänasel päeval äärist pole.
**Allikas või eeldus:** autori otsus; kõrvalekalle Figmast.

## 2026-12-02 – Käimasolev tund nimekirjas ilma edenemisribata

**Otsus:** päeva tulbas on käimasolev tund `lesson-card--next` (punane raam), edenemisriba on ainult suures kaardis.
**Põhjus:** sama info kaks korda kõrvuti lisab müra; märksõna „rahulik".
**Alternatiivid:** Figma `day-column` komponent, kus käimasoleva tunni kaardis on ka riba.
**Allikas või eeldus:** autori otsus; moodboard.

## 2026-12-02 – Vahemikust väljas päev

**Otsus:** kui valitud päev on väljaspool laaditud andmeid, näitab päeva tulp „Selle päeva andmeid pole laaditud", mitte „Tunde pole".
**Põhjus:** „Tunde pole" võiks eksitada: tunnid võivad olla, lihtsalt laadimata.
**Alternatiivid:** nooled peatuvad vahemiku piiril; „Tunde pole" nagu Figmas.
**Allikas või eeldus:** andmed on vahemikus eelmise kuu 1. kuupäevast kuni 3 kuud ette (`npm run fetch-data`).

## 2026-12-02 – Täna/Homme ja nooled töötavad, Nädal ja Kuu passiivsed

**Otsus:** Täna, Homme ja kuupäeva nooled töötavad. Valitud päev on URL-is (`#paev=`). Nädal ja Kuu on nähtavad, aga `aria-disabled`.
**Põhjus:** päris andmetega on päevade vahel liikumine vajalik. Nädala ja kuu vaated on Figmas olemas, kuid koodis veel tegemata. Nupud jäävad nähtavaks, et paigutus vastaks Figmale.
**Alternatiivid:** Nädal ja Kuu peita; kõik vaated korraga teha.
**Allikas või eeldus:** 10.11 otsus (nooled ära) on sellega asendatud, sest nüüd on andmed ka teiste päevade kohta.
Muudetud 2026-12-02: Nädal töötab (URL `#nadal=`). Muudetud 2026-12-03: Kuu töötab (URL `#kuu=`).

## 2026-12-02 – Nädala vaade 7 veeruna alates 1200 px

**Otsus:** nädal on 7 veeruna alates 75em (1200 px). Kitsamal ekraanil on päevad üksteise all (mobiili paigutus).
**Põhjus:** 1024 px juures jääks tunnikaardi sisu ~81 px laiuseks ja ainenimed („Tagarakenduste") murduksid keset sõna. Figma kujundus on tehtud 1280 px peale.
**Alternatiivid:** sama murdepunkt mis mujal (40em / 640 px); 7 veergu alates 640 px koos külgsuunas kerimisega.
**Allikas või eeldus:** Figma `main-view--week-desktop` (1280 px); kontroll brauseris 1024, 1200 ja 1280 px laiusel.

## 2026-12-02 – Nädalavahetus kitsas ainult tunnita

**Otsus:** laupäev ja pühapäev on 120 px laiused ainult siis, kui neil pole tunde. Tunniga nädalavahetuse päev on sama lai kui E–R.
**Põhjus:** andmetes on ka laupäevaseid tunde (nt 28.11 Graafilise disaini alused). 120 px veerus jääks tunnikaardi sisu ~72 px ja tekst murduks iga paari tähe järel.
**Alternatiivid:** alati kitsas, nagu Figmas.
**Allikas või eeldus:** `src/data/timetable.json`; Figma `main-view--week-desktop`.

## 2026-12-02 – Tühi päev mobiilis õhukese reana

**Otsus:** nädala vaates on tunnita päev mobiilis õhuke hall rida ilma „Tunde pole" tekstita (`day-column--collapsed`). Laial ekraanil on see tavaline veerg tekstiga „Tunde pole".
**Põhjus:** mobiilis on oluline kiiresti tundidega päevadeni jõuda. Tühjad päevad on näha, aga ei võta ruumi.
**Alternatiivid:** tühjad päevad välja jätta; kõik päevad täismõõdus.
**Allikas või eeldus:** Figma `main-view--week-mobile`, `day-column` `state=collapsed`.

## 2026-12-02 – Nädala vaates käimasolev tund koos ribaga

**Otsus:** nädala vaates on tänase päeva käimasolev tund `lesson-card--current` (punane raam + edenemisriba), järgmine tund `lesson-card--next`.
**Põhjus:** nädala vaates pole suurt kaarti, seega on riba ainus koht, kus edenemine näha on.
**Alternatiivid:** nagu päevavaates, ilma ribata.
**Allikas või eeldus:** Figma `main-view--week-desktop`; täiendab 02.12 otsust „Käimasolev tund nimekirjas ilma edenemisribata", mis kehtib ainult päevavaates.

## 2026-12-03 – Kuu vaate desktopi ruudustik alates 1200 px

**Otsus:** kuu vaade on desktopi ruudustikuna (päeva lahtrid tunnikiipidega) alates 75em (1200 px), sama murdepunkt mis nädala vaatel. Kitsamal ekraanil on mobiili kalender (punktid + valitud päeva tunnid all).
**Põhjus:** 640 px juures oleks lahter ~75 px ja kiibis mahuks vaid „10:00 V…". Üks murdepunkt nädala ja kuu jaoks on lihtsam.
**Alternatiivid:** 64em (1024 px), lahter ~130 px; 40em (640 px), sama mis mujal.
**Allikas või eeldus:** Figma `main-view--month-desktop` (1280 px) ja `main-view--month-mobile` (320 px); kontroll brauseris 1199, 1200 ja 1280 px laiusel.

## 2026-12-03 – Desktopis viib päevale klõps päevavaatesse

**Otsus:** desktopis avab kuu vaate päevale klõpsamine selle päeva päevavaate (`#paev=`), brauseri tagasi-nupp toob kuu tagasi. Desktopis pole valitud (helehalli) olekut, aga päeval on hover. Mobiilis jääb nagu Figmas: päev valitakse ja tunnid tulevad kalendri alla.
**Põhjus:** desktopis on kiibid lõigatud ja täielikke tunde kuskil ei näidata. Kasutaja tahab päeva sisu näha ja liigub kohe edasi, seega pole valitud olekut vaja. Hover näitab, et päev on klõpsatav.
**Alternatiivid:** ainult esiletõst (helehall), nagu Figmas; valitud päeva tunnid ka desktopis ruudustiku all.
**Allikas või eeldus:** autori otsus; kõrvalekalle Figmast (`calendar-day` `state=selected` jääb desktopis kasutamata).

## 2026-12-03 – Teise kuu päevad ilma läbipaistvuseta

**Otsus:** kuu vaates on eelmise ja järgmise kuu päevade numbrid `--color-text-secondary` värviga ilma 60% läbipaistvuseta. Need päevad pole klõpsatavad ja on ekraanilugeja eest peidetud.
**Põhjus:** Figma 60% läbipaistvusega hall tekst annaks kontrastiks umbes 2,6:1 (WCAG 2.2 AA nõuab 4,5:1). Ilma läbipaistvuseta on kontrast 5,5:1. Teise kuu päeva eristab ka hall lahtri taust.
**Alternatiivid:** täpselt Figma järgi 60% läbipaistvusega; teise kuu päevad üldse ära jätta.
**Allikas või eeldus:** WCAG 2.2 1.4.3; Figma `calendar-day` / `calendar-cell` `state=outside`.

## 2026-12-03 – Tänane päev on kuu vaates alati roheline

**Otsus:** kui tänane päev on mobiilis ka valitud päev, jääb see roheliseks (mitte helehalliks).
**Põhjus:** roheline tähendab alati „täna" (vt 02.12 „Tänane päev alati rohelise äärisega"). Valitud olekut annab ekraanilugejale edasi `aria-pressed` ja valitud päeva tunnid on kalendri all.
**Alternatiivid:** valitud olek kirjutab tänase üle (helehall).
**Allikas või eeldus:** Figmas pole tänase ja valitud päeva koosolekut.

## 2026-12-03 – Päeva vaate neli olekut

**Otsus:** päeva vaatel on neli olekut: tund käib → kaart „Käimasolev tund" + edenemisriba; tund pole veel alanud → kaart „Järgmine tund"; tunnid läbi → suurt kaarti pole, päeva tunnid on hallid; tunde pole → tekst „Tunde pole", tänasel päeval silt „Täna". Nimekirja tunnikaartidelt eemaldati silt „Järgmine tund" ja tekst „Käimas · veel …".
**Põhjus:** tundus üleliigne, progressi riba tundus intuitiivsem ja lihtsam.
**Alternatiivid:** värvidega eraldamine.
**Allikas või eeldus:** Figma vaated `main-view--*`; täpsustab 02.12 otsuseid „Päeva vaade päris andmetega, olek kella järgi" ja „Käimasolev tund nimekirjas ilma edenemisribata".
**AI kasutus:** Claude Code tegi olekud koodis ja kontrollisin neid `?aeg=` parameetriga brauseris.

## 2026-12-03 – Värvide tähendus

**Otsus:** roheline = täna (silt „Täna", tänase päeva ääris, kuu vaates tänase päeva lahter); punane = käimasolev või järgmine tund; helehall = valitud päev (mobiili kuu vaade). Rohelisel taustal on number ja tekst tume (`--color-text-primary`).
**Põhjus:** ühel värvil üks tähendus. Tume tekst rohelisel annab kontrastiks 5,87:1, hall tekst ainult 3,53:1 (WCAG 2.2 AA nõuab 4,5:1).
**Alternatiivid:** teised värvid.
**Allikas või eeldus:** `docs/design-system.md` kontrastitabel; 02.12 „Tänane päev alati rohelise äärisega", 03.12 „Tänane päev on kuu vaates alati roheline".
**AI kasutus:** Claude Code arvutas kontrastid värvikoodide põhjal.

## 2026-12-03 – Kuu vaates kuni 3 tundi päevas

**Otsus:** desktopi kuu vaates on päeva lahtris kuni 3 tunnikiipi, ülejäänud on kokku võetud tekstiks „+N veel".
**Põhjus:** Kuuvaates ühel päeval max 3 tundi, sest rohkem ei mahu ja üldjuhul ka pole. Kui peaks olema, siis tuleb +1.
**Alternatiivid:** Kõik ära mahutada
**Allikas või eeldus:** Figma `main-view--month-desktop`, `calendar-day`.
**AI kasutus:** Claude Code tegi koodis.

## 2026-12-03 – Suurtähed eemaldatud (Figma → kood)

**Otsus:** tekstistiil Label/md on Figmas ilma suurtähtedeta (Case: None). Koodist eemaldati `text-transform: uppercase` (vaatenupud, silt, rühmavalik).
**Põhjus:** loetavus ja rahulikum üldpilt (vt „Lõplikud otsused" → Font).
**Alternatiivid:** suurtähed alles, nagu enne.
**Allikas või eeldus:** Figma tekstistiil Label/md; commit `0f5d625`.
**AI kasutus:** muutsin ise Figmas; Claude Code eemaldas reeglid koodist.

## 2026-12-03 – Kasutajatesti meetod

**Otsus:** kvalitatiivne test, testija mõtleb valjusti. 3–5 üliõpilast, iga testija teeb ülesanded mobiilis ja arvutis. Test toimub kooli sessil.
**Põhjus:** kvalitatiivne ja mõtle-valjusti annab ülevaate, mida testija mõtleb, kui mingeid toiminguid sooritab. 3-4 testijat võiks olla optimaalne, et saada ülevaade, kas asi on toimiv. Kursusekaaslastega saan kohtuda alles sessil.
**Alternatiivid:** Lihtsalt kasuta ja räägi, mida teed. Pole etteantud ülesandeid.
**Allikas või eeldus:** `docs/user-test.md`.
**AI kasutus:** Vormistus ja user-test faili koostamine.

## 2026-12-03 – Figma ja koodi ühendus: Claude Code + Figma MCP

**Otsus:** Figma ja kood on ühendatud Claude Code'i ja Figma ametliku MCP serveriga (`.mcp.json` repos).
**Põhjus:** Õppejõu nõue, et töötab mõlemas suunas (Figma → kood ja kood → Figma) ühes kohas; commitid ja Figma versioonid on tõend.
**Alternatiivid:** Tokens Studio + GitHub (ainult tokenid, mitte komponendid ja vaated); Figma Code Connect (seob komponendid koodiga, aga ei muuda Figmat).
**Allikas või eeldus:** `docs/figma-code-sync.md`.
**AI kasutus:** Claude Code tegi sünkroonimise ja kirjutas `figma-code-sync.md` mustandi.

## 2026-12-10 – Katse: ainekaart (haru `experiment/subject-card`)

**Otsus:** katsena on tunnikaardil nupp „Aine tutvustus", mis avab dialoogi ainekaardiga: aine nimi, kood, EAP, kontrollivorm, eesmärk, lühikirjeldus ja link ÕIS-i. Andmed on ainult ühe aine kohta (Kasutajaliidese disain, HKI5120.HK), failis `src/data/subjects.json`. Teistel ainetel nuppu pole. Nupp on päeva ja nädala nimekirjas ning mobiili kuu vaates valitud päeva all (desktopi kuu vaate kiipides mitte, sealt viib klõps päeva vaatesse). Figmas: komponent `subject-card` (device = desktop · mobile), `lesson-card` omadus `subject`, ikoon `icon/x` ja näidisvaade `main-view--mobile--subject-card`. Katse on eraldi harus, põhiharu ja avalik leht ei muutu.
**Põhjus:** näidata õppejõule, kuidas minu töövoog AI-ga töötab: minu prompt → AI küsib täpsustusi → AI näitab plaani → mina kinnitan → AI teeb ja kontrollib → mina otsustan. [TÄIENDA: kas ainekaart on tudengile vajalik ja kas see jääb lahendusse]
**Alternatiivid:** terve tunnikaart klõpsatav (klaviatuuri ja ekraanilugejaga ebaselgem kui eraldi nupp); ainekaart Figmas enne koodi (tavapärane töövoog, seekord jäeti ära); kõik ained korraga (rohkem käsitsi kopeeritud teksti, mida tuleb kontrollida).
**Allikas või eeldus:** ainekaart ÕIS-is https://ois2.tlu.ee/tluois/aine/HKI5120.HK (loetud 10.12.2026), eesmärk ja lühikirjeldus sõna-sõnalt. Kõrvalekalle: brief ainekaarti ei nõua ja Figmas seda komponenti pole.
**AI kasutus:** Claude Code küsis täpsustavad küsimused (koht, aine, sisu, tõendus), näitas plaani ja ootas kinnitust, luges ainekaardi ÕIS-ist, tegi haru, andmefaili, dialoogi, nupu ja stiilid ning kontrollis brauseris 320 ja 1280 px laiusel (klaviatuur: Enter avab, Esc sulgeb, fookus läheb nupule tagasi). Valikud (ainult kood, eraldi haru, see aine, eesmärk ja lühikirjeldus) tegin mina.

## 2026-12-10 – Kuu vaates valitud päeva tunnid nagu nädala vaates

**Otsus:** mobiili kuu vaates on valitud päeva all tänase päeva käimasolev tund punase raami ja edenemisribaga (`lesson-card--current`), järgmine tund punase raamiga (`lesson-card--next`). Muul päeval on kaardid hallid. Nupp „Aine tutvustus" on ka seal.
**Põhjus:** [TÄIENDA]
**Alternatiivid:** kõik kaardid hallid ilma esiletõstuta (varasem lahendus, Figma `main-view--month-mobile`).
**Allikas või eeldus:** asendab 03.12 kirjelduse „valitud päeva tunnid hallid ilma punase esiletõstuta" (`design-system.md`). Figma näidises on valitud 26.11, mis pole täna, seega jääb see hall.
**AI kasutus:** Claude Code muutis koodi ja kontrollis brauseris 320 px laiusel.

## Lõplikud otsused:

- Värvid:
  Tulevad moodboardist ja TLÜ enda visuaalsest identiteedist. Punane on rõhuvärv, roheline "täna" sildile, heledam hall taustaks ja tumedam hall põhi kirjaks. Üldpilt peaks jääma rahulik ja neutraalne.

- Font:
  Inter - kuna see on hästi loetav, neutraalne ja klassikaline ning toetab täpitähti. Üks font kogu lehel. Suurus ja kaalud lisavad hierarhia. Muutsin suurtähed siltidel väiketähtedeks, et parandada loetavust ja oleks rahulikum üldpilt.

- Tüpograafia skaala:
  12 / 14 / 16 / 20 / 24 / 32 / 48 – klassikaline skaala, mille astmed on selgelt eristuvad.

- Desktopi ja mobiili moodid:
  kuna destopil olev 48ps kellaajana ei mahu mobiililaiusele.

- label/size mobiilis 12 px:
  mobiilis on mõned nupud ja stiilid kompaktsemad.

- Tume teema puudub:
  Kuna oli valikuline, siis keskendusin nõutud osadele.

-Ruum tunniplaanis:
12.11 tunniplaanis oli ruumi veerg tühi, seega näitab põhivaade „Ruum märkimata“ ja room-tag varianti room=missing. Komponendi näidistekstiks jätsin „Ruum 205“, sest enamasti on ruumid tunniplaanis märgitud. Märkimata ruumi kuvab katkendliku joonega.
Uuendus 2.12: tunniplaani andmetes on 12.11 mõlema tunni ruum nüüd Arvutilabor 203, ruum lisati hiljem. Andmetes on endiselt 14 tunnil 24-st ruum märkimata, seega olek room=missing jääb oluliseks

- Pika teksti test:
  Testis tuli välja, et pika teksti puhul murdub nimetus poole sõna pealt. Muutsin tokeni fonti 24 pealt 20 px peale.
  - Kustutasin failid timetable.js ja main.js
    Selles kodutöös on põhivaade staatiline (RIF 2, 12.11) ja seetõttu kellaajast sõltuv järgmise tunni arvutus ,mis eelmises kodutöös sai sisse pandud jäeti välja, sest kodutöö fookus on disainisüsteem.

##Kasutatud AI tööriistad:

- Claude artefakt, mis lõi suuna esialgsed kavandid
- Claude + Figma plugin, mis sai muuta otse Figma faile.
- Claude Code lõi index.html.

1. Claude tegi kavandi.
   Mina andsin ette moodboardi, märksõnad, värvid (TLÜ CVI), fondi valik.

2. Lõin ise primitiivid ja tokenid. Claude kontrollis nimetused üle ja lisas enamus muutujatele code syntax. Mõned tegin alguses ise, et teada, kuidas see käib.

3. Direction failis AI korrastas paigutuse, parandas märkuseid ja lasin lisada logo ploki, mille andsin ette TLÜ lehelt.

4. Foundation lehel korrastas AI samuti paigutust ja märkuseid.

5. Tegin päeva vaate ja navigatsiooni komponendid ise, Ülejäänud lasin teha AI-l juhiste järgi. Jooksvalt parandasin ja muutsin ise. Näiteks progressi riba värvi, siltide asukohta ja värvi jms.

6. Claude Code: tegi Figma kujunduse järgi `index.html`, `main.css` ja `main.js`, andmete laadimise skripti, sünkroonis Figma ja koodi (vaatenupu padding, suurtähed) ning kontrollis lehte brauseris. Otsused (olekud, värvide tähendus, vahemik, andmete laadimise viis) tegin mina.

7. Claude (Cowork, Figma MCP): tegi kuu ja nädala vaated minu juhiste järgi.

8. Minu otsused ja muudatused:

- Tänase päeva ümber rohline raam, ka siis kui tunde pole, sildi kirja stiil ja värv.
- Nädalavaates L ja P väiksemad, kuna mulle tundub, et selline muster annab paremini klassikalise päeviku vaadet edasi.
- Lisasin ja eemaldasin Käimas oleva loengu sildi, kuna see tundus üleliigne, progressi riba tundus intuitiivsem ja lihtsam.
- Kalendri vaates tänase ja valitud päeva erisus, täna on roheline, mis järlgib igas vaates sama mustrit.
- Kuuvaates ühel päeval max 3 tundi, sest rohkem ei mahu ja üldjuhul ka pole. Kui peaks olema, siis tuleb +1.

- Kasutajatesti edasi lükkamine ja meetod ning küsimused.
