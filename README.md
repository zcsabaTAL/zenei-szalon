# Zenei Szalon

Zenetudományi műhely, összehasonlító interpretációtár és fogalmi tudásgráf komolyzenei mesterművek elmélyült, mégis közérthető hallgatásához.

## 1. Mi a Zenei Szalon?

A Zenei Szalon egy magyar nyelvű, statikus webalkalmazás, amely klasszikus zenei és zenetudományi kísérőtársként szolgál családi és egyéni zenehallgatáshoz. A tervezés alapelve, hogy a rövid részletek helyett teljes tételeket és teljes műveket állítson középpontba, miközben a laikus érdeklődő és a szakmai fül számára egyaránt azonnal követhető támpontokat ad.

### Fő alapelvek és képességek

- **Teljes tételek és teljes művek:** Minden felvétel vágatlan koncert- vagy stúdiófelvételre épül, a formai ív megszakítása nélkül.
- **Ellenőrzött YouTube fejezet-időbélyegek és YouTube Premium felismerés:** A beépített Hallgatóterem szinkronizált formatérképe a felvételek pontos szakaszhatáraira ugrik a normál `youtube.com` beágyazással, így a böngészőben bejelentkezett YouTube Premium-előfizetők reklámmentesen hallgathatják a zenét.
- **Folyamatos háttérlejátszás és Mini-lejátszó sáv (Wave 5):** Miután elindítottad a lejátszást a Hallgatóteremben, a zene megszakítás nélkül szól tovább akkor is, amikor átlépsz az `1. Művek`, a `3. Portrék és Fogalmak`, a `4. Könyvtár` vagy az `5. Hanglabor` nézetre (a Hanglabor hangindításakor a háttérben futó YouTube automatikusan elnémul). Ilyenkor egy rögzített alsó Mini-lejátszó sáv mutatja a művet, az aktív szakaszt és a futó időt, közvetlen Lejátszás/Szünet és *Vissza a Hallgatóterembe* gombokkal.
- **5. Hanglabor: interaktív Web Audio + SVG okoslabor (Wave 7-32, `v32`):** 8 tematikus modul (0..7: 0. Alapozó modul: Kotta, Hangok és Akkordok, majd 1. Bach Katedrális-építő 2.0 barokk orgonaregiszterekkel és Picardiai zárlattal, 2. Mahler és Brahms Idő- és Ritmus-gép, 3. Liszt és Brahms Téma-mágus és Modális Zongora, 4. Bartók Tükör-komponáló 2.0 palindrom/inverzió/Fibonacci módokkal, 3 hangvilággal, 3 hangszereléssel és élő Antifonális párbeszéddel, 5. Ünnep, Vihar és Színpad Haydn üstdob-csapdájával, Vivaldi időjárás-keverőjével és a karácsonyi-színházi hangszínpalettával, 6. Mesterlabor: Stravinsky ritmusgép, Ravel hangszerelő paletta, Telemann barokk clarino-trombita és Kodály/Csajkovszkij/Leontovych cimbalom-cseleszta-harang stúdió, valamint 7. Mesterlabor: Spektrum, Vágy és Kozmosz Ravel Boléro orgona-felhangjaival, Wagner Trisztán-akkordjával és Prokofjev Rómeó és Júlia Lovagok táncával, R. Strauss Zarathustra napkeltéjével és C/H bitonalitásával, Hans Zimmer Interstellar űrorgonájával, valamint Rahmanyinov Moszkvai harangok 4 kottasoros csúcspontjával), 22 valódi ok-okozati SVG szimulációval (22 kísérlet), beépített Web Audio 2.0 szintetizátorral, összecsukható rögzített haladásjelző sávval (8 gyűjthető jelvény, helyi mentés a `zenei-szalon:v1:lab-progress` kulcs alatt), egyenként és tömegesen összecsukható modulkártyákkal (a HUD ugrógombjai automatikusan kinyitják a célmodult), 15 forgatható *Mítosz vs. Valóság* kártyával és 15 kérdéses, elrontott kérdéseket újrapróbáló Mester-kvízzel.
- **1 kattintásos „Külső YouTube + szinkron időmérő” mód és teljes Wikipédia EN/HU háló (Wave 7-32):** A Hallgatóteremben egyetlen kattintással átválthatsz külső YouTube + kézi szinkron időmérő módra (és vissza a beágyazott lejátszóhoz), a Beállítások panel őszinte 2 pontos útmutatót ad a böngészők harmadik feles süti-elszigeteléséről, és mind a 36 műhöz, mind a 29 zeneszerzőhöz, mind a 72 előadóhoz, valamint mind az 56 zenei fogalomhoz élőben ellenőrzött magyar és angol Wikipédia (valamint a 29 közkincs műhöz IMSLP, EU szerzői jogi védelemmel Hans Zimmernél és a többi védett szerzőnél) linkek kapcsolódnak.
- **A/B karmester- és előadó-összehasonlító + Tempó- és aránytérkép (`v21`):** Egyetlen kattintással válthatsz ugyanazon mű különböző előadásai között a szakaszszintű tájékozódás megőrzésével, a *Másik előadó (A/B)* fülön megjelenő **Tempó- és aránytérkép** pedig vizuálisan mutatja meg az előadások időbeli arányait és tételhossz-különbségeit.
- **Képes, 1 oldalas nyomtatható A4-es családi súgó (`v24-v32`):** A **Profil menüből** és a láblécből 1 kattintással megnyitható a különálló, 4 élő képernyőképpel illusztrált, nyomtatásra / PDF-mentésre optimalizált A4-es használati útmutató (`public/hasznalati-utmutato.html`, képernyős nyomtatás gombbal).
- **Vizuális gazdagítás: 36/36 mű történeti képgaléria, 8 vektorgrafikus zeneelméleti ábra, hatáslánc-triptichonok és vizuális Könyvtár katalógus (`v29-v32`):** A Hallgatóteremben immár mind a 36 kanonikus mű saját, ellenőrzött Wikimedia Commons történeti kísérőképpel (helyszínnel, kézirattal vagy korabeli plakáttal) jelenik meg, a `3. Portrék és Fogalmak` nézet kulcsfogalmait 8 egyedi, témakövető vektorgrafikus zeneelméleti ábra, a 6 hatásláncot pedig vizuális triptichonok gazdagítják, a `4. Könyvtár` pedig képes, vizuális katalógusként böngészhető.
- **Karcsúsított fejléc, kattintható logó, univerzális Vissza navigáció, összecsukható szűrők, 2 oszlopos fogalom-nézet és 7. Könyvtár polc (`v26-v32`):** A letisztult felső sávban a `Zenei Szalon` logó 1 kattintással visszavisz az `1. Művek` nyitó galériába, az aloldalakon kontextusfüggő **Vissza** gomb segíti a visszalépést, a `Súgó` a **Profil menübe** költözött, a kereső- és szűrősávok pedig (a Könyvtárban is) 1 kattintással összecsukhatók. A `3. Portrék és Fogalmak` nézetben a zenei fogalmak 2 oszlopos szerkesztőségi nézetben és **Szalag / Lista** indexváltóval olvashatók, a Profil menüben és a Beállításokban pedig be- és kikapcsolható a **Tippek és útmutatók** (`showGuidanceTips`) megjelenítése. A `4. Könyvtár` a 7. polccal (**Adatbázisok és szakportálok**, `#/konyvtar?polc=portals`) és a `v27-v32` nyílt hozzáférésű bővítéssel 309 forrásra nőtt: 48 szakfolyóirat-cikkel, 32 monográfiával és nyílt egyetemi tankönyvfejezettel (köztük 9 feldolgozott, közvetlen fejezetlinkekkel elérhető Open Music Theory fejezettel), 141 Wikipédia-szócikkel, 29 közkincs IMSLP partitúrával, 36 MEK OSZK magyar forrással, 11 archív videóval és 12 ellenőrzött nemzetközi és magyar nyílt hozzáférésű zenetudományi portállal.
- **Feldolgozott Open Music Theory egyetemi tankönyv-mélyítés (`v28`):** Kilenc élőben ellenőrzött **Open Music Theory** egyetemi fejezet (szonátaelmélet: `P-TR-MC-S-EEC-C`, kétrészes vs. folyamatos expozíció, *defaults & deformations*, keretmodulok: bevezetés és valódi kóda vs. kodetta; modális keverés és alterált szubdominánsok: `♭VI`, `iv`, `♭III`, Picardiai terc `I`, nápolyi `N6` és bővített szextakkordok; metrum és ritmusértékek: csoportosítás vs. osztás, a 6 standard nyugati ütemfajta, pontozás és átkötés) elméleti és közérthető tartalma közvetlenül beépült a kapcsolódó tudásgráf-fogalmakba, zeneszerzői portrékba, mestermű-elemzésekbe és a Könyvtár 3 OMT tételének kísérő fejezetlinkjeibe.
- **Forrás-, kézirat- és kiadástörténeti műhely mind a 36 kanonikus műhöz (`v25-v31`):** A Hallgatóterem *Kézirat és források* fülén minden egyes műhöz dedikált forráskritikai műhelykártya (`SourceCriticismCard`) mutatja be az autográf és elsődleges kéziratos/nyomtatott forrásokat (pl. Bach 1974-ben Strasbourgban felfedezett Goldberg-kézipéldánya és az *Andreas Bach Buch*, az 1723-as Esz-dúr és 1733-as D-dúr *Magnificat*-autográfok, Telemann drezdai SLUB Schrank II szólamai, Liszt Morgan Könyvtárban őrzött *collette*-átdolgozása, Wagner *Trisztán*-autográfja, R. Strauss *Zarathustra*-partitúrája, Ravel *Boléro*-kézirata, Prokofjev *Rómeó és Júlia*-forrásai, Rahmanyinov 1892-es Gutheil-kiadása és 1919-es Ampico- és Edison-felvételei, valamint Hans Zimmer Temple Church orgona-felvételei), a kronologikus kiadástörténeti mérföldköveket, a legfontosabb forráskritikai-előadástörténeti kulcskérdést, a közérthető összefoglalót és a 3. Portrék és Fogalmak szakirodalmi pillérére ugró kattintható hivatkozásokat.
- **Teljes szélességű Tudástár, 56 zenei fogalom, 4. Könyvtár 7 polccal (309 forrás, minden műhöz teljes szöveggel olvasható nyílt hozzáférésű szakirodalmi forrás), Magyar vonatkozás (MEK OSZK) és globális kereső (`v27-v31`):** A `3. Portrék és Fogalmak` nézetben a 29 zeneszerző, a 72 karmester/előadó/együttes (8 szerepkör-szűrővel: karmester, zongoraművész, csembalóművész, orgonaművész, tenor, szoprán, hegedűművész, együttes) és az 56 mélyített zenei fogalom kompakt felső választósávot (illetve Szalag/Lista indexet) és teljes szélességű olvasóteret kaptak inline szűrőkkel. Mind a 36 kanonikus műhöz dedikált **Magyar vonatkozás** kártya tartozik (a `WorkDetailModal`-ban és a Hallgatóterem *Kézirat és források* fülén), hitelesített magyar érdekességekkel, zenetörténeti háttérrel, közérthető összefoglalóval és élőben ellenőrzött `mek.oszk.hu` (OSZK MEK) lexikon- és kézikönyv-hivatkozásokkal. A `4. Könyvtár` főmenü 7 polcon fogja össze a 309 könyvtári forrást: a 48 szakfolyóirat-cikket (benne 33 élőben ellenőrzött, teljes szöveggel olvasható nyílt hozzáférésű tanulmánnyal a DOAJ, Music Theory Online, ZGMTH, Studia Musicologica, MTA REAL, Pressto OA, EliScholar, Uniarts Helsinki Taju és Érudit adatbázisokból, valamint DOI / MTA REAL-J / EBSCO / WorldCat hivatkozásokkal), a 32 kanonikus monográfiát és nyílt egyetemi tankönyvfejezetet (benne 3 online olvasható Open Music Theory fejezettel), a 141 hitelesített angol, magyar és holland Wikipédia-szócikket, a 29 közkincs IMSLP partitúrát (szigorú EU szerzői jogi védelemmel a kortárs és 70 éven belül elhunyt szerzőknél, köztük Kodály Zoltánnál és Hans Zimmernél), a 36 hitelesített **MEK OSZK** magyar forrást, a **Videótár és archívum** polc 11 hitelesített zenetudományi és ismeretterjesztő videóforrását, valamint az **Adatbázisok és szakportálok** polc 12 nemzetközi és magyar nyílt hozzáférésű szakportálját. A fejlécben minden nézetből elérhető, ékezetfüggetlen globális kereső 1 kattintással ugrik bármely műre, zeneszerzőre, fogalomra, előadóra vagy könyvtári forrásra a háttérzene megszakítása nélkül.
- **5 pilléres tudásgráf, Zenetörténeti idővonal, 6 élő hatáslánc (köztük Bach modern öröksége) és 80 ellenőrzött szakirodalmi tétel (`v31`):** A `3. Portrék és Fogalmak` tudástere öt egymással összekapcsolt pillérre épül (*Zeneszerzők*, *Zenei fogalmak és formák*, *Karmesterek és előadók*, *Szakirodalom és források*, valamint az *Idővonal és hatásláncok* pillér), és 80 ellenőrzött zenetudományi forrással kapcsolja össze a műveket, úgy, hogy mind a 36 műhöz legalább egy teljes szöveggel olvasható nyílt hozzáférésű szakirodalmi cikk vagy Open Music Theory fejezet tartozik (a `v31` bővítésben Bhogal 2020, Bazayev 2018, Rothgeb 1995, Baila 2024, Lehman 2013 + Lisiecka 2021 és Johnston 2014 nyílt hozzáférésű cikkeivel). Az **Idővonal és hatásláncok** pillér időrendbe rendezi mind a 29 zeneszerzőt (1653 Corellitől 1966 Max Richterig), és 6 forrásolt kurátori hatásláncon keresztül köti össze a műveket, előadókat, fogalmakat és szakirodalmat.
- **Sötét szalon alapértelmezett megjelenés, 16:9-es szerkesztőségi borítóképek, 36/36 történeti képgaléria és múzeumi portrégaléria (`v25-v31`):** A Szalon alapértelmezetten az elegáns *Sötét szalon* (`dark-salon`) témával indul (és bármikor váltható *Meleg pergamen* világos módra). Mind a 36 műkártya egyedi, helyben tárolt 16:9-es Wikimedia Commons borítóképpel (`public/covers/`), a Hallgatóterem mind a 36/36 műve egyedi történeti galériaképpel (`public/media/`), mind a 29/29 zeneszerző (a `v31`-ben Wagner, Richard Strauss, Rahmanyinov, Prokofjev és Hans Zimmer portréival) és 50/72 előadó (a `v31`-ben Gergiev, Maazel, Barenboim, Rahmanyinov és Ashkenazy portréival) pedig múzeumi keretes portréval (`public/portraits/`, 79 portré-hozzárendelés, teljes attribúcióval; a fotó nélküli 22 előadó jogtiszta tipográfiai monogram-medállal) jelenik meg.
- **Letisztult felhasználói út, kompakt mobil/asztali fejléc, egysoros vízszintes választósávok és optimalizált Hallgatóterem (Wave 4-20, `v20`):** A kezdőlapon elrejthető és 1 kattintással visszaállítható 3 lépéses útmutató (*Így használd a Szalont*, helyben tárolva a `zenei-szalon:v1:guide-dismissed` kulcs alatt), egysoros vízszintesen görgethető portrés zeneszerző gyorsválasztó (és azonos egysoros választósávok a `3. Portrék és Fogalmak` és a `4. Könyvtár` polcszűrőin is) és alapértelmezetten összecsukott részletes szűrőpanel fogad, így mind mobilon, mind asztali kijelzőn azonnal a hajtás fölött megjelennek a múzeumi műborítók és tartalomkártyák. Az egyenletes, 3 oszlopos múzeumi galéria műkártyáin csak a kattintható 16:9-es borítókép (amely közvetlenül a Hallgatóterembe visz), a szerző, a cím és a *Hallgatás* / *Részletek* gombok látszanak; a *Részletek* gombra kattintva egy középre igazított, akadálymentes szerkesztőségi `WorkDetailModal` ablak nyílik meg a mű tényadataival, teljes szinopszisával, közérthető kalauzával, magyar vonatkozásával és a meghallgatottság-kapcsolóval. A Hallgatóterem asztali nézetben rögzített (`sticky`) bal oldali koncertvideót mutat az élő, szinkronizált elemzés mellett, a ritkább lejátszási opciókat és egyéni link cserét pedig összecsukható fiókba rejti (fallback vagy egyéni link esetén automatikusan kinyitva). Alatta 3 tiszta fülbe rendezi a mélyebb nézeteket (*Formai térkép* | *Másik előadó (A/B)* | *Kézirat és források*): egyszakaszos műveknél automatikusan a legértékesebb fül nyílik meg (pl. Puccini *Tosca*, Vaughan Williams *The Lark Ascending*, Mozart *Ave verum corpus*, Kodály *Galántai táncok*, Händel *Messiás*, Gruber *Csendes éj* vagy Leontovych *Carol of the Bells* esetén az A/B összehasonlító, Dubrovay esetén a források és Magyar vonatkozás), a 8-nál több szakaszos hosszú ciklusok (pl. *Goldberg-variációk*, *Recomposed*) pedig kompakt, görgethető többoszlopos formai rácsot kapnak. Mobilon (`<= 720px`) az `5. Hanglabor` haladássávja (`LabHud`) alapértelmezetten becsukott állapotban indul. A felső menü öt számozott nézetet kínál (`1. Művek`, `2. Hallgatóterem`, `3. Portrék és Fogalmak`, `4. Könyvtár`, `5. Hanglabor`), egységes, barátságos tegező stílusban.
- **Teljes Hash-alapú mélyhivatkozások (`#/...`), böngésző előzmények, dinamikus oldalcímek és 1 kattintásos *Link másolása* (Wave 19-21, `v21`):** Minden nézet és tartalom saját, olvasható magyar hash-útvonallal osztható meg GitHub Pages 404 hibák és relatív borítókép-törés nélkül (`#/muvek`, `#/mu/<workId>?felvetel=<recId>&t=<mp>&ful=<tab>` vagy `szakasz=<sectionId>`, `#/zeneszerzo/<id>`, `#/eloado/<id>`, `#/fogalom/<id>`, `#/szakirodalom/<id>`, `#/hataslanc/<threadId>`, `#/konyvtar?polc=<shelf>&tetel=<id>&kereses=<szoveg>`, `#/hanglabor`). A böngésző Vissza/Előre gombjai a háttérben futó lejátszó megszakítása nélkül működnek, a lapfül címe (`document.title`) minden nézetváltásnál dinamikusan frissül, a `2. Hallgatóterem` (időbélyeggel együtt), a `3. Portrék és Fogalmak` mind az öt pillére (így az *Idővonal és hatásláncok* is) és a `4. Könyvtár` (a kiemelt `tetel` paraméterrel együtt) pedig 1 kattintásos *Link másolása* gombot kínál.
- **Kétrétegű nyelvezet:** A szerzői portrék, műelemzések, formatérképek és szakirodalmi összefoglalók párhuzamosan érhetők el *közérthető* és *zenetudományi* olvasatban.
- **Eszközszintű meghallgatottság-követés és opcionális felhős Profil menü (`v32`, Wave 8B-32):** Alapértelmezés szerint minden adat vendég módban, helyben (`localStorage`) marad, közös családi eszközön külön hallgatói profilokkal is. A jobb felső sarokban nyíló letisztult **Profil menüben** (`Profil`) egyetlen helyen találod az opcionális Google-bejelentkezést, a *Megjelenítés és olvasás* szakaszt (*Meleg pergamen* / *Sötét szalon* téma, *Közérthető magyarázat* BE/KI és *Tippek és útmutatók* BE/KI kapcsoló), a *Használati útmutató (A4 súgó)* linket, a *Beállítások* panelt és az aktuális verziójelzést (`Zenei Szalon · v32`). Google-belépéssel a meghallgatott műveid, lejátszási pozícióid, megjelenítési beállításaid és a Hanglabor-jelvényeid veszteségmentesen összefésülve szinkronizálódnak a privát Firebase Cloud Firestore (`/users/{uid}`, `zenei-szalon-csalad` projekt) tárhelyeddel.

