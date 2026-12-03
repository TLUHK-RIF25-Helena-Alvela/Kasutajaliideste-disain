# Kasutajatest

> **Seis 3.12.2026:** test on ette valmistatud, kuid veel läbi viimata. Testijatega ehk kursusekaaslastega saan kohtuda alles kooli sessil. Test viiakse läbi seal ja tulemused lisatakse sellesse faili. Töö on esitatud testiplaaniga, et ülevaataja saaks juba praegu ülesandeid proovida.

Testitav lahendus: [TUNNIPLAAN](https://tluhk-rif25-helena-alvela.github.io/Kasutajaliideste-disain/)
Figma: [FIGMA LINK](https://www.figma.com/design/fvD0NG5egR90XVHLFoBEui/Tunniplaan---Helena?node-id=0-1&t=uHkteIxeNncUT3qW-1)

## 1. Kelle peal testin ja miks

Lahenduse sihtrühm on **TLÜ Haapsalu kolledži üliõpilased**, kes avavad tunniplaani peamiselt telefonis, et kiiresti teada saada järgmise tunni aeg, aine ja ruum.

| #   | Testija                                                                | Miks just tema                                                                                 | Seade           |
| --- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | --------------- |
| T1  | RIF 2 kursusekaaslane                                                  | Kasutab sama tunniplaani igapäevaselt, oskab võrrelda praegusega                               | mobiil + arvuti |
| T2  | RIF 2 kursusekaaslane                                                  | Teine igapäevane kasutaja, kontrollib, kas T1 tähelepanekud korduvad                           | mobiil + arvuti |
| T3  | Teise kursuse või eriala üliõpilane                                    | Ei tunne RIF 2 tunde, näeb lahendust värske pilguga (kas see on arusaadav ilma eelteadmiseta?) | mobiil + arvuti |
| T4  | Koolitusel osaleja, kes kasutab telefoni harvemini või suurema kirjaga | Ligipääsetavus: kas info on loetav ka siis, kui kasutaja pole tehnikakindel                    | mobiil          |

## 2. Testi korraldus

- **Kestus:** umbes 15 minutit inimese kohta.
- **Seadmed:** iga testija teeb ülesanded **telefonis** (põhikasutusjuht) ja **arvutis**.
- **Meetod:** testija mõtleb valjusti, mina ainult vaatan ja kirjutan üles, **ei aita ega suuna**. Kui testija küsib, vastan: „Kuidas sa ise arvad?“
- **Ajasimulatsioon:** lingis on `?aeg=…`, et kõik testijad näeksid täpselt sama olukorda (andmed muutuvad päeva jooksul).
- **Lõpuküsimus** iga ülesande järel: „Kui lihtne see oli, skaalal 1–10?“ (1 = väga raske, 10 = väga lihtne).

### Mida ütlen testijale alguses

> Testin oma tunniplaani uut kujundust, mitte sind – valesid vastuseid pole. Kui midagi on keeruline, on see kujunduse viga. Palun räägi valjusti, mida mõtled ja otsid. Testi ajal ei aita, aga pärast vastan täpsustavatele küsimustele.

## 3. Ülesanded

**Ülesanne 1 – järgmine tund (mobiil)**
[LINK](https://tluhk-rif25-helena-alvela.github.io/Kasutajaliideste-disain/?aeg=2026-11-12T09:45)

> „Kujuta ette, et on neljapäev, 12.november, kell 9.45 hommikul. Sa oled RIF 2 üliõpilane. Leia, mis kell ja millises ruumis on sinu järgmine tund ja mis aine see on.“

Oodatav vastus: 10:00–13:15, Veebiraamistike rakendamine, Arvutilabor 203.
Mida jälgin: kas vastus leitakse ilma kerimata; kas „Järgmine tund“ silt on arusaadav.

**Ülesanne 2 – käimasolev tund (mobiil)**
[LINK](https://tluhk-rif25-helena-alvela.github.io/Kasutajaliideste-disain/?aeg=2026-11-12T12:00)

> „Nüüd on kell 12 päeval. Kas sul on praegu tund? Umbes kui kaua see veel kestab ja mis tund on pärast seda?“

Oodatav vastus: jah, Veebiraamistike rakendamine kuni 13:15 (veel umbes 1 h 15 min); pärast seda 14:15 Kasutajaliidese disain.
Mida jälgin: kas edenemisriba ilma tekstita („Käimasolev tund“ + riba) on arusaadav; kas testija arvutab aega ise kellaajast või ribast.

**Ülesanne 3 – teine päev kuu vaates (mobiil, seejärel arvuti)**
[LINK](https://tluhk-rif25-helena-alvela.github.io/Kasutajaliideste-disain/?aeg=2026-11-12T09:00#kuu=2026-11)

> „Kuuvaates mobiilis, kas saad aru, mis päev täna on. Vali üks päev, millal on sul RIF 2 tudengina tunnid, mis tunnid sel päeval on."
