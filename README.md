# Zenei Szalon

Zenetudományi műhely, összehasonlító interpretációtár és fogalmi tudásgráf komolyzenei mesterművek elmélyült, mégis közérthető hallgatásához.

## 1. Mi a Zenei Szalon?

A Zenei Szalon egy magyar nyelvű, statikus webalkalmazás, amely klasszikus zenei és zenetudományi kísérőtársként szolgál családi és egyéni zenehallgatáshoz. A tervezés alapelve, hogy a rövid részletek helyett teljes tételeket és teljes műveket állítson középpontba, miközben a laikus érdeklődő és a szakmai fül számára egyaránt azonnal követhető támpontokat ad.

### Fő alapelvek és képességek

- **81 mű, 57/57 portrés zeneszerző, 166 előadó, 179/179 felvétel és dosszié, 17/17 befejezett hatáslánc és 17 SVG ábra (`v44`):** A Zenei Szalon 7 új éjszakai, természeti és hangszín-költészeti mesterművel (Franz Schubert *A rémkirály (Erlkönig), op. 1, D. 328* és *Téli utazás (Winterreise), op. 89, D. 911*, Frédéric Chopin *Három noktürn, op. 9*, Antonín Dvořák *IX. („Az Újvilágból”) szimfónia, op. 95*, Erik Satie *Három Gymnopédie*, Claude Debussy *Suite bergamasque (Clair de lune)* és *A tenger (La mer)*), 14 új, élőben harmadik feles `YT.Player`-rel igazolt A/B felvétellel (**179 felvétel: 172 belső lejátszású + 7 opcionális C archívum**, **179/179 előadás-dossziéval**), 4 új zeneszerzővel (Schubert, Chopin, Satie, Debussy; **57/57 portrés zeneszerző**), 12 új előadóval (**166 előadó**: 76 portré + 90 monogram = **133 összesített portré**), a 12 állomásos **#17 Éjszaka, természet és hangszín-költészet: a temzei bárkától az impresszionista tengerig és a 21. századi csendig (1717 - 2026)** hatáslánccal (Händeltől és Mozarttól Schubert, Chopin, Dvořák, Satie, Debussy, Vaughan Williams és Bartók „Éjszaka zenéjén” át John Cage, Olivier Messiaen, Brian Eno, R. Murray Schafer, Max Richter, Joe Hisaishi és C418 világáig; **17/17 befejezett hatáslánc**, a korábbi „Hamarosan” előnézeti sáv nélkül), 6 új, élőben ellenőrzött kapcsolódó videóval (**30 videó**), 4 új tudásgráf-fogalommal (**78 fogalom**, **99 él**, **17 témakövető inline SVG ábra** 44 fogalomra, köztük a *Hangszín, harmónia és éjszakai spektrum* ábrával), 16 új nyílt hozzáférésű szakirodalmi cikkel és monográfiával (**157 szakirodalmi hivatkozás**: 124 folyóiratcikk/tanulmány + 33 monográfia/OMT), 81/81 mű történeti képgalériával és **635 egyedi könyvtári forrással** (124 folyóirat/tanulmány, 33 monográfia/OMT, 287 Wikipédia, 68 EU-közkincs IMSLP partitúra [minden kortárs és 70 éven belül elhunyt szerzőnél szigorúan 0], 81 MEK OSZK, 30 videó, 12 szakportál) bővült.
- **Történeti mérföldkő (`v43`, Wave 43):** 4 új programzenei és filmzenei mestermű (Berlioz *Fantasztikus szimfónia, op. 14*, Smetana *Moldva*, Holst *A bolygók, op. 32* és John Williams *Star Wars-szvit*), 4 új zeneszerző és a 10 állomásos **#16 Szimfonikus mesemondás: programzenétől a filmzenéig és az interaktív világokig** hatáslánc.
- **Történeti mérföldkő (`v42`, Wave 42):** 4 új versenymű- és szólóvirtuóz-mestermű (Mozart *20. zongoraverseny, K. 466*, Paganini *24. caprice*, Dvořák *h-moll csellóverseny*, Rahmanyinov *2. zongoraverseny*), 2 új zeneszerző (Paganini, Dvořák) és a 10 állomásos **#15 A versenymű, a szólista születése és az individuum útja** hatáslánc.
- **Történeti mérföldkő (`v41`, Wave 41):** 6 új kanonikus mestermű (Purcell *Dido siráma*, Rossini *A sevillai borbély: Nyitány*, Verdi *Nabucco: Va, pensiero*, Bizet *Carmen: Habanera*, Beethoven *IX. szimfónia*, Sosztakovics *V. szimfónia*), 4 új zeneszerző (Purcell, Rossini, Bizet, Sosztakovics), a **#13 Az opera 300 éve** és **#14 A Sors, a szabadság és a történelem szimfóniái** hatásláncok, valamint a „Készülőben lévő hatásláncok (Hamarosan)” előnézeti sáv bevezetése.