### Tudatos határvonalak (Out-of-Scope)

- Nincs nyilvános közösségi adatbázis, toplista, e-mail hírlevél vagy mesterségesintelligencia-alapú ajánlórendszer.
- A Firestore-ba kizárólag a saját, `request.auth.uid == uid` szabályú privát `/users/{uid}` dokumentumod kerül (`firestore.rules` védelemmel), e-mail cím (`email` mező) tárolása nélkül.
- A felvételek nem saját szerverről streamelt hangfájlok, hanem beágyazott YouTube-videók.

## 2. Repertoár (36 mestermű, 82 élőben ellenőrzött felvétel)

Az alkalmazás 36 teljes mesterművel és 82 hitelesített YouTube-felvétellel rendelkezik (a `src/data/salonCatalog.ts` és a `src/data/works/*.ts` fájlokban):

1. **Johann Sebastian Bach: c-moll passacaglia és fúga, BWV 582** (`src/data/works/bach-bwv582.ts`)
   - Reitze Smits (Netherlands Bach Society, Bätz-orgona, Domkerk, Utrecht, 2016)
   - David Goode (Historikus orgona, on Period Instruments, 2020)
2. **Ludwig van Beethoven: VII. (A-dúr) szimfónia, op. 92** (`src/data/works/beethoven-sym7.ts`)
   - Carlos Kleiber és a Bécsi Filharmonikusok (Wiener Philharmoniker, 1976)
   - Bernard Haitink és a Royal Concertgebouw Orchestra (Amszterdam, 2012)
   - Andrés Orozco-Estrada és a hr-Sinfonieorchester (Alte Oper Frankfurt, 2016)
