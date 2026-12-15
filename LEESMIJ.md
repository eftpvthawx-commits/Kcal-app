# Kcal: calorieteller voor Android
Engineered by Axel Tinus

De app is een web-app (PWA). Je zet hem één keer gratis online via GitHub Pages. Daarna installeer je hem vanuit Chrome op je telefoon. Hij krijgt dan een eigen icoon, opent zonder adresbalk en werkt ook offline.
**Je gegevens staan alleen op je telefoon.** Alleen de app-bestanden staan online, je eten en gewicht niet.

## Bestanden
Upload deze 8 naar GitHub: index.html · manifest.webmanifest · sw.js · icon-192.png · icon-512.png · icon-192-maskable.png · icon-512-maskable.png · LEESMIJ.md
`kcal-doorgeefscript.js` hoeft niet naar GitHub. Die gebruik je in stap 6.

## Stap 1: GitHub-account (eenmalig)
1. Ga naar https://github.com en klik **Sign up**. Maak een gratis account aan.
2. Onthoud je gebruikersnaam. In dit voorbeeld heet die `axeltinus`.

## Stap 2: Bestanden online zetten
1. Klik rechtsboven op **+** en dan op **New repository**.
2. Typ bij *Repository name*: `kcal`
3. Kies **Public**. Dat moet voor gratis GitHub Pages. Alleen de code is dan zichtbaar, niet je gegevens.
4. Klik **Create repository**.
5. Klik op de pagina die volgt op de link **uploading an existing file**.
6. Pak de zip uit. Sleep de **8 losse bestanden** in het vak. Sleep niet de map zelf.
7. Klik onderaan op **Commit changes**.

## Stap 3: GitHub Pages aanzetten
1. Klik in je repository bovenaan op **Settings**.
2. Klik links op **Pages**.
3. Kies bij *Source* **Deploy from a branch**. Kies bij *Branch* **main** en **/ (root)**. Klik **Save**.
4. Wacht 1 à 2 minuten en ververs de pagina. Bovenaan staat dan je adres, bijvoorbeeld
   `https://axeltinus.github.io/kcal/`

## Stap 4: Installeren op je Android-telefoon
1. Open dat adres in **Chrome** op je telefoon.
2. Tik op het menu **⋮** rechtsboven en dan op **App installeren** (soms heet het **Toevoegen aan startscherm**). Kies **Installeren**.
3. Open Kcal voortaan via het icoon op je startscherm.
4. Bij het eerste keer scannen vraagt de app om cameratoegang. Kies **Toestaan**.

## Stap 5: Eerste keer instellen
1. **Profiel**: vul geslacht, geboortejaar, lengte, gewicht, activiteit en doel in. Je dagdoel en macro's worden dan berekend.
2. **NEVO-tabel** (voor onverpakt eten zoals aardappels, kip of appel):
   - Ga op je laptop naar https://www.rivm.nl/nederlands-voedingsstoffenbestand. Kies **Download dataset**, ga akkoord met de voorwaarden en download het bestand.
   - Pak de zip uit en zoek het CSV-bestand (of het Excel-bestand) met de voedingswaarden.
   - Zet dat bestand op je telefoon, bijvoorbeeld via Google Drive of door het naar jezelf te mailen.
   - Kies in de app bij Profiel **Kies NEVO-bestand** en selecteer het bestand. Dit doe je maar één keer.
3. **Back-up**: tik af en toe op **Back-up maken** en bewaar het bestand in Drive. Wis je Chrome-gegevens of krijg je een nieuwe telefoon? Met **Terugzetten** haal je alles terug.

## Stap 6: Recepten van internet (optioneel, ±15 min)
**Ingrediënten plakken werkt meteen.** Ga naar Mijn eten → + Recept → Van internet en plak de lijst in het tekstvak.
Wil je een **link** plakken of een receptpagina vanuit Chrome **delen naar Kcal**? Dan heb je een eigen doorgeefscript nodig. Een web-app mag andere websites namelijk niet zelf uitlezen. Het script draait gratis bij Cloudflare. Doe dit op je laptop:

1. Maak een gratis account aan op https://dash.cloudflare.com/sign-up.
2. Klik links op **Compute (Workers)** → **Workers & Pages** → **Create** → **Start with Hello World!**. De namen kunnen iets anders zijn: zoek naar *Worker aanmaken*.
3. Noem de worker `kcal-proxy` en klik **Deploy**.
4. Klik op **Edit code**. Selecteer alle code (Ctrl+A), verwijder die en plak de inhoud van `kcal-doorgeefscript.js` (open het bestand in Kladblok).
5. Ga op je telefoon in Kcal naar **Profiel → Recepten van internet**. Tik op **Kopieer** bij de sleutel en mail die naar jezelf.
6. Vervang in de code op de laptop `PLAK-HIER-DE-SLEUTEL` door die sleutel. De aanhalingstekens laat je staan. Klik **Deploy**.
7. Kopieer het adres van je worker, bijvoorbeeld `https://kcal-proxy.axeltinus.workers.dev`. Zet dat in Kcal bij **Adres doorgeefscript** en tik op **Test verbinding**. Je moet "Werkt!" zien.

Daarna: open een recept in Chrome → **⋮ → Delen → Kcal**. Of plak de link in Kcal.
- Bij sites met nette receptgegevens (zoals Damn Delicious) komen de ingrediënten en porties er vanzelf in. Staat er op de site een aantal kcal per portie, dan zie je dat ter controle naast de berekening van de app.
- Picnic toont geen aantal porties. Vul dat zelf in. Kijk ook de gevonden tekst na, want daar kan wat rommel tussen zitten.

