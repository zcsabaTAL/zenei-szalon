export interface WorkGalleryItem {
  readonly path: string;
  readonly alt: string;
  readonly title: string;
  readonly caption: string;
  readonly credit: string;
  readonly sourceUrl: string;
  readonly objectPosition?: string;
}

export interface WorkVisualMedia {
  readonly coverPath: string;
  readonly coverAlt: string;
  readonly coverCaption: string;
  readonly coverCredit: string;
  readonly coverSourceUrl: string;
  readonly coverObjectPosition?: string;
  readonly galleryItem?: WorkGalleryItem;
}

export const WORK_VISUAL_MEDIA: Readonly<Record<string, WorkVisualMedia>> = {
  'bach-bwv582': {
    coverPath: './covers/bach-bwv582.jpg',
    coverAlt: 'Barokk templomi orgona homlokzata aranyozott sípokkal',
    coverCaption: 'Barokk templomi orgona homlokzata',
    coverCredit: 'CC BY-SA 4.0 · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Neunkirchen_am_Brand_Kirche_Orgel-20210411-RM-155230.jpg',
    coverObjectPosition: 'center 35%',
    galleryItem: {
      path: './media/thomaskirche-leipzig.jpg',
      alt: 'A lipcsei Tamás-templom épülete, Johann Sebastian Bach működésének fő helyszíne',
      title: 'A lipcsei Tamás-templom',
      caption: 'A lipcsei Tamás-templom, Bach működésének fő helyszíne',
      credit: 'Közkincs (Public domain) · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Leipzig_Thomaskirche.jpg',
      objectPosition: 'center 32%',
    },
  },
  'beethoven-sym7': {
    coverPath: './covers/beethoven-sym7.jpg',
    coverAlt: 'Beethoven VII. szimfóniájának autográf kézirat-részlete',
    coverCaption: 'Beethoven VII. szimfóniájának kézirat-részlete',
    coverCredit: 'CC BY-SA 4.0 · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Beethoven_7_manuscript.png',
    coverObjectPosition: 'center 42%',
    galleryItem: {
      path: './media/concert-timpani.jpg',
      alt: 'Koncert-üstdobok szimfonikus zenekarban',
      title: 'Koncert-üstdobok a szimfonikus térben',
      caption: 'Koncert-üstdobok, a szimfonikus ritmus motorja',
      credit: 'Közkincs (Public domain) · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:USAFE_Band_timpanist.jpg',
      objectPosition: 'center 35%',
    },
  },
  'bartok-sz106': {
    coverPath: './covers/bartok-sz106.jpg',
    coverAlt:
      'Csillagos éj (Vincent van Gogh, 1889): az éjszaka zenéje hangulati párhuzam',
    coverCaption:
      'Csillagos éj: az éjszaka zenéje hangulati párhuzam (Vincent van Gogh, 1889)',
    coverCredit: 'Közkincs (Public domain) · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Vincent_van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg',
    coverObjectPosition: 'center 38%',
    galleryItem: {
      path: './media/celesta-schiedmayer.jpg',
      alt: 'Schiedmayer cseleszta stúdiófelvételen',
      title: 'Schiedmayer cseleszta',
      caption: 'Schiedmayer cseleszta, a III. tétel csillogó éjszakai hangszíne',
      credit: 'CC BY-SA 4.0 · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Celesta_Schiedmayer_Studio.jpg',
      objectPosition: 'center 45%',
    },
  },
  'liszt-sonata-bminor': {
    coverPath: './covers/liszt-sonata-s178.jpg',
    coverAlt: 'Klasszikus bécsi Bösendorfer hangversenyzongora',
    coverCaption: 'Klasszikus bécsi Bösendorfer hangversenyzongora',
    coverCredit: 'Közkincs (Public domain) · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Bosendorfer_185.JPG',
    coverObjectPosition: 'center 52%',
  },
  'brahms-sym4': {
    coverPath: './covers/brahms-sym4.jpg',
    coverAlt: 'A bécsi Musikverein épülete és hangversenytermi homlokzata',
    coverCaption: 'A bécsi Musikverein épülete és hangversenytermi hagyománya',
    coverCredit: 'CC BY-SA 4.0 · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Wien_-_Haus_des_Wiener_Musikvereins_(2).JPG',
    coverObjectPosition: 'center 45%',
  },
  'mahler-sym5': {
    coverPath: './covers/mahler-sym5.jpg',
    coverAlt:
      'Vándor a ködtenger felett (Caspar David Friedrich, 1818): romantikus magasság és magány',
    coverCaption:
      'Vándor a ködtenger felett (Caspar David Friedrich, 1818): romantikus magasság és magány',
    coverCredit: 'Közkincs (Public domain) · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Caspar_David_Friedrich_-_Wanderer_above_the_Sea_of_Fog.jpeg',
    coverObjectPosition: 'center 26%',
  },
  'puccini-tosca': {
    coverPath: './covers/puccini-tosca.jpg',
    coverAlt:
      'A római Angyalvár (Castel Sant\'Angelo) esti fényben, a Tosca III. felvonásának helyszíne',
    coverCaption:
      'Róma, Angyalvár (Castel Sant\'Angelo): a Tosca III. felvonásának helyszíne',
    coverCredit: 'CC BY-SA 4.0 · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Roma_-_Castel_Sant%27Angelo_-_202209222015.jpg',
    coverObjectPosition: 'center 42%',
  },
  'dubrovay-fellini': {
    coverPath: './covers/dubrovay-fellini.jpg',
    coverAlt:
      'A budapesti Liszt Ferenc Zeneművészeti Egyetem felújított szecessziós homlokzata',
    coverCaption:
      'Liszt Ferenc Zeneművészeti Egyetem, Budapest: a magyar zongora- és zeneszerzőiskola otthona',
    coverCredit: 'CC BY-SA 3.0 · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Liszt_Ferenc_Zenem%C5%B1v%C3%A9szeti_Egyetem_2013-ban_fel%C3%BAj%C3%ADtott_homlokzata.JPG',
    coverObjectPosition: 'center 38%',
  },
  'vivaldi-four-seasons': {
    coverPath: './covers/vivaldi-four-seasons.jpg',
    coverAlt:
      'Canaletto: A velencei Canal Grande bejárata, Vivaldi szülővárosának 18. századi látképe',
    coverCaption:
      'Canaletto: A Canal Grande bejárata, Velence (18. századi városkép)',
    coverCredit: 'Közkincs (Public domain) · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Canaletto_-_The_Entrance_to_the_Grand_Canal,_Venice_-_Google_Art_Project.jpg',
    coverObjectPosition: 'center 45%',
  },
  'haydn-sym94': {
    coverPath: './covers/haydn-sym94.jpg',
    coverAlt:
      'A fertődi Esterházy-kastély (Eszterháza) légifotója, Haydn három évtizedes alkotói műhelye',
    coverCaption:
      'Fertődi Esterházy-kastély (Eszterháza): Haydn közel harminc évnyi udvari műhelye',
    coverCredit: 'CC BY-SA 4.0 · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Aerial_image_of_Esterh%C3%A1zy_Palace,_Fert%C5%91d_(view_from_the_southeast).jpg',
    coverObjectPosition: 'center 44%',
    galleryItem: {
      path: './media/concert-timpani.jpg',
      alt: 'Koncert-üstdobok szimfonikus zenekarban, a II. tétel híres meglepetésének hangszere',
      title: 'Koncert-üstdobok: az „Üstdob-szimfónia” kulcshangszere',
      caption: 'Üstdobok, a II. tétel híres meglepetésének hangszere',
      credit: 'Közkincs (Public domain) · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:USAFE_Band_timpanist.jpg',
      objectPosition: 'center 35%',
    },
  },
  'bach-bwv248': {
    coverPath: './covers/bach-bwv248.jpg',
    coverAlt:
      'Caravaggio: A pásztorok imádása, barokk karácsonyi festmény',
    coverCaption:
      'Caravaggio: A pásztorok imádása (1609)',
    coverCredit: 'Közkincs (Public domain) · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Caravaggio_-_Adorazione_dei_pastori.jpg',
    coverObjectPosition: 'center 25%',
    galleryItem: {
      path: './media/bwv248-autograph.jpg',
      alt: 'Johann Sebastian Bach Karácsonyi oratóriumának saját kezű autográf kézirata',
      title: 'A Karácsonyi oratórium autográf kézirata',
      caption: 'J. S. Bach Karácsonyi oratóriumának saját kezű kézirata (1734)',
      credit: 'Közkincs (Public domain) · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:BWV_248_Autograph.jpg',
      objectPosition: 'center 30%',
    },
  },
  'corelli-op6-8': {
    coverPath: './covers/corelli-op6-8.jpg',
    coverAlt:
      'Gerard van Honthorst: A pásztorok imádása (1622), barokk karácsonyi fényjáték',
    coverCaption:
      'Gerard van Honthorst: A pásztorok imádása (1622)',
    coverCredit: 'Közkincs (Public domain) · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Gerard_van_Honthorst_-_Adoration_of_the_Shepherds_(1622).jpg',
    coverObjectPosition: 'center 30%',
  },
  'stravinsky-sacre': {
    coverPath: './covers/stravinsky-sacre.jpg',
    coverAlt:
      'Nyikolaj Rerih díszletfestménye a Tavaszi áldozat 1913-as párizsi ősbemutatójához',
    coverCaption:
      'Nyikolaj Rerih: A Tavaszi áldozat díszletfestménye (1912 - 1913)',
    coverCredit: 'Közkincs (Public domain) · Nicholas Roerich · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Roerich_Rite_of_Spring.jpg',
    coverObjectPosition: 'center 42%',
  },
  'mussorgsky-pictures': {
    coverPath: './covers/mussorgsky-pictures.jpg',
    coverAlt:
      'Viktor Hartmann: A kijevi nagykapu építészeti terve (1869), Muszorgszkij fináléjának ihletője',
    coverCaption:
      'Viktor Hartmann: A kijevi nagykapu terve (1869)',
    coverCredit: 'Közkincs (Public domain) · Viktor Hartmann · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Hartmann_--_Plan_for_a_City_Gate.jpg',
    coverObjectPosition: 'center 36%',
  },
  'bach-bwv988': {
    coverPath: './covers/bach-bwv988.jpg',
    coverAlt:
      'Kétmanuálos történeti Ruckers-Taskin csembaló, a Goldberg-variációk 1741-es hangszervilága',
    coverCaption:
      'Kétmanuálos Ruckers-Taskin történeti csembaló',
    coverCredit: 'CC BY-SA 3.0 · Gérard Janot · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:ClavecinRuckers%26Taskin.JPG',
    coverObjectPosition: 'center 48%',
    galleryItem: {
      path: './media/bach-bwv988-aria-1741.jpg',
      alt: 'Johann Sebastian Bach Goldberg-variációk Ária tételének 1741-es első nyomtatott kiadása (BnF)',
      title: 'A Goldberg-variációk 1741-es első kiadása (Aria)',
      caption:
        'A nyitó Ária Balthasar Schmid 1741-es nürnbergi első kiadásában (Bibliothèque nationale de France)',
      credit: 'Közkincs (Public domain) · J. S. Bach / BnF · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Goldberg_Variations_-_Aria_-_1st_edition_(BnF).png',
      objectPosition: 'center 28%',
    },
  },
  'vaughan-williams-lark': {
    coverPath: './covers/vaughan-williams-lark.jpg',
    coverAlt:
      'John Constable: The Hay Wain (1821, National Gallery), az angol pasztorális táj klasszikus festménye',
    coverCaption: 'John Constable: The Hay Wain (1821, National Gallery)',
    coverCredit: 'Közkincs (Public domain) · John Constable · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:John_Constable_-_The_Hay_Wain_(1821)_-_National_Gallery.jpg',
    coverObjectPosition: 'center 55%',
  },
  'mozart-ave-verum': {
    coverPath: './covers/mozart-ave-verum.jpg',
    coverAlt:
      'Wolfgang Amadeus Mozart Ave verum corpus, K. 618 című motettájának 1791-es autográf kézirata',
    coverCaption:
      'W. A. Mozart: Ave verum corpus, K. 618 autográf kézirat (1791)',
    coverCredit: 'Közkincs (Public domain) · W. A. Mozart · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Ave_verum_corpus.png',
    coverObjectPosition: 'center 40%',
  },
  'richter-recomposed': {
    coverPath: './covers/richter-recomposed.jpg',
    coverAlt:
      'Claude Monet: San Giorgio Maggiore alkonyatkor (Velence), fény- és hangulatpárhuzam Max Richter Vivaldi-ciklusához',
    coverCaption:
      'Claude Monet: San Giorgio Maggiore alkonyatkor, Velence',
    coverCredit: 'CC0 (Public domain) · Claude Monet · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Amgueddfa_Cymru_-_San_Giorgio_Maggiore_yn_y_Gwyll_-_San_Giorgio_Maggiore,_Twilight_-_220983.jpeg',
    coverObjectPosition: 'center 48%',
  },
  'kodaly-galanta': {
    coverPath: './covers/kodaly-galanta.jpg',
    coverAlt:
      'A galántai reneszánsz Esterházy-kastély homlokzata, Kodály Zoltán gyermekkori városának emlékhelye',
    coverCaption: 'Galántai reneszánsz Esterházy-kastély (Galánta)',
    coverCredit: 'CC BY-SA 4.0 · Xmetov · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Galantsk%C3%BD_opevnen%C3%BD_ka%C5%A1tie%C4%BE_II_(rt-008).JPG',
    coverObjectPosition: 'center 44%',
  },
  'kodaly-hary-janos': {
    coverPath: './covers/kodaly-hary-janos.jpg',
    coverAlt:
      'Koncertcimbalom verőkkel, a Háry János szvit jellegzetes magyar szólóhangszere',
    coverCaption:
      'Koncertcimbalom, a Háry János szvit ikonikus magyar hangszíne',
    coverCredit: 'CC BY-SA 3.0 · Xylosmygame · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Cimbalom_(from_Emil_Richards_Collection).jpg',
    coverObjectPosition: 'center 48%',
  },
  'leontovych-carol': {
    coverPath: './covers/leontovych-carol.jpg',
    coverAlt:
      'Hendrick Avercamp: Téli táj korcsolyázókkal, téli ünnepi hangulatkép a Carol of the Bells (Scsedrik) kórushoz',
    coverCaption: 'Hendrick Avercamp: Téli táj korcsolyázókkal (1608)',
    coverCredit: 'Közkincs (Public domain) · Hendrick Avercamp · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Hendrick_Avercamp_-_Winterlandschap_met_ijsvermaak.jpg',
    coverObjectPosition: 'center 45%',
  },
  'tchaikovsky-nutcracker': {
    coverPath: './covers/tchaikovsky-nutcracker.jpg',
    coverAlt:
      'A diótörő 1892-es ősbemutatójának színpadi fényképe a szentpétervári Mariinszkij Színházban',
    coverCaption:
      'A diótörő 1892-es ősbemutatója a szentpétervári Mariinszkij Színházban',
    coverCredit: 'Közkincs (Public domain) · Mariinszkij Színház · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Nutcracker1892.jpg',
    coverObjectPosition: 'center 35%',
  },
  'handel-messiah': {
    coverPath: './covers/handel-messiah.jpg',
    coverAlt:
      'Georg Friedrich Händel Messiás (HWV 56) című oratóriumának 1741-es saját kezű autográf címlapja',
    coverCaption: 'G. F. Händel: Messiás, 1741-es autográf címlap',
    coverCredit: 'Közkincs (Public domain) · G. F. Händel · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Messiah-titlepage.jpg',
    coverObjectPosition: 'center 38%',
  },
  'gruber-silent-night': {
    coverPath: './covers/gruber-silent-night.jpg',
    coverAlt:
      'A Csendes éj-kápolna az ausztriai Oberndorf bei Salzburgban, az 1818-as bemutató emlékhelyén',
    coverCaption: 'A Csendes éj-kápolna Oberndorf bei Salzburgban',
    coverCredit: 'CC BY-SA 3.0 · Wikimedia Commons',
    coverSourceUrl: 'https://commons.wikimedia.org/wiki/File:Chapel2.jpg',
    coverObjectPosition: 'center 42%',
  },
  'handel-messiah-part1': {
    coverPath: './covers/handel-messiah-part1.jpg',
    coverAlt:
      'Correggio: Szent éjszaka (A pásztorok imádása), festmény Händel Messiás I. részének karácsonyi ívéhez',
    coverCaption: 'Correggio: Szent éjszaka (A pásztorok imádása)',
    coverCredit: 'Közkincs (Public domain) · Correggio · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Correggio_-_The_Holy_Night_-_Google_Art_Project.jpg',
    coverObjectPosition: 'center 35%',
  },
  'telemann-trumpet-d': {
    coverPath: './covers/telemann-trumpet-d.jpg',
    coverAlt:
      'Történeti barokk natúrtrombita és kürt a berlini Musikinstrumenten-Museum gyűjteményében',
    coverCaption: 'Barokk trombita és kürt (Berlin, Musikinstrumenten-Museum)',
    coverCredit: 'CC BY 3.0 · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Baroque_trumpet_and_horn_Berlin.jpg',
    coverObjectPosition: 'center 48%',
  },
  'telemann-hirten': {
    coverPath: './covers/telemann-hirten.jpg',
    coverAlt:
      'Caravaggio: A pásztorok imádása, barokk karácsonyi festmény Telemann 1759-es pásztorkantátájához',
    coverCaption: 'Caravaggio: A pásztorok imádása',
    coverCredit: 'Közkincs (Public domain) · Caravaggio · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Caravaggio_-_Adorazione_dei_pastori.jpg',
    coverObjectPosition: 'center 25%',
  },
  'bach-bwv243': {
    coverPath: './covers/bach-bwv243.jpg',
    coverAlt:
      'A lipcsei Tamás-templom (Thomaskirche), Johann Sebastian Bach D-dúr Magnificatjának történelmi helyszíne',
    coverCaption: 'A lipcsei Tamás-templom (Thomaskirche)',
    coverCredit: 'Közkincs (Public domain) · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Leipzig_Thomaskirche.jpg',
    coverObjectPosition: 'center 34%',
  },
  'bach-bwv140': {
    coverPath: './covers/bach-bwv140.jpg',
    coverAlt:
      'William Blake: Az okos és a balga szüzek (1826), festmény Bach Wachet auf, ruft uns die Stimme kantátájához',
    coverCaption: 'William Blake: Az okos és a balga szüzek (1826)',
    coverCredit: 'Közkincs (Public domain) · William Blake · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Blake_Wise_And_Foolish_Virgins_1826.jpg',
    coverObjectPosition: 'center 38%',
  },
  'adam-o-holy-night': {
    coverPath: './covers/adam-o-holy-night.jpg',
    coverAlt:
      'Vincent van Gogh: Csillagos éj (1889), éjszakai fény- és hangulatkép Adolphe Adam O Holy Night énekéhez',
    coverCaption: 'Vincent van Gogh: Csillagos éj (1889)',
    coverCredit: 'Közkincs (Public domain) · Vincent van Gogh · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Vincent_van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg',
    coverObjectPosition: 'center 38%',
  },
};

export function getWorkVisualMedia(workId: string): WorkVisualMedia | null {
  return WORK_VISUAL_MEDIA[workId] ?? null;
}