3. **Liszt Ferenc: h-moll zongoraszonáta, S. 178** (`src/data/works/liszt-sonata-bminor.ts`)
   - Vladimir Horowitz (1932, HMV / Abbey Road Studios, London)
   - Emil Gilels (1964, Town Hall, New York, szinkronizált partitúrával)
   - Claudio Arrau (1970, Philips felvétel, Liszt autográf kéziratos kottával)
4. **Johannes Brahms: IV. (e-moll) szimfónia, op. 98** (`src/data/works/brahms-sym4.ts`)
   - Andrés Orozco-Estrada és a hr-Sinfonieorchester (Alte Oper Frankfurt, 2015)
   - Sir Simon Rattle és a Berliner Philharmoniker (2008, szinkronizált partitúrával)
5. **Gustav Mahler: V. (cisz-moll) szimfónia, benne a IV. Adagietto tétellel** (`src/data/works/mahler-sym5.ts`)
   - Andrés Orozco-Estrada és a hr-Sinfonieorchester (Alte Oper Frankfurt, 2017)
   - Sir Simon Rattle és a Berliner Philharmoniker (2002, szinkronizált partitúrával)
6. **Bartók Béla: Zene húros hangszerekre, ütőhangszerekre és celestára, Sz. 106 / BB 114** (`src/data/works/bartok-sz106.ts`)
   - Fritz Reiner és a Chicago Symphony Orchestra (partitúrával, 1958)
   - Vasily Petrenko és az Oslo Philharmonic (Oslo Concert Hall, 2021)