- **137/137 Előadás-dosszié és Hatáslánc helyi tétel-lejátszó + Előadás mód (`v40`, Wave 40):** A Szalon mind a 137 felvételéhez (`RECORDING_DOSSIERS`: 137/137 lefedettség) dedikált, szűrt és ellenőrzött **Előadás-dosszié** kapcsolódik (történeti háttér, előadói/karmesteri kontextus és fogadtatás, megkülönböztetve a stúdió-/archív mérföldköveket és az élő YouTube-koncertközvetítéseket), amely közvetlenül lenyitható a `2. Hallgatóteremben` és a hatásláncokban. A `3. Portrék és Fogalmak -> Idővonal és hatásláncok` nézetben minden mű-állomás beépített **tétel- és A/B-lejátszót (`LineageStepPlayer`)** kapott helyi YouTube-lejátszással és időbélyeges ugrással, a lánc fejlécéből pedig 1 kattintással indítható a teljes képernyős, billentyűzettel és nyilakkal lapozható, `React.lazy` kódbontású **Előadás mód (`LineagePresentationOverlay`)**, amely megosztható `#/hataslanc/<id>?eloadas=1&dia=<n>` mélyhivatkozással működik.
- **Kanonikus mestermű-bővítés: 50 -> 60 mű, Verdi belépése (43 zeneszerző) és 137 ellenőrzött felvétel (`v39`, Wave 39):** A Zenei Szalon 10 új, alapvető klasszikus zenei mesterművel (Verdi *Aida: Ritorna vincitor!*, Brahms *1. és 5. magyar tánc*, Beethoven *V. szimfónia* és *Egmont-nyitány* az 1956-os magyar történelmi kapcsolattal, Mozart *Kis éji zene*, *A varázsfuvola: Nyitány* és *Az Éj királynőjének áriája*, Händel *Vízizene*, Richard Strauss *Till Eulenspiegel* és Corelli *op. 6 Nr. 4 concerto grosso*), 22 élőben ellenőrzött felvétellel (**137 teljes felvétel: 130 belső lejátszású + 7 opcionális archív C-felvétel**, 100%-os élő harmadik feles `YT.Player` lejátszás-ellenőrzéssel minden A/B felvételre), új zeneszerzőként Giuseppe Verdivel (**43/43 portrés zeneszerző**), 17 új előadóval (**127 előadó**, köztük Sümegi Eszter, Sonya Yoncheva, Doráti Antal, Kurt Masur, Sir Colin Davis, Miklósa Erika, Diana Damrau, Benjamin Zander és az Akademie für Alte Musik Berlin portréival, **63 előadó- és összesen 106 portréval**, 64 monogram-medállal), 9 új nyílt hozzáférésű szakirodalmi cikkel (**107 szakirodalmi tétel**, 60/60 mű OA-lefedettséggel), **468 könyvtári forrással** (75 cikk, 32 monográfia/OMT, 226 Wikipédia, 49 IMSLP, 60 MEK OSZK, 14 videó, 12 portál) és 10 új tudásgráf-éllel (67 él) bővült.
- **100%-os belső A/B lejátszhatóság, megtisztított műszövegezés és egységes `Csak YouTube-on` jelvény (`v38`, Wave 38):** Minden több előadásos mű (58/58) immár legalább 2 élő YouTube iframe-ben hitelesített, alkalmazáson belül lejátszható felvétellel rendelkezik (**137 teljes felvétel: 130 belső lejátszású + mindössze 7 opcionális 3. archív/bónusz C-felvétel**). Tizenkét korábban kiadói korlátozású B-felvételt élőben tesztelt, magas színvonalú előadásokra cseréltünk (köztük: Ensemble Enharmonia *Cantigas*, Nathalie Stutzmann · LSO *Brahms IV.*, Andris Nelsons · Lucerne Festival Orchestra *Mahler V.*, Graindelavoix *Machaut*, Sir Simon Rattle · BRSO *Tavaszi áldozat*, The Tallis Scholars *Josquin*, Boris Berezovsky *Liszt Totentanz*, Nikolai Lugansky *Rahmanyinov*, Anna Lapwood · Royal Albert Hall *Interstellar*, Franz Welser-Möst · Cleveland Orchestra *Prokofjev*, Arany Zoltán *In taberna*, Bartholomew Faire *Ad mortem festinamus*). A normál felvételekből teljesen kikerült a felesleges technikai lejátszási szöveg, a megmaradó 7 opcionális C-felvételnél pedig tiszta **`Csak YouTube-on`** jelvény és rövid figyelmeztetés jelenik meg a gyors A/B gombnál és a kártyán.
- **Vizuális gazdagítás 2.0, közvetlen linkes ★ kedvenc alapértelmezett előadás és élő Sacre-karbantartás (`v37`, Wave 37):** A főoldali 4 *Esti Zenei Ösvény* kártya 3 festményből álló mini-triptichont, mind a 14 videókártya (hatáslánc, Hallgatóterem, portrék, Könyvtár Videótár) kattintható 16:9-es YouTube előnézeti képet, az alsó Mini-lejátszó lekerekített műborítót, az `5. Hanglabor` mind a 8 modulja pedig múzeumi fejlécképet és zeneszerzői portrémedált kapott. A zeneelméleti vektorgrafikus ábrák száma 8-ról **14 egyedi SVG ábrára** (35 lefedett fogalomra) bővült. Közvetlen `#/mu/<workId>` linkeknél (`?felvetel=` nélkül) automatikusan a felhasználó elmentett ★ kedvenc alapértelmezett előadása indul.
- **12. Hatáslánc: Húros hangszer mint ütőgép (Sztravinszkij és Bartók -> Progresszív rock és Metál) (`v36`, Wave 36):** Az *Idővonal és hatásláncok* pillér 12. kurátori lánca (`#/hataslanc/lineage-rhythm-percussive-strings`) 6 állomáson, 8 soros összehasonlító táblázattal (King Crimson, Black Sabbath, Yes/ELP, Metallica, Dream Theater, Tool, Meshuggah, Gojira), 3 forráskritikai jegyzettel (különválasztva a közvetlen történeti hidakat és a szerkezeti-akusztikai konvergenciát), 2 élőben hitelesített nyílt hozzáférésű *Music Theory Online* szakcikkel (McCandless 2013, Lucas 2018) és 3 élőben beágyazás-tesztelt YouTube-videóval (Black Sabbath 1970, King Crimson 1973, Metallica *Master of Puppets* ritmuselemzés) mutatja be a 20. századi modernista ritmika továbbélését. A hatáslánc közvetlenül elérhető Sztravinszkij portréjáról is, a 3 új videó pedig a hatásláncon, a kapcsolódó műveknél (*Tavaszi áldozat*, *Sz. 106*, *Rómeó és Júlia*) és a *4. Könyvtár -> Videótár* polcán is azonnal elindítható.
- **Kedvencek gyorsfül, művenkénti kedvenc alapértelmezett előadás és felhőszinkron + gyorsított betöltés (`v35`, Wave 35):** Minden mű 1 kattintással kedvencnek jelölhető (a kártyán, a Részletek ablakban és a Hallgatóteremben), az `1. Művek` sáv elején pedig kiemelt **`★ Kedvencek (N)`** gomb szűri a családi kedvenceket. A több előadással rendelkező műveknél a videó alatti gyors A/B sávban és a *Másik előadó (A/B)* fülön beállítható egy **kedvenc alapértelmezett verzió**, amely onnantól automatikusan elindul a mű megnyitásakor (miközben a konkrét `?felvetel=` linkek és a Folytatás kártya továbbra is pontosak maradnak). Mind a kedvenc művek, mind a kedvenc előadások Google-bejelentkezéssel szinkronizálódnak a privát Firestore `/users/{uid}` dokumentumba (`firestore.rules` 12 kulcsos, 100%-ban visszafelé kompatibilis sémával). A betöltési sebességet nézet-szintű `React.lazy` kódbontás, `vendor-react` / `vendor-firebase` / `vendor-icons` chunkolás és a 411 forrásos Könyvtár 24-es fokozatos renderelése gyorsítja fel.
- **Kurátori főoldal, 7 korszakos gyors-sáv és Hallgatóterem gyorsvezérlés (`v34`, Wave 34):** Az `1. Művek` nyitóoldal tetején automatikus **Folytasd a hallgatást** kártya jelenik meg a legutóbbi félbehagyott felvétel pontos percével és haladássávjával, alatta 4 kiemelt **Esti Zenei Ösvény (Hatáslánc)** 1 kattintásos belépőkártyája és a *Mind a 12 hatáslánc* gomb fogad, a műtár fölött pedig mindig látható **7 korszakos gyors-sáv** (`Ókor`..`20-21. század`) és **Rendezés** (időrend, A-Z, legrövidebb/leghosszabb elöl) segíti a választást. A `2. Hallgatóterem` videója alatt közvetlenül elérhető a **`-15 mp` / `+15 mp`** gyorsugrás (billentyűzeten `J` / `L` vagy `Shift+Balra/Jobbra`), a görgetés nélküli, szakasz-szinkronizált **`A / B / C` gyors előadóváltó sáv** és az 1 kattintásos **`Pillanat megosztása (MM:SS)`** időbélyeges linkmásoló gomb.
- **Teljes tételek és teljes művek:** Minden felvétel vágatlan koncert- vagy stúdiófelvételre épül, a formai ív megszakítása nélkül.
- **Ellenőrzött YouTube fejezet-időbélyegek és YouTube Premium felismerés:** A beépített Hallgatóterem szinkronizált formatérképe a felvételek pontos szakaszhatáraira ugrik a normál `youtube.com` beágyazással, így a böngészőben bejelentkezett YouTube Premium-előfizetők reklámmentesen hallgathatják a zenét.
- **Folyamatos háttérlejátszás és Mini-lejátszó sáv (Wave 5):** Miután elindítottad a lejátszást a Hallgatóteremben, a zene megszakítás nélkül szól tovább akkor is, amikor átlépsz az `1. Művek`, a `3. Portrék és Fogalmak`, a `4. Könyvtár` vagy az `5. Hanglabor` nézetre (a Hanglabor hangindításakor a háttérben futó YouTube automatikusan elnémul). Ilyenkor egy rögzített alsó Mini-lejátszó sáv mutatja a művet, az aktív szakaszt és a futó időt, közvetlen Lejátszás/Szünet és *Vissza a Hallgatóterembe* gombokkal.
- **5. Hanglabor: interaktív Web Audio + SVG okoslabor (Wave 7-32, `v32`):** 8 tematikus modul (0..7: 0. Alapozó modul: Kotta, Hangok és Akkordok, majd 1. Bach Katedrális-építő 2.0 barokk orgonaregiszterekkel és Picardiai zárlattal, 2. Mahler és Brahms Idő- és Ritmus-gép, 3. Liszt és Brahms Téma-mágus és Modális Zongora, 4. Bartók Tükör-komponáló 2.0 palindrom/inverzió/Fibonacci módokkal, 3 hangvilággal, 3 hangszereléssel és élő Antifonális párbeszéddel, 5. Ünnep, Vihar és Színpad Haydn üstdob-csapdájával, Vivaldi időjárás-keverőjével és a karácsonyi-színházi hangszínpalettával, 6. Mesterlabor: Stravinsky ritmusgép, Ravel hangszerelő paletta, Telemann barokk clarino-trombita és Kodály/Csajkovszkij/Leontovych cimbalom-cseleszta-harang stúdió, valamint 7. Mesterlabor: Spektrum, Vágy és Kozmosz Ravel Boléro orgona-felhangjaival, Wagner Trisztán-akkordjával és Prokofjev Rómeó és Júlia Lovagok táncával, R. Strauss Zarathustra napkeltéjével és C/H bitonalitásával, Hans Zimmer Interstellar űrorgonájával, valamint Rahmanyinov Moszkvai harangok 4 kottasoros csúcspontjával), 22 valódi ok-okozati SVG szimulációval (22 kísérlet), beépített Web Audio 2.0 szintetizátorral, összecsukható rögzített haladásjelző sávval (8 gyűjthető jelvény, helyi mentés a `zenei-szalon:v1:lab-progress` kulcs alatt), egyenként és tömegesen összecsukható modulkártyákkal (a HUD ugrógombjai automatikusan kinyitják a célmodult), 15 forgatható *Mítosz vs. Valóság* kártyával és 15 kérdéses, elrontott kérdéseket újrapróbáló Mester-kvízzel.
- **1 kattintásos „Külső YouTube + szinkron időmérő” mód és teljes Wikipédia EN/HU háló (Wave 7-44):** A Hallgatóteremben egyetlen kattintással átválthatsz külső YouTube + kézi szinkron időmérő módra (és vissza a beágyazott lejátszóhoz), a Beállítások panel őszinte 2 pontos útmutatót ad a böngészők harmadik feles süti-elszigeteléséről, és mind a 81 műhöz (7 korszakban: Ókor, Középkor, Reneszánsz, Barokk, Bécsi klasszika, Romantika, 20-21. század, Kr. e. 1400 - 2026), mind az 57 zeneszerzőhöz, mind a 166 előadóhoz, valamint mind a 78 zenei fogalomhoz élőben ellenőrzött magyar és angol Wikipédia (valamint a 68 EU-közkincs műhöz IMSLP, szigorú EU szerzői jogi védelemmel John Williamsnál, Carl Orffnál, Dmitrij Sosztakovicsnál, Hans Zimmernél és a többi védett szerzőnél) linkek kapcsolódnak.
- **A/B karmester- és előadó-összehasonlító + Tempó- és aránytérkép (`v21`):** Egyetlen kattintással válthatsz ugyanazon mű különböző előadásai között a szakaszszintű tájékozódás megőrzésével, a *Másik előadó (A/B)* fülön megjelenő **Tempó- és aránytérkép** pedig vizuálisan mutatja meg az előadások időbeli arányait és tételhossz-különbségeit.
- **Képes, 1 oldalas nyomtatható A4-es családi súgó (`v24-v44`):** A **Profil menüből** és a láblécből 1 kattintással megnyitható a különálló, 4 élő képernyőképpel illusztrált, nyomtatásra / PDF-mentésre optimalizált A4-es használati útmutató (`public/hasznalati-utmutato.html`, képernyős nyomtatás gombbal).
- **Vizuális gazdagítás: 81/81 mű történeti képgaléria, 17 vektorgrafikus zeneelméleti ábra, 17 hatáslánc-triptichon és vizuális Könyvtár katalógus (`v29-v44`):** A Hallgatóteremben immár mind a 81 kanonikus mű saját, ellenőrzött Wikimedia Commons történeti kísérőképpel (helyszínnel, kézirattal, agyagtáblával, kódexszel vagy korabeli plakáttal) jelenik meg, a `3. Portrék és Fogalmak` nézet kulcsfogalmait 17 egyedi, témakövető vektorgrafikus zeneelméleti ábra (44 fogalomra), a 17 befejezett hatásláncot és a főoldali Esti Ösvényeket vizuális triptichonok, az `5. Hanglabor` 8 modulját múzeumi fejlécek, a 30 videókártyát pedig kattintható előnézeti képek gazdagítják.
- **Karcsúsított fejléc, kattintható logó, univerzális Vissza navigáció, összecsukható szűrők, 2 oszlopos fogalom-nézet és 7. Könyvtár polc (`v26-v44`):** A letisztult felső sávban a `Zenei Szalon` logó 1 kattintással visszavisz az `1. Művek` nyitó galériába, az aloldalakon kontextusfüggő **Vissza** gomb segíti a visszalépést, a `Súgó` a **Profil menübe** költözött, a kereső- és szűrősávok pedig (a Könyvtárban is) 1 kattintással összecsukhatók. A `3. Portrék és Fogalmak` nézetben a zenei fogalmak 2 oszlopos szerkesztőségi nézetben és **Szalag / Lista** indexváltóval olvashatók, a Profil menüben és a Beállításokban pedig be- és kikapcsolható a **Tippek és útmutatók** (`showGuidanceTips`) megjelenítése. A `4. Könyvtár` a 7. polccal (**Adatbázisok és szakportálok**, `#/konyvtar?polc=portals`) és a `v27-v44` nyílt hozzáférésű bővítéssel **635 forrásra** nőtt: 124 szakfolyóirat-cikkel és nyílt tanulmánnyal, 33 monográfiával és nyílt egyetemi tankönyvfejezettel (köztük 9 feldolgozott, közvetlen fejezetlinkekkel elérhető Open Music Theory fejezettel), 287 Wikipédia-szócikkel, 68 EU-közkincs IMSLP partitúrával (szigorú EU szerzői jogi védelemmel John Williamsnál, Carl Orffnál, Sosztakovicsnál és Hans Zimmernél), 81 MEK OSZK magyar forrással, 30 archív és kapcsolódó videóval és 12 ellenőrzött nemzetközi és magyar nyílt hozzáférésű zenetudományi portállal.
- **Feldolgozott Open Music Theory egyetemi tankönyv-mélyítés (`v28`):** Kilenc élőben ellenőrzött **Open Music Theory** egyetemi fejezet (szonátaelmélet: `P-TR-MC-S-EEC-C`, kétrészes vs. folyamatos expozíció, *defaults & deformations*, keretmodulok: bevezetés és valódi kóda vs. kodetta; modális keverés és alterált szubdominánsok: `♭VI`, `iv`, `♭III`, Picardiai terc `I`, nápolyi `N6` és bővített szextakkordok; metrum és ritmusértékek: csoportosítás vs. osztás, a 6 standard nyugati ütemfajta, pontozás és átkötés) elméleti és közérthető tartalma közvetlenül beépült a kapcsolódó tudásgráf-fogalmakba, zeneszerzői portrékba, mestermű-elemzésekbe és a Könyvtár 3 OMT tételének kísérő fejezetlinkjeibe.
- **Forrás-, kézirat- és kiadástörténeti műhely mind a 81 kanonikus műhöz (`v25-v44`):** A Hallgatóterem *Kézirat és források* fülén minden egyes műhöz dedikált forráskritikai műhelykártya (`SourceCriticismCard`) mutatja be az autográf és elsődleges kéziratos/nyomtatott forrásokat (pl. az ugariti RS 15.30 hurrita ékírásos agyagtábla, Szeikilosz márványsztéléje, Bingeni Hildegárd *Riesencodex*-e, a párizsi *Magnus Liber Organi*, az Escorial *Cantigas*-kódexe, a *Codex Buranus*, a montserrati *Llibre Vermell*, Bakfark Bálint 1565-ös krakkói lantkönyve, Monteverdi 1609-es velencei *L'Orfeo*-kiadása, Bach 1974-ben Strasbourgban felfedezett Goldberg-kézipéldánya, Mozart 1785-ös K. 466 autográfja, Schubert 1815-ös *Erlkönig*- és 1827-es *Winterreise*-kéziratai, Chopin 1832-es op. 9 noktürn-kiadása, Paganini 1820-as Ricordi-kiadása, Berlioz 1830-as *Fantasztikus szimfónia* kézirata, Liszt *Totentanz*- és h-moll szonáta kéziratai, Wagner *Trisztán*-autográfja, Smetana 1874-es *Moldva*-autográfja, Dvořák 1893-as *Újvilág-szimfónia* és 1895-ös csellóverseny-kéziratai, Satie 1888-as *Gymnopédies*-kiadása, Debussy *Suite bergamasque*- és 1905-ös *La mer*-kéziratai, Rahmanyinov dr. Dahl-nak ajánlott op. 18-as partitúrája, Holst *A bolygók* Bodleian-kézirata, Sosztakovics 1937-es V. szimfóniája, Carl Orff *Carmina Burana*-partitúrája és John Williams *Star Wars* koncertszvitjének kiadástörténete), a kronologikus kiadástörténeti mérföldköveket, a legfontosabb forráskritikai-előadástörténeti kulcskérdést, a közérthető összefoglalót és a 3. Portrék és Fogalmak szakirodalmi pillérére ugró kattintható hivatkozásokat.
- **Teljes szélességű Tudástár, 78 zenei fogalom, 4. Könyvtár 7 polccal (635 forrás, minden műhöz teljes szöveggel olvasható nyílt hozzáférésű szakirodalmi forrás), Magyar vonatkozás (MEK OSZK) és globális kereső (`v27-v44`):** A `3. Portrék és Fogalmak` nézetben az 57 zeneszerző, a 166 karmester/előadó/együttes (11 szerepkör-szűrővel: karmester, zongoraművész, csembalóművész, orgonaművész, tenor, szoprán, hegedűművész, csellóművész, régizenei előadó, lantművész, együttes) és a 78 mélyített zenei fogalom kompakt felső választósávot (illetve Szalag/Lista indexet) és teljes szélességű olvasóteret kaptak inline szűrőkkel. Mind a 81 kanonikus műhöz dedikált **Magyar vonatkozás** kártya tartozik (a `WorkDetailModal`-ban és a Hallgatóterem *Kézirat és források* fülén), hitelesített magyar érdekességekkel, zenetörténeti háttérrel, közérthető összefoglalóval és élőben ellenőrzött `mek.oszk.hu` (OSZK MEK) lexikon- és kézikönyv-hivatkozásokkal. A `4. Könyvtár` főmenü 7 polcon fogja össze a 635 könyvtári forrást: a 124 szakfolyóirat-cikket és nyílt tanulmányt (benne teljes szöveggel olvasható nyílt hozzáférésű kutatásokkal a DOAJ, Music Theory Online, ZGMTH, Studia Musicologica, MTA REAL, Cambridge Core OA, UBC Open, Musicologica Olomucensia, Studia UBB Musica, Utrecht/Auckland/Rice/OhioLINK/White Rose/Huddersfield egyetemi repozitóriumokból, valamint a Stanford Encyclopedia of Philosophy és az Internet Encyclopedia of Philosophy lektorált cikkeivel), a 33 kanonikus monográfiát és nyílt egyetemi tankönyvfejezetet (benne 3 online olvasható Open Music Theory fejezettel), a 287 hitelesített angol, magyar és holland Wikipédia-szócikket, a 68 EU-közkincs IMSLP partitúrát (szigorú EU szerzői jogi védelemmel John Williamsnál és minden kortárs vagy 70 éven belül elhunyt szerzőnél), a 81 hitelesített **MEK OSZK** magyar forrást, a **Videótár és archívum** polc 30 hitelesített zenetudományi, koncert- és ismeretterjesztő videóforrását, valamint az **Adatbázisok és szakportálok** polc 12 nemzetközi és magyar nyílt hozzáférésű szakportálját. A fejlécben minden nézetből elérhető, ékezetfüggetlen globális kereső 1 kattintással ugrik bármely műre, zeneszerzőre, fogalomra, előadóra vagy könyvtári forrásra a háttérzene megszakítása nélkül.
- **5 pilléres tudásgráf, 7 korszakos Zenetörténeti idővonal (Kr. e. 1400 - 2026), 17/17 befejezett hatáslánc és 157 ellenőrzött szakirodalmi tétel (`v44`):** A `3. Portrék és Fogalmak` tudástere öt egymással összekapcsolt pillérre épül (*Zeneszerzők*, *Zenei fogalmak és formák*, *Karmesterek és előadók*, *Szakirodalom és források*, valamint az *Idővonal és hatásláncok* pillér), és 157 ellenőrzött zenetudományi és filozófiai forrással (124 szakfolyóirat-cikkel/tanulmánnyal és 33 monográfiával/OMT fejezettel) kapcsolja össze a 81 mesterművet. Az **Idővonal és hatásláncok** pillér 7 korszakban (*Ókor*, *Középkor*, *Reneszánsz*, *Barokk*, *Bécsi klasszika*, *Romantika*, *20-21. század*) időrendbe rendezi mind az 57 zeneszerzőt (Kr. e. 1400 körül az ugariti hurrita kottajegyzőktől 1966 Max Richterig), és mind a 17 befejezett kurátori hatásláncon keresztül köti össze a műveket, előadókat, fogalmakat, szakirodalmat és kapcsolódó élő videókat (köztük a `v44` záró 17. lánccal: *Éjszaka, természet és hangszín-költészet: a temzei bárkától az impresszionista tengerig és a 21. századi csendig*).
- **Sötét szalon alapértelmezett megjelenés, 16:9-es szerkesztőségi borítóképek, 81/81 történeti képgaléria és múzeumi portrégaléria (`v25-v44`):** A Szalon alapértelmezetten az elegáns *Sötét szalon* (`dark-salon`) témával indul (és bármikor váltható *Meleg pergamen* világos módra). Mind a 81 műkártya egyedi, helyben tárolt 16:9-es Wikimedia Commons borítóképpel (`public/covers/`), a Hallgatóterem mind a 81/81 műve egyedi történeti galériaképpel (`public/media/`), mind az 57/57 zeneszerző és 76/166 előadó pedig múzeumi keretes portréval (`public/portraits/`, 133 portré-hozzárendelés, teljes attribúcióval; a fotó nélküli 90 előadó jogtiszta tipográfiai monogram-medállal) jelenik meg.
- **Letisztult felhasználói út, kompakt mobil/asztali fejléc, egysoros vízszintes választósávok és optimalizált Hallgatóterem (Wave 4-20, `v20`):** A kezdőlapon elrejthető és 1 kattintással visszaállítható 3 lépéses útmutató (*Így használd a Szalont*, helyben tárolva a `zenei-szalon:v1:guide-dismissed` kulcs alatt), egysoros vízszintesen görgethető portrés zeneszerző gyorsválasztó (és azonos egysoros választósávok a `3. Portrék és Fogalmak` és a `4. Könyvtár` polcszűrőin is) és alapértelmezetten összecsukott részletes szűrőpanel fogad, így mind mobilon, mind asztali kijelzőn azonnal a hajtás fölött megjelennek a múzeumi műborítók és tartalomkártyák. Az egyenletes, 3 oszlopos múzeumi galéria műkártyáin csak a kattintható 16:9-es borítókép (amely közvetlenül a Hallgatóterembe visz), a szerző, a cím és a *Hallgatás* / *Részletek* gombok látszanak; a *Részletek* gombra kattintva egy középre igazított, akadálymentes szerkesztőségi `WorkDetailModal` ablak nyílik meg a mű tényadataival, teljes szinopszisával, közérthető kalauzával, magyar vonatkozásával és a meghallgatottság-kapcsolóval. A Hallgatóterem asztali nézetben rögzített (`sticky`) bal oldali koncertvideót mutat az élő, szinkronizált elemzés mellett, a ritkább lejátszási opciókat és egyéni link cserét pedig összecsukható fiókba rejti (fallback vagy egyéni link esetén automatikusan kinyitva). Alatta 3 tiszta fülbe rendezi a mélyebb nézeteket (*Formai térkép* | *Másik előadó (A/B)* | *Kézirat és források*): egyszakaszos műveknél automatikusan a legértékesebb fül nyílik meg (pl. Puccini *Tosca*, Vaughan Williams *The Lark Ascending*, Mozart *Ave verum corpus*, Kodály *Galántai táncok*, Händel *Messiás*, Gruber *Csendes éj* vagy Leontovych *Carol of the Bells* esetén az A/B összehasonlító, Dubrovay esetén a források és Magyar vonatkozás), a 8-nál több szakaszos hosszú ciklusok (pl. *Goldberg-variációk*, *Recomposed*) pedig kompakt, görgethető többoszlopos formai rácsot kapnak. Mobilon (`<= 720px`) az `5. Hanglabor` haladássávja (`LabHud`) alapértelmezetten becsukott állapotban indul. A felső menü öt számozott nézetet kínál (`1. Művek`, `2. Hallgatóterem`, `3. Portrék és Fogalmak`, `4. Könyvtár`, `5. Hanglabor`), egységes, barátságos tegező stílusban.
- **Teljes Hash-alapú mélyhivatkozások (`#/...`), böngésző előzmények, dinamikus oldalcímek és 1 kattintásos *Link másolása* (Wave 19-21, `v21`):** Minden nézet és tartalom saját, olvasható magyar hash-útvonallal osztható meg GitHub Pages 404 hibák és relatív borítókép-törés nélkül (`#/muvek`, `#/mu/<workId>?felvetel=<recId>&t=<mp>&ful=<tab>` vagy `szakasz=<sectionId>`, `#/zeneszerzo/<id>`, `#/eloado/<id>`, `#/fogalom/<id>`, `#/szakirodalom/<id>`, `#/hataslanc/<threadId>`, `#/konyvtar?polc=<shelf>&tetel=<id>&kereses=<szoveg>`, `#/hanglabor`). A böngésző Vissza/Előre gombjai a háttérben futó lejátszó megszakítása nélkül működnek, a lapfül címe (`document.title`) minden nézetváltásnál dinamikusan frissül, a `2. Hallgatóterem` (időbélyeggel együtt), a `3. Portrék és Fogalmak` mind az öt pillére (így az *Idővonal és hatásláncok* is) és a `4. Könyvtár` (a kiemelt `tetel` paraméterrel együtt) pedig 1 kattintásos *Link másolása* gombot kínál.
- **Kétrétegű nyelvezet:** A szerzői portrék, műelemzések, formatérképek és szakirodalmi összefoglalók párhuzamosan érhetők el *közérthető* és *zenetudományi* olvasatban.
- **Eszközszintű meghallgatottság-követés és opcionális felhős Profil menü (`v44`, Wave 8B-44):** Alapértelmezés szerint minden adat vendég módban, helyben (`localStorage`) marad, közös családi eszközön külön hallgatói profilokkal is. A jobb felső sarokban nyíló letisztult **Profil menüben** (`Profil`) egyetlen helyen találod az opcionális Google-bejelentkezést, a *Megjelenítés és olvasás* szakaszt (*Meleg pergamen* / *Sötét szalon* téma, *Közérthető magyarázat* BE/KI és *Tippek és útmutatók* BE/KI kapcsoló), a *Használati útmutató (A4 súgó)* linket, a *Beállítások* panelt és az aktuális verziójelzést (`Zenei Szalon · v44`). Google-belépéssel a meghallgatott és kedvenc műveid, kedvenc alapértelmezett előadásaid, lejátszási pozícióid, megjelenítési beállításaid és a Hanglabor-jelvényeid veszteségmentesen összefésülve szinkronizálódnak a privát Firebase Cloud Firestore (`/users/{uid}`, `zenei-szalon-csalad` projekt) tárhelyeddel.

### Tudatos határvonalak (Out-of-Scope)

- Nincs nyilvános közösségi adatbázis, toplista, e-mail hírlevél vagy mesterségesintelligencia-alapú ajánlórendszer.
- A Firestore-ba kizárólag a saját, `request.auth.uid == uid` szabályú privát `/users/{uid}` dokumentumod kerül (`firestore.rules` védelemmel), e-mail cím (`email` mező) tárolása nélkül.
- A felvételek nem saját szerverről streamelt hangfájlok, hanem beágyazott YouTube-videók.

## 2. Repertoár (81 mestermű, 7 korszak Kr. e. 1400 - 2026, 179 élőben ellenőrzött felvétel)

Az alkalmazás 81 teljes mesterművel (7 korszakban: Ókor, Középkor, Reneszánsz, Barokk, Bécsi klasszika, Romantika, 20-21. század) és 179 hitelesített YouTube-felvétellel (172 belső lejátszású + 7 opcionális archív/bónusz C-felvétel) rendelkezik (a `src/data/salonCatalog.ts` és a `src/data/works/*.ts` fájlokban):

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
   - Nathalie Stutzmann és a London Symphony Orchestra (Barbican Centre, London, 2022)
5. **Gustav Mahler: V. (cisz-moll) szimfónia, benne a IV. Adagietto tétellel** (`src/data/works/mahler-sym5.ts`)
   - Andrés Orozco-Estrada és a hr-Sinfonieorchester (Alte Oper Frankfurt, 2017)
   - Andris Nelsons és a Lucerne Festival Orchestra (KKL Luzern, 2015)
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
    - Cristian Măcelaru és a WDR Sinfonieorchester (Kölner Philharmonie, ARD Klassik, 2022, HD)
    - Sir Simon Rattle és a Bajor Rádió Szimfonikus Zenekara (BRSO, Isarphilharmonie, München, ARD Klassik, 2026)
    - Igor Stravinsky és a Columbia Symphony Orchestra (1960, szerzői archívum, csak YouTube-on)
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
    - Franz Welser-Möst és a The Cleveland Orchestra (Severance Hall, Cleveland, 2020, koncert-részlet)
33. **Richard Wagner: Trisztán és Izolda, WWV 90 (Előjáték és Szerelmi halál)** (`src/data/works/wagner-tristan.ts`)
    - Daniel Barenboim, Waltraud Meier és a Bayreuthi Fesztiválzenekar (1995)
    - Andrés Orozco-Estrada és a hr-Sinfonieorchester (Alte Oper Frankfurt, 2017)
34. **Richard Strauss: Imígyen szóla Zarathustra (Also sprach Zarathustra), op. 30** (`src/data/works/strauss-zarathustra.ts`)
    - Andrés Orozco-Estrada és a hr-Sinfonieorchester (Alte Oper Frankfurt, 2016, 9 fejezet)
    - Semyon Bychkov és a WDR Sinfonieorchester Köln (Köln, 2019, 9 fejezet)
35. **Hans Zimmer: Interstellar: Zenekari és orgonaszvit (Interstellar Suite)** (`src/data/works/zimmer-interstellar.ts`)
    - Imperial Orchestra (Cinema Medley Live szimfonikus és orgonás koncertelőadás, 2022)
    - Anna Lapwood (Royal Albert Hall Henry Willis nagyorgona, Classic FM Live, 2023)
36. **Szergej Rahmanyinov: cisz-moll prelűd, op. 3 Nr. 2 („Moszkvai harangok”)** (`src/data/works/rachmaninoff-op3-2.ts`)
    - Emil Gilels (szólózongora, 1969)
    - Nikolai Lugansky (szólózongora, 2019)
    - Szergej Rahmanyinov (1919-es Ampico / Bösendorfer Imperial rekonstrukció, Telarc, csak YouTube-on)
37. **Ammurapi és az ugariti hurrita kottajegyzők: Hurrita himnusz Nikkal istennőhöz (h.6)** (`src/data/works/hurrian-hymn-h6.ts`)
    - Michael Levy (rekonstruált ókori mezopotámiai líra, 2012)
    - Richard Dumbrill (archeomuzikológiai rekonstrukció, 2014)
    - Peter Pringle (ének és rekonstruált ókori líra, 2012)
38. **Krétai Meszomédész és Szeikilosz (római császárkor): Szeikilosz sírfelirata és Meszomédész: Himnusz a Múzsához** (`src/data/works/greco-roman-seikilos-mesomedes.ts`)
    - SEIKILO / Lina Palera (ókori líra és ének, Thesszaloniki, 2020)
    - Michael Levy (korhű ókori kithara / líra, 2013)
    - Farya Faraji & World Musicians (Meszomédész: Himnusz a Múzsához, 2022)
39. **Bingeni Szent Hildegárd: O ignis Spiritus Paracliti (Szekvencia a Szentlélekhez)** (`src/data/works/hildegard-o-ignis.ts`)
    - Harpa Dei vokális együttes (liturgikus felvétel, 2021)
    - Gregorian Chant Academy (kottás meditációs előadás, 2020)
40. **Pérotin (Perotinus Magnus): Viderunt omnes (Négyszólamú Notre-Dame organum)** (`src/data/works/perotin-viderunt-omnes.ts`)
    - Notre-Dame vokális együttes (kottás elemzőfelvétel, 2018)
    - Notre-Dame korhű vokális előadás (archív felvétel, 2017)
41. **X. (Bölcs) Alfonz kasztíliai király és udvari műhelye: Cantigas de Santa Maria: Santa Maria, Strela do dia (CSM 100)** (`src/data/works/alfonso-cantigas.ts`)
    - Arany Zoltán (magyar régizenei előadás historikus hangszerekkel, 2014)
    - Ensemble Enharmonia (régizenei együttes, 2021)
42. **Guillaume de Machaut: Messe de Nostre Dame (A Boldogasszony miséje)** (`src/data/works/machaut-messe-nostre-dame.ts`)
    - Marcel Pérès és az Ensemble Organum (teljes reimsi liturgikus keret, 1996, 6 fejezet)
    - Björn Schmelzer és a Graindelavoix (teljes liturgia, 2016, 6 fejezet)
43. **A Codex Buranus vágánsköltői (Goliardok): Középkori Carmina Burana: Bache, bene venies és In taberna** (`src/data/works/carmina-burana-medieval.ts`)
    - Ensemble Micrologus (korhű középkori előadás: Bache, bene venies, 2010)
    - Arany Zoltán (CB 196: In taberna quando sumus, 2018)
44. **A montserrati Llibre Vermell szerzetesei: Középkori Haláltánc (Danse Macabre): Ad mortem festinamus** (`src/data/works/danse-macabre-medieval.ts`)
    - Montserrat Zarándok-együttes (középkori körtánc-interpretáció, 2019)
    - Bartholomew Faire (teljes strófikus előadás, 2024)
45. **Josquin des Prez: Ave Maria ... virgo serena (Négyszólamú reneszánsz motetta)** (`src/data/works/josquin-ave-maria.ts`)
    - VOCES8 (a cappella vokálegyüttes, 2020)
    - The Tallis Scholars és Peter Phillips (Gimell, 1995)
46. **Giovanni Pierluigi da Palestrina: Missa Papae Marcelli (Marcellus pápa miséje)** (`src/data/works/palestrina-missa-papae-marcelli.ts`)
    - The Tallis Scholars és Peter Phillips (teljes 6 tételes mise, Gimell, 1980, 3 fejezet)
    - Dresdner Kammerchor (koncertválogatás: Kyrie, Gloria, Agnus Dei, Drezda, 2019, 3 fejezet)
47. **Bakfark Bálint: IX. Lantfantázia (Fantasia No. 9 reneszánsz lantra)** (`src/data/works/bakfark-fantasia.ts`)
    - Benkő Dániel (reneszánsz lant, Hungaroton-hagyomány, 1978)
    - Kecskés András / Kecskés Együttes (reneszánsz lant, 2015)
48. **Claudio Monteverdi: L'Orfeo: Toccata és Prológus (La Musica: „Dal mio Permesso amato”)** (`src/data/works/monteverdi-orfeo.ts`)
    - Garsington Opera (színpadi Prológus, 2022)
    - Rinaldo Alessandrini és a Concerto Italiano (Teatro alla Scala, Milánó, Toccata, 2009)
    - Natalie Dessay, Emmanuelle Haïm és a Le Concert d'Astrée (teljes Toccata és Prológus, 2004, csak YouTube-on)
49. **Liszt Ferenc: Totentanz (Haláltánc - parafrázis a Dies irae-re), S. 126** (`src/data/works/liszt-totentanz.ts`)
    - Bertrand Chamayou, Jérémie Rhorer és a hr-Sinfonieorchester (Alte Oper Frankfurt, 2020)
    - Boris Berezovsky, Constantin Trinks és az Orchestre Philharmonique de Radio France (Párizs, 2018)
    - Denis Matsuev és Kocsis Zoltán (EuroArts élő koncert, 2011, csak YouTube-on)
50. **Carl Orff: Carmina Burana (Világi énekek a Codex Buranus verseire)** (`src/data/works/orff-carmina-burana.ts`)
    - Cristian Măcelaru, WDR Sinfonieorchester & WDR Rundfunkchor (Kölner Philharmonie / ARD Klassik, 2022, 6 fejezet)
    - UC Davis Symphony Orchestra & Chorus (Mondavi Center / UCTV, 2007, 6 fejezet)
51. **Giuseppe Verdi: Aida - „Ritorna vincitor!” (I. felvonás, Aida áriája)** (`src/data/works/verdi-aida.ts`)
    - María José Siri és Riccardo Muti (Tokió, 2024)
    - Sonya Yoncheva és Julien Quentin (Kloster Schussenried / Met Stars Live in Concert, 2021)
    - Sümegi Eszter, Deák András és a Duna Szimfonikus Zenekar (Budapest, 2010, csak YouTube-on)
52. **Johannes Brahms: Magyar táncok, WoO 1 (1. g-moll és 5. fisz-moll / g-moll tánc)** (`src/data/works/brahms-hungarian-dances.ts`)
    - Négykezes zongoraduó (WoO 1 eredeti 1869-es kiadás, teljes 21 tánc, 2020)
    - Piano Ensemble Y us: Park Jin-hyung és Kang Hye-ri (YAGI Music Festival élő koncert, 2015)
    - Doráti Antal és a London Symphony Orchestra (London, 1957 / 2024 remaster, nagyzenekari C-felvétel, csak YouTube-on)
53. **Ludwig van Beethoven: V. (c-moll) szimfónia, op. 67 („Sors”)** (`src/data/works/beethoven-sym5.ts`)
    - Andrés Orozco-Estrada és a hr-Sinfonieorchester (Alte Oper Frankfurt, 2016)
    - Fischer Iván és a Royal Concertgebouw Orchestra (Amszterdam, 2018)
54. **Ludwig van Beethoven: Egmont-nyitány, op. 84** (`src/data/works/beethoven-egmont.ts`)
    - Andrés Orozco-Estrada és a WDR Symphony Orchestra (Kölner Philharmonie, 2025)
    - Kurt Masur és a Gewandhausorchester Leipzig (Nikolaikirche, Lipcse, 2009)
55. **Wolfgang Amadeus Mozart: Kis éji zene (Eine kleine Nachtmusik), K. 525** (`src/data/works/mozart-eine-kleine.ts`)
    - Gewandhaus-Quartett és Stefan Adelmann (Rammenau, 2005)
    - Sir Colin Davis és a Bajor Rádió Szimfonikus Zenekarának művészei (Regensburg, 1991)
56. **Wolfgang Amadeus Mozart: A varázsfuvola, K. 620 - Nyitány** (`src/data/works/mozart-zauberflote-overture.ts`)
    - Tarmo Peltokoski és a hr-Sinfonieorchester (Alte Oper Frankfurt, 2023)
    - Benjamin Zander és a Boston Philharmonic Orchestra (Jordan Hall, Boston, 2019)
57. **Wolfgang Amadeus Mozart: A varázsfuvola, K. 620 - Az Éj királynőjének áriája („Der Hölle Rache”)** (`src/data/works/mozart-zauberflote-queen.ts`)
    - Miklósa Erika és Marc Minkowski (Bochum, 2003)
    - Diana Damrau, The Royal Opera (Covent Garden, London)
58. **Georg Friedrich Händel: Vízizene (Water Music), HWV 348-350** (`src/data/works/handel-water-music.ts`)
    - Finnish Baroque Orchestra (korabeli hangszerek, Helsinki, 2017)
    - Akademie für Alte Musik Berlin (Akamus), Georg Kallweit (Concertgebouw, Amszterdam, 2016)
59. **Richard Strauss: Till Eulenspiegel vidám csínyjei, op. 28** (`src/data/works/strauss-till-eulenspiegel.ts`)
    - Sebastian Weigle és a hr-Sinfonieorchester (Alte Oper Frankfurt, 2024)
    - Semyon Bychkov és a WDR Symphony Orchestra (Kölner Philharmonie, 2007)
60. **Arcangelo Corelli: D-dúr concerto grosso, op. 6 Nr. 4** (`src/data/works/corelli-op6-4.ts`)
    - Voices of Music (korabeli barokk hangszerek, San Francisco, 2014)
    - Bremer Barockorchester (Unser Lieben Frauen Kirche, Bréma, 2023)
61. **Henry Purcell: Dido és Aeneas, Z. 626: „Thy hand, Belinda” és „When I am laid in earth” (Dido siráma)** (`src/data/works/purcell-dido-lament.ts`)
    - Kate Lindsey, William Christie és a Les Arts Florissants (Gran Teatre del Liceu, Barcelona, 2023)
    - Anna Dennis és a Voices of Music (korhű barokk hangszerek, San Francisco, 2015)
62. **Gioachino Rossini: A sevillai borbély (Il barbiere di Siviglia): Nyitány** (`src/data/works/rossini-barber-overture.ts`)
    - Diego Fasolis és az I Barocchisti (korhű 19. század eleji hangszerek, LAC Lugano, 2018)
    - Alessandro Bonato és az Orchestra della Fondazione Arena di Verona (100. Operafesztivál, Verona, 2023)
63. **Georges Bizet: Carmen: „L'amour est un oiseau rebelle” (Habanera)** (`src/data/works/bizet-carmen-overture-habanera.ts`)
    - Elīna Garanča, Yannick Nézet-Séguin és a Metropolitan Opera Zenekara és Énekkara (New York, 2010)
    - Danielle de Niese és a Classic FM Live szimfonikus zenekar (Royal Albert Hall, London, 2015)
64. **Ludwig van Beethoven: IX. (d-moll) szimfónia, op. 125 („Örömóda”)** (`src/data/works/beethoven-sym9.ts`)
    - Andrés Orozco-Estrada, hr-Sinfonieorchester és MDR Rundfunkchor (Alte Oper Frankfurt, 2016)
    - Jordi Savall, Le Concert des Nations és La Capella Nacional de Catalunya (korhű 1824-es hangszerek, 2021)
65. **Giuseppe Verdi: Nabucco: „Va, pensiero, sull'ali dorate” (A rabszolgák kórusa)** (`src/data/works/verdi-nabucco-va-pensiero.ts`)
    - Myung-Whun Chung és a Teatro La Fenice Zenekara és Énekkara (Újévi koncert, Velence, 2020)
    - James Conlon és a Teatro La Fenice Zenekara és Énekkara (Velence, 2016)
66. **Dmitrij Sosztakovics: V. (d-moll) szimfónia, op. 47** (`src/data/works/shostakovich-sym5.ts`)
    - David Afkham és a hr-Sinfonieorchester (Alte Oper Frankfurt, 2017)
    - Semyon Bychkov és a WDR Sinfonieorchester Köln (Kölner Philharmonie, 2020)
67. **Wolfgang Amadeus Mozart: 20. (d-moll) zongoraverseny, K. 466** (`src/data/works/mozart-piano-concerto-20.ts`)
    - Emanuel Ax, David Afkham és a hr-Sinfonieorchester (Alte Oper Frankfurt, 2019)
    - Stefan Vladar, Hartmut Haenchen és a Kammerorchester Carl Philipp Emanuel Bach (Konzerthaus Berlin, 2005)
68. **Niccolò Paganini: 24. (a-moll) caprice szólóhegedűre, op. 1 Nr. 24** (`src/data/works/paganini-caprice-24.ts`)
    - Hilary Hahn (szólóhegedű, szinkronizált partitúrával, 2013)
    - David Garrett (szólóhegedű, élő koncert, Milánó, 2015)
69. **Antonín Dvořák: h-moll csellóverseny, op. 104** (`src/data/works/dvorak-cello-concerto.ts`)
    - Anastasia Kobekina, Paavo Järvi és a Tonhalle-Orchester Zürich (Beethovenfest Bonn, 2023)
    - Marie-Elisabeth Hecker, Yakov Kreizberg és az Orchestre Philharmonique de Monte-Carlo (Hercegi Palota, Monaco, 2009)
70. **Szergej Rahmanyinov: 2. (c-moll) zongoraverseny, op. 18** (`src/data/works/rachmaninoff-piano-concerto-2.ts`)
    - Anna Fedorova, Martin Panteleev és a Nordwestdeutsche Philharmonie (Concertgebouw, Amszterdam, 2013)
    - Hayato Sumino, Alain Altinoglu és a hr-Sinfonieorchester (Rheingau Musik Festival, Wiesbaden, 2026)
71. **Hector Berlioz: Fantasztikus szimfónia (Symphonie fantastique), op. 14** (`src/data/works/berlioz-symphonie-fantastique.ts`)
    - Andrés Orozco-Estrada és a hr-Sinfonieorchester (Alte Oper Frankfurt, 2014)
    - Esa-Pekka Salonen és az NDR Elbphilharmonie Orchester (Elbphilharmonie Hamburg, 2022)
72. **Bedřich Smetana: Moldva (Vltava) a Hazám (Má vlast) ciklusból** (`src/data/works/smetana-moldau.ts`)
    - Semyon Bychkov és a Cseh Filharmonikus Zenekar (Rudolfinum, Prága, 2020)
    - Roland Böer és a Staatsphilharmonie Nürnberg (Klassik Open Air, Nürnberg, 2025)
73. **Gustav Holst: A bolygók (The Planets), op. 32** (`src/data/works/holst-planets.ts`)
    - Hugh Wolff, hr-Sinfonieorchester és Vokalensemble (Alte Oper Frankfurt, 2023)
    - Andrew Manze és az NDR Radiophilharmonie (Hannover Proms, 2022)
74. **John Williams: Star Wars-szvit (Csillagok háborúja szimfonikus szvit)** (`src/data/works/williams-star-wars-suite.ts`)
    - Salvatore Di Vittorio és a Teatro Massimo Zenekara (Palermo, 2023)
    - Bastien Stil és az Orchestre Philharmonique de Radio France (Párizs, ARTE Concert, 2025)
75. **Franz Schubert: A rémkirály (Erlkönig), op. 1, D. 328** (`src/data/works/schubert-erlkonig.ts`)
    - Matthias Goerne és Andreas Haefliger (harmonia mundi, 2011)
    - Konstantin Krimmel és Ammiel Bushakevitz (Alpha Classics, 2024)
76. **Franz Schubert: Téli utazás (Winterreise), op. 89, D. 911** (`src/data/works/schubert-winterreise.ts`)
    - Thomas Quasthoff és Daniel Barenboim (élő koncertfelvétel, 2005)
    - Dietrich Fischer-Dieskau és Gerald Moore (EMI / HMV stúdiófelvétel, Berlin, 1955)
77. **Frédéric Chopin: Három noktürn, op. 9 (b-moll, Esz-dúr, H-dúr)** (`src/data/works/chopin-nocturnes-op9.ts`)
    - Grzegorz Niemczuk (Varsó, élő koncertfelvétel, 2016)
    - Olga Gurevich, Aya Higuchi és Patrizia Prati (koncert-összeállítás, 2017)
78. **Antonín Dvořák: IX. (e-moll, „Az Újvilágból”) szimfónia, op. 95** (`src/data/works/dvorak-sym9.ts`)
    - Andrés Orozco-Estrada és a hr-Sinfonieorchester (Alte Oper Frankfurt, 2016)
    - Paavo Järvi és a Tonhalle-Orchester Zürich (Tonhalle Zürich, 2022)
79. **Erik Satie: Három Gymnopédie (Trois Gymnopédies)** (`src/data/works/satie-gymnopedies.ts`)
    - Thurzó Zoltán (kottával szinkronizált felvétel, 2020)
    - Reinbert de Leeuw (élő koncertfelvétel, 1982)
80. **Claude Debussy: Suite bergamasque (benne: Clair de lune / Holdfény)** (`src/data/works/debussy-suite-bergamasque.ts`)
    - Nikolai Lugansky (teljes Suite bergamasque, 2018)
    - Bruno Canino (szinkronizált partitúravideó, 2015)
81. **Claude Debussy: A tenger (La mer) - három szimfonikus vázlat** (`src/data/works/debussy-la-mer.ts`)
    - Bernard Haitink és a Royal Concertgebouw Orchestra (Amszterdam, 2006)
    - Alain Altinoglu és a hr-Sinfonieorchester (Alte Oper Frankfurt, 2021)

## 3. Technológiai stack, lokális futtatás és minőségi kapuk

### Technológiai stack

- **Keretrendszer és nyelv:** React 19, TypeScript 5.7 (`tsc -b`)
- **Build rendszer:** Vite 6 (`base: './'` beállítással a `vite.config.ts`-ben)
- **Ikonkészlet:** `lucide-react`
- **Opcionális felhős szinkron:** Firebase Web SDK v13 (Google Auth + Cloud Firestore `/users/{uid}`, szigorú `firestore.rules` védelemmel)
- **Tesztelés:** Vitest 3 (`jsdom` környezet, `@testing-library/react`, `@testing-library/user-event`, `@testing-library/jest-dom`, 33 tesztfájl, 237 teszt)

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

- **Helyi tárolás (`localStorage`) és opcionális Google-felhő (`zenei-szalon-csalad`):** Vendég módban a hallgatói profilok, meghallgatottként jelölt művek, utolsó lejátszási pozíciók, könyvjelzők, jegyzetek és egyéni kurátori időbélyegek kizárólag a böngészőben tárolódnak a `zenei-szalon:v1:state` kulcs alatt (amelyet a JSON export/import mentés is kezel), az `5. Hanglabor` felfedezési haladása és feloldott jelvényei a `zenei-szalon:v1:lab-progress` kulcs alatt, a kezdőlapi 3 lépéses útmutató elrejtett állapota pedig a `zenei-szalon:v1:guide-dismissed` kulcs alatt. Ha a jobb felső **Profil menüben** bejelentkezel Google-fiókkal, a rendszer veszteségmentesen összefésüli és a saját privát Firestore dokumentumodba (`/users/{uid}`, `firestore.rules` által kényszerített 12 kulcsos - 10 kötelező + 2 opcionális kedvencek - séma, e-mail PII nélkül) menti a meghallgatott és kedvenc műveket, kedvenc alapértelmezett előadásokat, lejátszási pozíciókat, témát, közérthető réteg állapotát és Hanglabor-haladást.
- **JSON export és import:** A Beállítások panelen a teljes helyi állapot egyetlen JSON fájlba exportálható biztonsági mentésként, majd egy másik böngészőben vagy eszközön visszaimportálható.
- **YouTube-beágyazás (YouTube Premium támogatás) és fallback mód:** A videók a normál `https://www.youtube.com` tartományról töltődnek be (**172 közvetlenül az alkalmazáson belül lejátszható** és mindössze **7 opcionális, 3. archív/bónusz C-felvétel** jogtulajdonosi korlátozással: Claudio Arrau Liszt autográf kézirattal, Igor Stravinsky 1960-as szerzői Sacre-felvétele, Szergej Rahmanyinov 1919-es szerzői felvétele, Natalie Dessay / Emmanuelle Haïm Monteverdi, Denis Matsuev / Kocsis Zoltán Liszt Totentanz, Sümegi Eszter budapesti Aida-koncertje, valamint Doráti Antal 1957-es nagyzenekari Brahms Magyar táncok felvétele; minden több felvételes műnél legalább 2 belső lejátszású verzió áll rendelkezésre), így a böngésződben aktív YouTube Premium-előfizetéses Google/Gmail munkamenettel (engedélyezett sütik mellett) reklámmentesen szól a zene. A 7 előre jelölt (`embedRestricted: true`) opcionális C-felvétel egységes **`Csak YouTube-on`** jelvénnyel és hiba-villanás nélkül, azonnal az R3 tartalék panelen (`EmbedFallbackPanel`) nyílik meg időbélyeges közvetlen YouTube-hivatkozással és kézi szinkron-időzítővel (`ManualSyncTimer`), valamint bármely váratlan lejátszási hiba (például YouTube Error 101 vagy 150) esetén is automatikusan ugyanez a tartalék mód lép életbe egyéni videóhivatkozás megadási lehetőséggel.