**Controleren is nodig.** De app rekent cups, ounces, eetlepels en stuks om naar grammen. Die regels krijgen het label **Geschat**. Tik op een product om een ander te kiezen. Wat je kiest onthoudt de app voor de volgende keer.
**Tip:** heb je de NEVO-tabel al geïmporteerd vóór deze versie? Importeer hem dan nog één keer. Dan komen de Engelse namen erbij, zodat Engelse recepten beter gekoppeld worden.

**Knorr Wereldgerechten of een ander pakket:** kies Mijn eten → + Recept → Zelf samenstellen. Scan het pak als ingrediënt, tik op **hele verpakking** en voeg je vlees en groente toe.

## Zo werkt invoeren
- **+** (of *+ Toevoegen* bij een maaltijd) geeft vier tabbladen:
  - **Zoeken**: zoekt eerst in je eigen lijst en de NEVO-tabel. Is er niets gevonden, dan kun je online zoeken in Open Food Facts.
  - **Scannen**: barcode op de verpakking. Een gescand product wordt bewaard, zodat het de volgende keer ook offline werkt.
  - **Mijn eten**: je favorieten (★), recepten en eigen producten.
  - **Snel**: alleen kcal intypen, bijvoorbeeld in een restaurant.
- Tik op een regel om de hoeveelheid te wijzigen of de regel te verwijderen. Na verwijderen kun je dat nog **ongedaan maken**.
- Veeg links of rechts om naar een andere dag te gaan. Tik op de titel om terug te gaan naar vandaag.
- **Recepten**: vul de ingrediënten met hun gewicht in, daarna het gewicht ná het koken en het aantal porties.

## Drinken
- Op **Vandaag** staat het blok **Drinken**. Tik op **+ Glas water** (250 ml) of **+ Fles water** (500 ml).
- **+ Ander drankje**: zoek of scan bijvoorbeeld koffie met melk, cola, sap of bier. Kies het aantal ml. De calorieën tellen mee in je dagtotaal, de ml tellen mee voor je vochtdoel. Dit drankje komt daarna als snelknop in het blok te staan.
- **Eigen fles**: tik op *+ Eigen fles instellen* (of ga naar Profiel → Mijn flessen). Vul een naam en de inhoud in en kies wat erin zit. Daarna staat de fles als knop in het blok Drinken. Tik erop als hij leeg is, of kies ¾, ½ of ¼.
- Je vochtdoel stel je in bij **Profiel**. Daar kies je ook of vloeibaar eten in ml (soep, yoghurt) meetelt.
- **Trend** toont je vocht van de laatste 14 dagen.

## Sport
- Op **Vandaag** staat het blok **Sport**. Tik op **+ Sport toevoegen**, kies een sport, de intensiteit (bijvoorbeeld *±10 km/u* bij hardlopen) en de duur.
- De app rekent het verbruik uit met MET-waarden uit het *2024 Compendium of Physical Activities*: MET × je gewicht × tijd. Je rustverbruik wordt eraf gehaald, omdat dat al in je dagdoel zit.
- Heeft je horloge een waarde gegeven? Vul die in bij **eigen waarde**. Dan gebruikt de app die.
- Bij **Profiel** kies je of sportcalorieën bij je dagdoel worden opgeteld: niet, voor 50% (standaard) of voor 100%. **Log je je sport in de app, zet je activiteitsniveau dan op 'Zittend werk'.** Anders tel je je sport dubbel.
- Sessies die je vaak doet, verschijnen als snelknop.
- Staat je sport er niet bij (zoals padel)? Kies de sport die er het meest op lijkt, of vul de waarde van je horloge in.

## Recepten delen
- Open een recept in **Mijn eten** en tik op **Delen met iemand**, of tik op **Al mijn recepten delen**. Kies bijvoorbeeld WhatsApp.
- De ander tikt op de link. Kcal opent en vraagt of het recept moet worden opgeslagen. Hetzelfde recept opnieuw delen werkt het bij; er komt geen dubbel bij.
- Vul bij **Profiel** je naam in. Dan ziet de ander van wie het recept komt.

## Dag beheren
- Onderaan **Vandaag** staat **Dag beheren**. Kies eten, drinken en/of sport en tik op **Verplaatsen** (naar een andere datum) of **Verwijderen**. Beide kun je ongedaan maken.
- Kijk je naar een andere dag dan vandaag, dan staat bovenaan een donkere balk. Ben je de app langer dan een half uur uit geweest, dan springt hij vanzelf terug naar vandaag.

## Vezels
- Je ziet vezels als vierde balk. Het standaarddoel is 30 g (mannen) of 25 g (vrouwen); je past het aan bij **Profiel**.
- **Importeer de NEVO-tabel nog één keer**, dan komen de vezels erbij. Gescande producten krijgen vezels mee als die in Open Food Facts staan. Eerdere invoer heeft nog geen vezels.

## Een nieuwe versie zetten
1. Upload de gewijzigde bestanden opnieuw: open de repository, kies **Add file**, dan **Upload files** en daarna **Commit changes**.
2. Verhoog in `sw.js` het nummer van `VERSION`, bijvoorbeeld van `kcal-v1` naar `kcal-v2`. Zonder deze stap blijft je telefoon de oude versie tonen.
3. De app meldt daarna **Nieuwe versie beschikbaar**. Tik op **Bijwerken**.

## Bronnen
- Productgegevens: Open Food Facts (openfoodfacts.org), ODbL-licentie.
- Onverpakt eten: gebaseerd op gegevens van NEVO-online, RIVM, Bilthoven.