7. **Giacomo Puccini: Tosca: „E lucevan le stelle” (III. felvonás, Cavaradossi áriája)** (`src/data/works/puccini-tosca.ts`)
   - Luciano Pavarotti, Leone Magiera és a New York Philharmonic (Central Park, 1993)
   - Plácido Domingo, Bruno Bartoletti és a New Philharmonia Orchestra (Róma, Angyalvár, 1976)
8. **Dubrovay László: Hommage à Fellini; Parafrázis** (`src/data/works/dubrovay-fellini.ts`)
   - Balázs János (Magyar Művészeti Akadémia hangverseny, 2021)
9. **Antonio Vivaldi: A négy évszak (Le quattro stagioni), op. 8** (`src/data/works/vivaldi-four-seasons.ts`)
   - Janine Jansen és az Utrecht Festival Strings (élő koncert, 2010)
   - Voices of Music (korabeli barokk hangszerek, 4K, 2020)
10. **Joseph Haydn: 94. (G-dúr) „Üstdob-szimfónia”, Hob. I:94** (`src/data/works/haydn-sym94.ts`)
    - Fischer Ádám és a Danish Chamber Orchestra (2019)
    - Andris Nelsons és a Lucerne Festival Orchestra (Luzern, 2017)
11. **Johann Sebastian Bach: Karácsonyi oratórium, BWV 248 (I. kantáta: „Jauchzet, frohlocket!”)** (`src/data/works/bach-bwv248.ts`)
    - Shunske Sato és a Netherlands Bach Society (All of Bach, 2020)
    - Sir John Eliot Gardiner, Monteverdi Choir és English Baroque Soloists (Herderkirche, Weimar, 1999)
12. **Arcangelo Corelli: g-moll „Karácsonyi concerto”, op. 6 Nr. 8** (`src/data/works/corelli-op6-8.ts`)
    - hr-Sinfonieorchester (kamarazenekari összeállítás, Frankfurt, 2020)
    - Voices of Music (korabeli barokk hangszerek, 8K, 2021)
13. **Igor Stravinsky: Tavaszi áldozat (Le Sacre du printemps)** (`src/data/works/stravinsky-sacre.ts`)
    - Leonard Bernstein és a New York Philharmonic (1958, szinkronizált partitúrával)
    - Igor Stravinsky és a Columbia Symphony Orchestra (1960, szerzői felvétel)
14. **Modeszt Muszorgszkij - Maurice Ravel: Egy kiállítás képei** (`src/data/works/mussorgsky-pictures.ts`)
    - Solti György és a Chicago Symphony Orchestra (Tokió, 1990)
    - Vladimir Fedoseyev és az RTV Moscow SO (1991, Boosey & Hawkes partitúrával)
    - Semyon Bychkov és az Oslo Philharmonic (Oslo, 2022)
    - Alain Altinoglu és a hr-Sinfonieorchester (Alte Oper Frankfurt, 2022)
15. **Johann Sebastian Bach: Goldberg-variációk, BWV 988** (`src/data/works/bach-bwv988.ts`)
    - Kimiko Ishizaka (OpenGoldberg, Bösendorfer 290 Imperial, Berlin, 2012, CC0)
    - Schiff András (élő hangversenyfelvétel, Bázel, 2016)
    - Jean Rondeau (kétmanuálos csembaló, Netherlands Bach Society, Brugge, 2017)
    - Glenn Gould (1955-ös legendás felvétel, 38:37)
16. **Ralph Vaughan Williams: A felröppenő pacsirta (The Lark Ascending)** (`src/data/works/vaughan-williams-lark.ts`)
    - Tasmin Little és Sir Andrew Davis (BBC Philharmonic, Chandos, 2013)
    - Iona Brown és Sir Neville Marriner (Academy of St Martin in the Fields, szinkronizált kottával, 1972)
    - Hilary Hahn (George Enescu Fesztivál, élő koncert)
17. **Wolfgang Amadeus Mozart: Ave verum corpus, K. 618** (`src/data/works/mozart-ave-verum.ts`)
    - Sir Stephen Cleobury (Choir of King's College, Cambridge, 2019)
    - Kirill Petrenko (Orfeó Català és Berliner Philharmoniker, Sagrada Família, 2023)
    - Seraphic Fire kamarakórus (Coral Gables, 2021)
18. **Max Richter - Antonio Vivaldi: Recomposed: Vivaldi - A négy évszak** (`src/data/works/richter-recomposed.ts`)
    - Daniel Hope és André de Ridder (Konzerthaus Kammerorchester Berlin, Deutsche Grammophon, 2012)
    - The Unsung Collective, Michael Jorgensen és Dr. Tyrone Clinton (Harlem, New York, 2022)
    - Szinkronizált partitúravideó (The Unsung Collective hangfelvételével)
19. **Mykola Leontovych: Carol of the Bells (Scsedrik / Shchedryk)** (`src/data/works/leontovych-carol.ts`)
    - Ukrán kórus (eredeti nyelvű a cappella Scsedrik, 2016)
    - John Williams (Home Alone szimfonikus kórusváltozat, 1990)
    - Pentatonix (modern ötszólamú a cappella feldolgozás, 2012)
20. **Kodály Zoltán: Galántai táncok** (`src/data/works/kodaly-galanta.ts`)
    - Fischer Iván és a Budapesti Fesztiválzenekar (1998, szinkronizált partitúrával)
    - Constantinos Carydis és a hr-Sinfonieorchester (Alte Oper Frankfurt, 2024 élő)
21. **Kodály Zoltán: Háry János-szvit, op. 15** (`src/data/works/kodaly-hary-janos.ts`)
    - Juraj Valčuha és a hr-Sinfonieorchester (Alte Oper Frankfurt, 2018 élő)
    - Szinkronizált zenekari partitúravideó (MS Scores, 2020)
22. **Pjotr Iljics Csajkovszkij: A diótörő-szvit, op. 71a** (`src/data/works/tchaikovsky-nutcracker.ts`)
    - Michał Nesterowicz és a hr-Sinfonieorchester (Frankfurt, 2019 élő)
    - Szinkronizált zenekari partitúravideó (AltoClef, 2022)
23. **Georg Friedrich Händel: Messiás, HWV 56 - Halleluja kórus** (`src/data/works/handel-messiah.ts`)
    - Royal Choral Society, Royal Philharmonic Orchestra és Richard Cooke (Royal Albert Hall, London, 2015)
    - VOCES8, Apollo5, VOCES8 Foundation Choir és Barokk Zenekar, Barnaby Smith (London, 2021)
24. **Franz Xaver Gruber: Csendes éj (Stille Nacht)** (`src/data/works/gruber-silent-night.ts`)
    - Bécsi Fiúkórus (Wiener Sängerknaben, eredeti német szöveggel, 2015)
    - The King's Singers (John Rutter a cappella átirat, King's College Chapel, Cambridge, 2018)
25. **Georg Friedrich Händel: Messiás, HWV 56 - I. (Karácsonyi) rész** (`src/data/works/handel-messiah-part1.ts`)
    - American Bach Soloists és Jeffrey Thomas (Grace Cathedral, San Francisco, 2014)
    - Academy of Ancient Music, The Queen's College Choir és Owen Rees (Oxford, 2021)
26. **Georg Philipp Telemann: D-dúr trombitaverseny, TWV 51:D7** (`src/data/works/telemann-trumpet-d.ts`)
    - Huug Steketee és Brabants Kamerorkest (szinkronizált kottával, 2010)
    - Barokk kamaraegyüttes (clarino-trombita felvétel, 2020)
27. **Georg Philipp Telemann: A pásztorok a betlehemi jászolnál (Die Hirten an der Krippe zu Bethlehem), TWV 1:797** (`src/data/works/telemann-hirten.ts`)
    - Ludger Rémy, Telemann-Kammerorchester és Kammerchor Michaelstein (cpo, 1998)
28. **Johann Sebastian Bach: Magnificat D-dúr, BWV 243** (`src/data/works/bach-bwv243.ts`)
    - Jos van Veldhoven és a Netherlands Bach Society (All of Bach, 4K, 2016)
    - Emmanuelle Haïm, Baráth Emőke és a hr-Sinfonieorchester (Alte Oper Frankfurt, 2022)
29. **Johann Sebastian Bach: Wachet auf, ruft uns die Stimme, BWV 140** (`src/data/works/bach-bwv140.ts`)
    - Jos van Veldhoven és a Netherlands Bach Society (All of Bach, 4K, 2016)
    - Tamara Adamov Petijević, Makris Symphony Orchestra és Choir „Orfelin” (2019)
30. **Adolphe Adam: O Holy Night (Cantique de Noël)** (`src/data/works/adam-o-holy-night.ts`)
    - Luciano Pavarotti és Plácido Domingo (Bécs, 1999)
    - Choir of King's College, Cambridge és Harry Gant (2024)
    - VOCES8 U.S. Scholars (a cappella, 2023)
31. **Maurice Ravel: Boléro, M. 81** (`src/data/works/ravel-bolero.ts`)
    - Alain Altinoglu és a hr-Sinfonieorchester (Alte Oper Frankfurt, 2021)
    - Jean-Christophe Spinosi és a hr-Sinfonieorchester (Alte Oper Frankfurt, 2011)
32. **Szergej Prokofjev: Rómeó és Júlia, op. 64 (Lovagok tánca)** (`src/data/works/prokofiev-romeo-juliet.ts`)
    - Valery Gergiev és a London Symphony Orchestra (London, 2010)
    - Lorin Maazel és a The Cleveland Orchestra (1973, kiadói korlátozású külső YouTube + kézi szinkron)
33. **Richard Wagner: Trisztán és Izolda, WWV 90 (Előjáték és Szerelmi halál)** (`src/data/works/wagner-tristan.ts`)
    - Daniel Barenboim, Waltraud Meier és a Bayreuthi Fesztiválzenekar (1995)
    - Andrés Orozco-Estrada és a hr-Sinfonieorchester (Alte Oper Frankfurt, 2017)
34. **Richard Strauss: Imígyen szóla Zarathustra (Also sprach Zarathustra), op. 30** (`src/data/works/strauss-zarathustra.ts`)
    - Andrés Orozco-Estrada és a hr-Sinfonieorchester (Alte Oper Frankfurt, 2016, 9 fejezet)
    - Semyon Bychkov és a WDR Sinfonieorchester Köln (Köln, 2019, 9 fejezet)
35. **Hans Zimmer: Interstellar: Zenekari és orgonaszvit (Interstellar Suite)** (`src/data/works/zimmer-interstellar.ts`)
    - Imperial Orchestra (Cinema Medley Live szimfonikus és orgonás koncertelőadás, 2022)
    - Richard McVeigh (Salisbury Cathedral Father Willis nagyorgona, 2021, külső YouTube + kézi szinkron)
36. **Szergej Rahmanyinov: cisz-moll prelűd, op. 3 Nr. 2 („Moszkvai harangok”)** (`src/data/works/rachmaninoff-op3-2.ts`)
    - Emil Gilels (szólózongora, 1969, beágyazva azonnal lejátszható)
    - Szergej Rahmanyinov (1919-es Ampico / Bösendorfer Imperial rekonstrukció, Telarc, külső YouTube + kézi szinkron)
    - Vladimir Ashkenazy (szólózongora, Decca, 1975, külső YouTube + kézi szinkron)

## 3. Technológiai stack, lokális futtatás és minőségi kapuk

### Technológiai stack

- **Keretrendszer és nyelv:** React 19, TypeScript 5.7 (`tsc -b`)
- **Build rendszer:** Vite 6 (`base: './'` beállítással a `vite.config.ts`-ben)
- **Ikonkészlet:** `lucide-react`
- **Opcionális felhős szinkron:** Firebase Web SDK v13 (Google Auth + Cloud Firestore `/users/{uid}`, szigorú `firestore.rules` védelemmel)
- **Tesztelés:** Vitest 3 (`jsdom` környezet, `@testing-library/react`, `@testing-library/user-event`, `@testing-library/jest-dom`)

### Napi parancsok

```bash
# Függőségek telepítése
npm install

# Fejlesztői szerver indítása (alapértelmezett: http://localhost:5173)
npm run dev

# TypeScript típusellenőrzés
npm run typecheck

# Egység- és integrációs tesztek futtatása
npm test

# Produkciós build készítése (dist/ mappa)
npm run build

# Produkciós build helyi előnézete
npm run preview
```

## 4. A beépített Kurátor időbélyeg-kalibráló használata

Ha egy felvétel szakaszhatárait pontosítani szeretnéd, a Hallgatóterembe épített kalibráló eszközzel hallgatás közben, másodpercre pontosan rögzítheted az időbélyegeket:

1. Nyisd meg a **Beállítások** panelt, és kapcsold be a **Kurátor és időbélyeg-kalibráló mód** kapcsolót (**Kurátor mód bekapcsolva**).
2. Lépj be a kívánt mű és felvétel **Hallgatótermébe**, és indítsd el a lejátszást.
3. A lejátszó alatt megjelenő **Kurátori műhely / Időbélyeg-kalibráló** panelen hallgatás közben kattints a megfelelő szakasz mellett a **Kezdet rögzítése itt (...)** gombra. A rendszer rögzíti az aktuális lejátszási pozíciót, automatikusan hozzáigazítja az előző szakasz végét, és elmenti a helyi böngészőbe.
4. A kalibrálás végeztével kattints az **Időbélyeg-konfiguráció másolása (TS/JSON)** gombra (vagy másold ki a panel alján látható `sectionTimings` blokkot).
5. Illeszd be a kimásolt tömböt a megfelelő műfájl (`src/data/works/*.ts`) adott felvételének `sectionTimings` mezőjébe, és szükség esetén frissítsd a `timingSource` értékét (`'curator-calibrated'` vagy `'youtube-chapters'`).

## 5. Új zenemű hozzáadása a gyűjteményhez

A repertoár modulárisan bővíthető:

1. Hozz létre egy új fájlt `src/data/works/<uj-mu>.ts` néven (a meglévő `MusicalWork` típusnak megfelelően, `formalSections`, `recordings` és `sectionTimings` adatokkal).
2. Importáld és add hozzá az új művet a `SALON_WORKS` tömbhöz a `src/data/salonCatalog.ts` fájlban. Ha új zeneszerzőt vagy előadót veszel fel, vedd fel őket a `COMPOSERS` illetve `PERFORMERS` listába is.
3. Opcionálisan bővítsd a fogalmi csomópontokat vagy a szakirodalmi hivatkozásokat a `src/data/salonKnowledgeGraph.ts` fájlban, és hivatkozd meg az azonosítóikat a mű `knowledgeNodeIds` és `citationIds` tömbjeiben.
4. Futtasd le a `npm run typecheck` és a `npm test` parancsokat: a tesztkészlet ellenőrzi a katalógus, az időbélyegek és a tudásgráf-hivatkozások integritását.

## 6. Publikálás GitHub Pages-re

A projekt tartalmazza a kész `.github/workflows/deploy-pages.yml` munkafolyamatot, valamint a `vite.config.ts` fájlban beállított `base: './'` relatív útvonalkezelést.

1. A GitHub repository beállításaiban nyisd meg a **Settings -> Pages -> Build and deployment** menüpontot, és állítsd a **Source** értékét **GitHub Actions** opcióra.
2. A `main` ágra történő `git push` után a workflow automatikusan lefuttatja a `npm ci`, `npm run typecheck`, `npm test` és `npm run build` lépéseket, majd feltölti és publikálja a `./dist` tartalmát GitHub Pages-re.
3. A workflow kézzel is elindítható a GitHub **Actions** fülön a `workflow_dispatch` segítségével.

## 7. Adattárolás és adatvédelem (`P1`)

- **Helyi tárolás (`localStorage`) és opcionális Google-felhő (`zenei-szalon-csalad`):** Vendég módban a hallgatói profilok, meghallgatottként jelölt művek, utolsó lejátszási pozíciók, könyvjelzők, jegyzetek és egyéni kurátori időbélyegek kizárólag a böngészőben tárolódnak a `zenei-szalon:v1:state` kulcs alatt (amelyet a JSON export/import mentés is kezel), az `5. Hanglabor` felfedezési haladása és feloldott jelvényei a `zenei-szalon:v1:lab-progress` kulcs alatt, a kezdőlapi 3 lépéses útmutató elrejtett állapota pedig a `zenei-szalon:v1:guide-dismissed` kulcs alatt. Ha a jobb felső **Profil menüben** bejelentkezel Google-fiókkal, a rendszer veszteségmentesen összefésüli és a saját privát Firestore dokumentumodba (`/users/{uid}`, `firestore.rules` által kényszerített 10 kulcsos séma, e-mail PII nélkül) menti a meghallgatott műveket, lejátszási pozíciókat, témát, közérthető réteg állapotát és Hanglabor-haladást.
- **JSON export és import:** A Beállítások panelen a teljes helyi állapot egyetlen JSON fájlba exportálható biztonsági mentésként, majd egy másik böngészőben vagy eszközön visszaimportálható.
- **YouTube-beágyazás (YouTube Premium támogatás) és fallback mód:** A videók a normál `https://www.youtube.com` tartományról töltődnek be (75 közvetlenül beágyazható és 7 jogtulajdonosi beágyazási korlátozású archív/kottás/kiadói felvétel: Arrau Liszt, Rattle Brahms, Rattle Mahler, Maazel Prokofjev, McVeigh Interstellar, Rahmanyinov 1919, Ashkenazy Rahmanyinov), így a böngésződben aktív YouTube Premium-előfizetéses Google/Gmail munkamenettel (engedélyezett sütik mellett) reklámmentesen szól a zene. A 7 előre jelölt (`embedRestricted: true`) felvétel hiba-villanás nélkül azonnal az R3 tartalék panelen (`EmbedFallbackPanel`) nyílik meg időbélyeges közvetlen YouTube-hivatkozással és kézi szinkron-időzítővel (`ManualSyncTimer`), valamint bármely váratlan lejátszási hiba (például YouTube Error 101 vagy 150) esetén is automatikusan ugyanez a tartalék mód lép életbe egyéni videóhivatkozás megadási lehetőséggel.
