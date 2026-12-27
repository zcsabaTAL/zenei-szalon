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
    galleryItem: {
      path: './media/liszt-weimar-house.jpg',
      alt: 'A weimari Liszt-ház (Liszthaus) homlokzata, Liszt Ferenc egykori otthona',
      title: 'A weimari Liszt-ház (Liszthaus)',
      caption:
        'Liszt Ferenc egykori weimari otthona (1869 - 1886), a weimari műhely emlékhelye',
      credit: 'CC BY-SA 3.0 · Lucas Friese · Wikimedia Commons',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Liszthaus_Weimar.jpg',
      objectPosition: 'center 42%',
    },
  },
  'brahms-sym4': {
    coverPath: './covers/brahms-sym4.jpg',
    coverAlt: 'A bécsi Musikverein épülete és hangversenytermi homlokzata',
    coverCaption: 'A bécsi Musikverein épülete és hangversenytermi hagyománya',
    coverCredit: 'CC BY-SA 4.0 · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Wien_-_Haus_des_Wiener_Musikvereins_(2).JPG',
    coverObjectPosition: 'center 45%',
    galleryItem: {
      path: './media/meiningen-court-theatre.jpg',
      alt: 'A meiningeni Udvari Színház homlokzata, Brahms IV. szimfóniája ősbemutatójának helyszíne',
      title: 'A meiningeni Udvari Színház',
      caption:
        'A meiningeni Udvari Színház, ahol Brahms 1885. október 25-én vezényelte a IV. szimfónia ősbemutatóját',
      credit: 'CC BY-SA 4.0 · foto-ed · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Das_Meininger_Theater_-_Fassade.jpg',
      objectPosition: 'center 40%',
    },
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
    galleryItem: {
      path: './media/musikverein-vienna.jpg',
      alt: 'A bécsi Musikverein hangversenypalotája külső nézetben',
      title: 'A bécsi Musikverein hangversenypalotája',
      caption:
        'A bécsi Musikverein, Mahler bécsi szimfonikus világának központi hangversenyterme',
      credit: 'CC BY-SA 4.0 · C.Stadler/Bwag · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Wien_-_Haus_des_Wiener_Musikvereins_(1).JPG',
      objectPosition: 'center 42%',
    },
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
    galleryItem: {
      path: './media/tosca-1900-poster.jpg',
      alt: 'Adolfo Hohenstein 1899-1900-as Ricordi-bemutatóplakátja Giacomo Puccini Tosca operájához',
      title: 'A Tosca eredeti 1899-1900-as bemutatóplakátja',
      caption:
        'Adolfo Hohenstein ikonikus Ricordi-plakátja a Tosca 1900-as római ősbemutatójához',
      credit:
        'Közkincs (Public domain) · Adolfo Hohenstein · Wikimedia Commons',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Tosca_(1899).jpg',
      objectPosition: 'center 25%',
    },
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
    galleryItem: {
      path: './media/budapest-opera-house.jpg',
      alt: 'A budapesti Magyar Állami Operaház esti fényben kivilágított neoreneszánsz homlokzata',
      title: 'A budapesti Magyar Állami Operaház',
      caption:
        'A Magyar Állami Operaház, a kortárs magyar szimfonikus és színpadi zenei élet központja',
      credit: 'CC BY-SA 3.0 · Snóbli Iván · Wikimedia Commons',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Opera_blue.jpg',
      objectPosition: 'center 40%',
    },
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
    galleryItem: {
      path: './media/venice-ospedale-pieta.jpg',
      alt: 'A velencei Santa Maria della Pietà templom homlokzata a Riva degli Schiavonin',
      title: 'Santa Maria della Pietà, Velence',
      caption:
        'A velencei Pietà templom, ahol Vivaldi közel négy évtizeden át tanított és zenélt',
      credit: 'CC BY-SA 4.0 · Didier Descouens · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Chiesa_della_Piet%C3%A0_Venezia.jpg',
      objectPosition: 'center 38%',
    },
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
    galleryItem: {
      path: './media/palazzo-cancelleria-roma.jpg',
      alt: 'A római Palazzo della Cancelleria reneszánsz palotahomlokzata',
      title: 'Palazzo della Cancelleria, Róma',
      caption:
        'Ottoboni bíboros római palotája, ahol Corelli legendás vonószenekara a karácsonyi koncertet játszotta',
      credit: 'Közkincs (Public domain) · Lalupa · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Parione_-_palazzo_Riario_o_Cancelleria_nuova_1628.JPG',
      objectPosition: 'center 44%',
    },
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
    galleryItem: {
      path: './media/theatre-champs-elysees.jpg',
      alt: 'A párizsi Théâtre des Champs-Élysées art deco homlokzata',
      title: 'Théâtre des Champs-Élysées, Párizs',
      caption:
        'A párizsi Théâtre des Champs-Élysées homlokzata, a Tavaszi áldozat 1913. május 29-i botrányos ősbemutatójának helyszíne',
      credit: 'CC BY 3.0 · Coldcreation · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Th%C3%A9%C3%A2tre_des_Champs-%C3%89lys%C3%A9es,_21_April_2013.jpg',
      objectPosition: 'center 38%',
    },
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
    galleryItem: {
      path: './media/hartmann-artwork.jpg',
      alt: 'Viktor Hartmann orosz építész és festő portréja',
      title: 'Viktor Hartmann (1834 - 1873) arcképe',
      caption:
        'Viktor Hartmann orosz építész és festő, akinek 1874-es szentpétervári emlékkiállítása Muszorgszkij ciklusát ihlette',
      credit: 'Közkincs (Public domain) · Wikimedia Commons',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Viktor_Gartman.jpg',
      objectPosition: 'center 22%',
    },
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
    galleryItem: {
      path: './media/skylark-england.jpg',
      alt: 'Mezei pacsirta (Alauda arvensis) természetes környezetben',
      title: 'Mezei pacsirta (Alauda arvensis)',
      caption:
        'A magasba szálló mezei pacsirta, amely George Meredith versét és Vaughan Williams szólóhegedű-kadenciáit ihlette',
      credit: 'CC BY-SA 3.0 · Ken Billington · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Skylark_(Alauda_arvensis)_(14).JPG',
      objectPosition: 'center 35%',
    },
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
    galleryItem: {
      path: './media/baden-st-stephan.jpg',
      alt: 'A Szent István-plébániatemplom Baden bei Wienben',
      title: 'Szent István-plébániatemplom, Baden bei Wien',
      caption:
        'A badeni plébániatemplom, ahol Mozart 1791 júniusában Anton Stoll kórusa számára megírta az Ave verum corpust',
      credit: 'CC BY-SA 4.0 · C.Stadler/Bwag · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Baden_bei_Wien_-_Stadtpfarrkirche.JPG',
      objectPosition: 'center 38%',
    },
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
    galleryItem: {
      path: './media/venice-ospedale-pieta.jpg',
      alt: 'A velencei Santa Maria della Pietà templom homlokzata, Vivaldi eredeti működési helye',
      title: 'A velencei Pietà: Vivaldi eredeti forrása',
      caption:
        'A velencei Santa Maria della Pietà templom, amelynek 1725-ös Vivaldi-motívumait Max Richter 2012-ben újrakomponálta',
      credit: 'CC BY-SA 4.0 · Didier Descouens · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Chiesa_della_Piet%C3%A0_Venezia.jpg',
      objectPosition: 'center 38%',
    },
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
    galleryItem: {
      path: './media/zeneakademia-budapest.jpg',
      alt: 'A budapesti Liszt Ferenc Zeneművészeti Egyetem felújított szecessziós homlokzata',
      title: 'Liszt Ferenc Zeneművészeti Egyetem, Budapest',
      caption:
        'A budapesti Zeneakadémia, ahol Kodály Zoltán évtizedeken át formálta a magyar zeneszerző- és karmesteriskolát',
      credit: 'CC BY-SA 3.0 · Thaler · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Liszt_Ferenc_Zenem%C5%B1v%C3%A9szeti_Egyetem_2013-ban_fel%C3%BAj%C3%ADtott_homlokzata.JPG',
      objectPosition: 'center 36%',
    },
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
    galleryItem: {
      path: './media/budapest-opera-house.jpg',
      alt: 'A budapesti Magyar Állami Operaház esti fényben, Kodály Háry János daljátéka ősbemutatójának helyszíne',
      title: 'A budapesti Magyar Állami Operaház',
      caption:
        'A budapesti Operaház, ahol 1926. október 16-án bemutatták Kodály Háry János daljátékát',
      credit: 'CC BY-SA 3.0 · Snóbli Iván · Wikimedia Commons',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Opera_blue.jpg',
      objectPosition: 'center 40%',
    },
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
    galleryItem: {
      path: './media/carnegie-hall-ny.jpg',
      alt: 'A New York-i Carnegie Hall téglahomlokzata',
      title: 'Carnegie Hall, New York',
      caption:
        'A New York-i Carnegie Hall, ahol 1922. október 5-én az Ukrán Nemzeti Kórus világhírűvé tette Leontovych Scsedrikjét',
      credit: 'CC BY 2.0 · Ajay Suresh · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Carnegie_Hall_-_Full_(48155558466).jpg',
      objectPosition: 'center 38%',
    },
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
    galleryItem: {
      path: './media/mariinsky-theatre-st-petersburg.jpg',
      alt: 'A szentpétervári Mariinszkij Színház történelmi homlokzata',
      title: 'A szentpétervári Mariinszkij Színház',
      caption:
        'A Mariinszkij Színház homlokzata, ahol 1892. december 18-án felcsendült A diótörő ősbemutatója',
      credit: 'CC BY-SA 4.0 · Nikolai Bulykin · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:%D0%A1%D0%B0%D0%BD%D0%BA%D1%82-%D0%9F%D0%B5%D1%82%D0%B5%D1%80%D0%B1%D1%83%D1%80%D0%B3,_%D0%9C%D0%B0%D1%80%D0%B8%D0%B8%D0%BD%D1%81%D0%BA%D0%B8%D0%B9_%D1%82%D0%B5%D0%B0%D1%82%D1%80,_%D1%84%D0%B0%D1%81%D0%B0%D0%B4_(edited_version).jpg',
      objectPosition: 'center 42%',
    },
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
    galleryItem: {
      path: './media/foundling-hospital-london.jpg',
      alt: 'A londoni Foundling Hospital 18. századi madártávlati rézmetszete',
      title: 'A londoni Foundling Hospital (18. századi rézmetszet)',
      caption:
        'A londoni Foundling Hospital, ahol Händel 1750-től évente jótékonysági Messiás-előadásokat vezényelt',
      credit: 'CC BY 4.0 · Wellcome Collection · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:The_Foundling_Hospital,_Holborn,_London;_a_bird%27s-eye_view_o_Wellcome_V0013461.jpg',
      objectPosition: 'center 45%',
    },
  },
  'gruber-silent-night': {
    coverPath: './covers/gruber-silent-night.jpg',
    coverAlt:
      'A Csendes éj-kápolna az ausztriai Oberndorf bei Salzburgban, az 1818-as bemutató emlékhelyén',
    coverCaption: 'A Csendes éj-kápolna Oberndorf bei Salzburgban',
    coverCredit: 'CC BY-SA 3.0 · Wikimedia Commons',
    coverSourceUrl: 'https://commons.wikimedia.org/wiki/File:Chapel2.jpg',
    coverObjectPosition: 'center 42%',
    galleryItem: {
      path: './media/salzburg-cathedral.jpg',
      alt: 'A salzburgi dóm barokk homlokzata és tornyai',
      title: 'A salzburgi dóm homlokzata',
      caption:
        'A salzburgi dóm és egyházzenei öröksége, amelynek vonzáskörében Joseph Mohr és Franz Xaver Gruber 1818-ban megalkotta a Csendes éjt',
      credit: 'CC BY-SA 3.0 · Bede735c · Wikimedia Commons',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Salzburg_Cathedral_1.jpg',
      objectPosition: 'center 35%',
    },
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
    galleryItem: {
      path: './media/handel-messiah-autograph.jpg',
      alt: 'Georg Friedrich Händel Messiás (HWV 56) 1741-es saját kezű kéziratának címlapja',
      title: 'A Messiás 1741-es autográf címlapja',
      caption:
        'Georg Friedrich Händel saját kezű Messiás-kéziratának címlapja, amelyet 24 nap alatt komponált meg 1741 nyarán',
      credit: 'Közkincs (Public domain) · G. F. Händel · Wikimedia Commons',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Messiah-titlepage.jpg',
      objectPosition: 'center 38%',
    },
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
    galleryItem: {
      path: './media/hamburg-st-michaelis.jpg',
      alt: 'A hamburgi Szent Mihály-templom (St. Michaelis) barokk tornya a kikötő felől',
      title: 'A hamburgi Szent Mihály-templom (St. Michaelis)',
      caption:
        'Hamburg barokk templomtornya: Telemann 1721-től 46 éven át irányította a város öt főtemplomának zenéjét',
      credit: 'CC BY-SA 3.0 · Heidas · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Hamburg-Michaeliskirche-Hafen.jpg',
      objectPosition: 'center 35%',
    },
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
    galleryItem: {
      path: './media/hamburg-st-michaelis.jpg',
      alt: 'A hamburgi Szent Mihály-templom barokk tornya, Telemann egyházzenei működésének központja',
      title: 'Hamburg barokk egyházzenei központja (St. Michaelis)',
      caption:
        'Telemann 1759-ben Hamburgban, idős kori kísérletező kedvének csúcsán írta meg Die Hirten an der Krippe karácsonyi kantátáját',
      credit: 'CC BY-SA 3.0 · Heidas · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Hamburg-Michaeliskirche-Hafen.jpg',
      objectPosition: 'center 35%',
    },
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
    galleryItem: {
      path: './media/bach-magnificat-autograph.jpg',
      alt: 'Johann Sebastian Bach D-dúr Magnificat (BWV 243) nyitókórusának autográf kézirata',
      title: 'A D-dúr Magnificat (BWV 243) autográf kézirata',
      caption:
        'Johann Sebastian Bach saját kezű kézirata az ötszólamú nyitókórusból (Lipcse, 1733 körül)',
      credit: 'Közkincs (Public domain) · J. S. Bach · Wikimedia Commons',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:BWV243-coro.jpg',
      objectPosition: 'center 32%',
    },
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
    galleryItem: {
      path: './media/thomaskirche-leipzig.jpg',
      alt: 'A lipcsei Tamás-templom épülete, a Wachet auf kantáta 1731-es bemutatójának helyszíne',
      title: 'A lipcsei Tamás-templom (Thomaskirche)',
      caption:
        'A lipcsei Tamás-templom, ahol 1731. november 25-én (Szentháromság utáni 27. vasárnap) bemutatták a Wachet auf kantátát',
      credit: 'Közkincs (Public domain) · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Leipzig_Thomaskirche.jpg',
      objectPosition: 'center 32%',
    },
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
    galleryItem: {
      path: './media/palais-garnier-paris.jpg',
      alt: 'A párizsi Palais Garnier operaház díszes főhomlokzata',
      title: 'A párizsi Opéra hagyománya (Palais Garnier)',
      caption:
        'A párizsi operavilág, amelynek ünnepelt mestereként Adolphe Adam 1847-ben megírta a Cantique de Noël (O Holy Night) himnikus dallamát',
      credit: 'CC BY 2.0 · Peter Rivera · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Paris_Opera_full_frontal_architecture,_May_2009.jpg',
      objectPosition: 'center 40%',
    },
  },
  'ravel-bolero': {
    coverPath: './covers/ravel-bolero.jpg',
    coverAlt:
      'Ida Rubinstein táncművész archív portréja (1922), aki megrendelte és 1928-ban bemutatta Maurice Ravel Boléróját',
    coverCaption:
      'Ida Rubinstein (1922): a Boléro megrendelője és az 1928-as ősbemutató főszereplője',
    coverCredit: 'Közkincs (Public domain) · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Ida_Rubinstein_1922c.jpg',
    coverObjectPosition: 'center 22%',
    galleryItem: {
      path: './media/palais-garnier-paris.jpg',
      alt: 'A párizsi Palais Garnier operaház díszes főhomlokzata, a Boléro 1928-as ősbemutatójának helyszíne',
      title: 'Palais Garnier, Párizs (1928-as ősbemutató)',
      caption:
        'A párizsi Palais Garnier, ahol 1928. november 22-én bemutatták Ravel Boléróját Bronisława Niżyńska koreográfiájával',
      credit: 'CC BY 2.0 · Peter Rivera · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Paris_Opera_full_frontal_architecture,_May_2009.jpg',
      objectPosition: 'center 40%',
    },
  },
  'prokofiev-romeo-juliet': {
    coverPath: './covers/prokofiev-romeo-juliet.jpg',
    coverAlt:
      'Ford Madox Brown: Rómeó és Júlia (festmény), a veronai szerelmi tragédia romantikus ábrázolása',
    coverCaption:
      'Ford Madox Brown: Rómeó és Júlia (Shakespeare veronai tragédiájának festészeti ábrázolása)',
    coverCredit: 'Közkincs (Public domain) · Ford Madox Brown · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Romeo_and_juliet_brown.jpg',
    coverObjectPosition: 'center 24%',
    galleryItem: {
      path: './media/verona-italy.jpg',
      alt: 'Verona történelmi belvárosának napfényes látképe Olaszországban',
      title: 'Verona történelmi látképe',
      caption:
        'Verona, Shakespeare és Prokofjev Rómeó és Júlia tragédiájának és a Capulet-bál Lovagok táncának helyszíne',
      credit: 'CC0 · Hoppend · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Verona_cityscape_sunny.jpg',
      objectPosition: 'center 42%',
    },
  },
  'wagner-tristan': {
    coverPath: './covers/wagner-tristan.jpg',
    coverAlt:
      'Ludwig és Malwine Schnorr von Carolsfeld az 1865-ös müncheni Trisztán és Izolda ősbemutató jelmezében (Josef Albert fotója)',
    coverCaption:
      'Ludwig és Malwine Schnorr von Carolsfeld a Trisztán és Izolda 1865-ös ősbemutatóján (Josef Albert)',
    coverCredit: 'Közkincs (Public domain) · Josef Albert · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Joseph_Albert_-_Ludwig_und_Malwine_Schnorr_von_Carolsfeld_-_Tristan_und_Isolde,_1865f.jpg',
    coverObjectPosition: 'center 22%',
    galleryItem: {
      path: './media/bayreuth-festspielhaus.jpg',
      alt: 'A bayreuthi Festspielhaus épülete, Richard Wagner saját ünnepi operaháza',
      title: 'Bayreuthi Festspielhaus',
      caption:
        'A bayreuthi Ünnepi Játékok Háza, Wagner összművészeti örökségének és Trisztán-előadásainak otthona',
      credit: 'CC BY-SA 2.5 · Rico Neitzel · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Bayreuth_Festspielhaus_2006-07-16.jpg',
      objectPosition: 'center 38%',
    },
  },
  'strauss-zarathustra': {
    coverPath: './covers/strauss-zarathustra.jpg',
    coverAlt:
      'Ragyogó napfelkelte a tengerpart felett, Richard Strauss Imígyen szóla Zarathustra nyitó Napkelte-fanfárjának hangulatképe',
    coverCaption:
      'Napfelkelte a horizont felett: a Zarathustra C-dúr felhangsoros nyitó fanfárjának képi párhuzama',
    coverCredit: 'CC BY 2.5 · Nick Harris · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Spring_Lake,_New_Jersey_Beach_at_Sunrise.jpg',
    coverObjectPosition: 'center 45%',
    galleryItem: {
      path: './media/alte-oper-frankfurt.jpg',
      alt: 'A frankfurti Alte Oper impozáns homlokzata, Richard Strauss 1896-os Zarathustra-ősbemutatójának városa',
      title: 'Alte Oper, Frankfurt am Main',
      caption:
        'Frankfurt am Main koncertéletének szimbóluma: Richard Strauss 1896. november 27-én ebben a városban vezényelte a Zarathustra ősbemutatóját',
      credit: 'CC BY-SA 3.0 de · Thomas Wolf · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Alte_Oper_Frankfurt_2019.jpg',
      objectPosition: 'center 38%',
    },
  },
  'zimmer-interstellar': {
    coverPath: './covers/zimmer-interstellar.jpg',
    coverAlt:
      'A Tejút csillagos égboltja lézeres csillagászati megfigyeléssel a Paranal Obszervatórium felett (ESO/Y. Beletsky)',
    coverCaption:
      'A Tejút és a mélyűr látképe a Paranal Obszervatóriumból: Hans Zimmer Interstellar szvitjének kozmikus tere',
    coverCredit: 'CC BY 4.0 · ESO/Y. Beletsky · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:ESO-VLT-Laser-phot-33a-07.jpg',
    coverObjectPosition: 'center 42%',
    galleryItem: {
      path: './media/salisbury-cathedral-organ.jpg',
      alt: 'A salisburyi katedrális gótikus keleti homlokzata, az Interstellar szólóorgona-felvétel helyszíne',
      title: 'Salisburyi Katedrális (Father Willis orgona)',
      caption:
        'A salisburyi katedrális, amelynek 1877-es Father Willis orgonáján Richard McVeigh tolmácsolja az Interstellar szvitet',
      credit: 'CC BY-SA 4.0 · Antony McCallum · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:SalisburyCathedral-wyrdlight-EastExt.jpg',
      objectPosition: 'center 36%',
    },
  },
  'rachmaninoff-op3-2': {
    coverPath: './covers/rachmaninoff-op3-2.jpg',
    coverAlt:
      'A moszkvai Kreml tornyai és aranykupolái, Rahmanyinov cisz-moll prelűdje harangzúgásának történelmi hangulatképe',
    coverCaption:
      'A moszkvai Kreml tornyai és harangjai: Rahmanyinov 1892-es cisz-moll prelűdjének orosz akusztikai világa',
    coverCredit: 'CC BY 2.0 · Pavel Kazachkov · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Moscow_Kremlin_(8281675670).jpg',
    coverObjectPosition: 'center 40%',
    galleryItem: {
      path: './media/bolshoi-theatre-moscow.jpg',
      alt: 'A moszkvai Bolsoj Színház klasszicista oszlopos főhomlokzata',
      title: 'A moszkvai Bolsoj Színház',
      caption:
        'A moszkvai Bolsoj Színház, ahol Rahmanyinov 1904 és 1906 között karmesterként is formálta Moszkva zenei életét',
      credit: 'CC BY 4.0 · Юрий Д.К. · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Bolshoi_Theatre_-_Moscow_-_2024-8.jpg',
      objectPosition: 'center 38%',
    },
  },
  'hurrian-hymn-h6': {
    coverPath: './covers/hurrian-hymn-h6.jpg',
    coverAlt:
      'A királynő arany lírája az uri királysírokból (Kr. e. 2500 körül, Iraki Nemzeti Múzeum)',
    coverCaption:
      'Az uri királyi arany líra (Kr. e. 2500 körül): a mezopotámiai és ugariti kísérőhangszer ősi típusa',
    coverCredit:
      'CC BY-SA 4.0 · Osama Shukir Muhammed Amin FRCP(Glasg) · Wikimedia Commons',
    coverSourceUrl:
      "https://commons.wikimedia.org/wiki/File:The_Queen's_gold_lyre_from_the_Royal_Cemetery_at_Ur._C._2500_BCE._Iraq_Museum.jpg",
    coverObjectPosition: 'center 36%',
    galleryItem: {
      path: './media/hurrian-hymn-h6-gallery.jpg',
      alt: 'Az ősi Ugarit (Rász Samra) királyi palotájának és boltíves kőépületeinek régészeti romjai Szíriában',
      title: 'Ugarit (Rász Samra) régészeti lelőhelye',
      caption:
        'Az ókori Ugarit királyi palotakomplexuma, ahol az RS 15.30+15.49+17.387 ékírásos zenei agyagtábla előkerült',
      credit: 'CC BY 3.0 · Disdero · Wikimedia Commons',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ugarit_Corbel.jpg',
      objectPosition: 'center 42%',
    },
  },
  'greco-roman-seikilos-mesomedes': {
    coverPath: './covers/greco-roman-seikilos-mesomedes.jpg',
    coverAlt:
      'Szeikilosz márvány síroszlopa a világ legrégebbi fennmaradt teljes görög kottás dalával (Kr. u. 1 - 2. század, Dán Nemzeti Múzeum)',
    coverCaption:
      'Szeikilosz sírfelirata (Tralleisz, Kr. u. 1 - 2. sz.): görög betűkotta és ritmusjelek kőbe vésve',
    coverCredit: 'CC BY-SA 4.0 · Artem.G · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Seikilos_epitaph_04.jpg',
    coverObjectPosition: 'center 38%',
    galleryItem: {
      path: './media/greco-roman-seikilos-mesomedes-gallery.jpg',
      alt: 'Krétai Meszomédész himnuszainak görög hangszeres-vokális betűkottás kéziratlapja',
      title: 'Meszomédész himnuszainak kottaképe',
      caption:
        'Hadrianus császár krétai udvari költője, Meszomédész himnuszainak (a Múzsához, Hélioszhoz és Nemesziszhez) kéziratos hagyománya',
      credit: 'Közkincs (Public Domain) · Dimitri1cantemir · Wikimedia Commons',
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Mesomede's_Hymns.jpg",
      objectPosition: 'center 40%',
    },
  },
  'hildegard-o-ignis': {
    coverPath: './covers/hildegard-o-ignis.jpg',
    coverAlt:
      'Bingeni Szent Hildegárd középkori miniatúrája, amint isteni sugallatra jegyzi fel látomásait (Liber Scivias kódex)',
    coverCaption:
      'Bingeni Szent Hildegárd (1098 - 1179) középkori ábrázolása látomásainak lejegyzése közben',
    coverCredit: 'Közkincs (Public Domain) · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Hildegard_von_Bingen.jpg',
    coverObjectPosition: 'center 34%',
    galleryItem: {
      path: './media/hildegard-o-ignis-gallery.jpg',
      alt: 'Angyali karok körkörös középkori kódexminiatúrája Bingeni Szent Hildegárd látomásos művéből',
      title: 'Angyali hierarchia (Hildegárd-kódex)',
      caption:
        'A Scivias-kódex ragyogó középkori miniatúrája: a mennyei harmónia és az O ignis Spiritus Paracliti látomásos tere',
      credit: 'Közkincs (Public Domain) · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:07angels-hildegard_von_bingen.jpg',
      objectPosition: 'center 40%',
    },
  },
  'perotin-viderunt-omnes': {
    coverPath: './covers/perotin-viderunt-omnes.jpg',
    coverAlt:
      'A párizsi Notre-Dame székesegyház gótikus nyugati homlokzata, a korai többszólamú iskola szülőhelye',
    coverCaption:
      'A párizsi Notre-Dame katedrális, ahol 1198 karácsonyán Pérotin négyszólamú Viderunt omnes organuma felhangzott',
    coverCredit: 'CC0 · Ali Sabbagh · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Notre-Dame_de_Paris%2C_4_October_2017.jpg',
    coverObjectPosition: 'center 36%',
    galleryItem: {
      path: './media/perotin-viderunt-omnes-gallery.jpg',
      alt: 'Pérotin középkori többszólamú organum-kéziratának (Alleluia nativitas) kottalapja',
      title: 'Notre-Dame organum-kéziratlap (Pérotin)',
      caption:
        'A Notre-Dame iskola modális ritmusú organum-kottázása a 13. századi kéziratos hagyományban',
      credit: 'Közkincs (Public Domain) · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Perotin_-_Alleluia_nativitas.jpg',
      objectPosition: 'center 42%',
    },
  },
  'alfonso-cantigas': {
    coverPath: './covers/alfonso-cantigas.jpg',
    coverAlt:
      'Középkori anafil trombitások kottával együtt ábrázolva X. Bölcs Alfonz Cantigas de Santa Maria kódexéből',
    coverCaption:
      'Zenészek és menzurális kottasorok X. Bölcs Alfonz kasztíliai udvarának Cantigas de Santa Maria kódexéből',
    coverCredit:
      'Közkincs (Public Domain) · X. Bölcs Alfonz udvari műhelye (1251 - 1284) · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Anafil_players%2C_Cantigas_de_Santa_Maria%2C_Bl-2_286R_cropped_with_music.jpg',
    coverObjectPosition: 'center 38%',
    galleryItem: {
      path: './media/alfonso-cantigas-gallery.jpg',
      alt: 'X. Bölcs Alfonz kasztíliai király diktálja a Cantigas de Santa Maria énekeit udvari írnokainak és muzsikusainak',
      title: 'X. Alfonz udvari műhelye (Escorial-kódex)',
      caption:
        '13. századi spanyol kódexminiatúra a Cantigas de Santa Maria összeállításáról Toledóban és Sevillában',
      credit:
        'Közkincs (Public Domain) · 13. századi spanyol miniátor · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:13th-century_unknown_painters_-_Cantigas_de_Alfonso_el_Sabio_-_WGA16031.jpg',
      objectPosition: 'center 36%',
    },
  },
  'machaut-messe-nostre-dame': {
    coverPath: './covers/machaut-messe-nostre-dame.jpg',
    coverAlt:
      'A reimsi Notre-Dame székesegyház gótikus nyugati homlokzata, Guillaume de Machaut kanonoki szolgálatának színhelye',
    coverCaption:
      'A reimsi Notre-Dame katedrális: Guillaume de Machaut 1360 körül itt alkotta meg a zenetörténet első egységes ciklusmiséjét',
    coverCredit: 'CC BY-SA 4.0 · Gennadii Saus i Segura · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Exterior_view_of_the_west_facade_of_Notre-Dame_Cathedral_in_Reims.jpg',
    coverObjectPosition: 'center 36%',
    galleryItem: {
      path: './media/machaut-messe-nostre-dame-gallery.jpg',
      alt: 'Guillaume de Machaut Messe de Nostre Dame Kyrie tételének eredeti 14. századi kottaképe',
      title: 'Messe de Nostre Dame: a Kyrie kézirata',
      caption:
        'A szerző felügyelete alatt készült 14. századi Ars Nova kódexlap a négyszólamú izoritmikus Kyrie tétellel',
      credit:
        'Közkincs (Public Domain) · 14. századi kézirat (Machaut műhelye) · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Guillaume_de_Machaut_-_Kyrie_da_Missa_de_Notre-Dame.jpg',
      objectPosition: 'center 42%',
    },
  },
  'carmina-burana-medieval': {
    coverPath: './covers/carmina-burana-medieval.jpg',
    coverAlt:
      'Szerencsekerék (Rota Fortunae) miniatúra a 13. századi Codex Buranus (Carmina Burana) kéziratból',
    coverCaption:
      'Fortuna kereke (Rota Fortunae): a 13. századi Codex Buranus legismertebb illuminált lapja',
    coverCredit: 'Közkincs (Public Domain) · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:CarminaBurana_wheel.jpg',
    coverObjectPosition: 'center 40%',
    galleryItem: {
      path: './media/carmina-burana-medieval-gallery.jpg',
      alt: 'Középkori illuminált kéziratlap a Codex Buranus (Clm 4660) vágáns gyűjteményéből',
      title: 'Codex Buranus (Clm 4660) kódexlap',
      caption:
        'A benediktbeuerni apátságban fennmaradt 13. századi vágáns énekeskönyv egyik díszített pergamenlapja',
      credit: 'Közkincs (Public Domain) · Wikimedia Commons',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:CarminaBurana2.jpg',
      objectPosition: 'center 40%',
    },
  },
  'danse-macabre-medieval': {
    coverPath: './covers/danse-macabre-medieval.jpg',
    coverAlt:
      'Bernt Notke 15. századi Haláltánc (Danse Macabre) festményének részlete a tallinni Szent Miklós-templomból',
    coverCaption:
      'Bernt Notke Haláltánc (Danse Macabre, 15. sz. vége): a késő középkori haláltánc-képzet és az Ad mortem festinamus világa',
    coverCredit: 'Közkincs (Public Domain) · Bernt Notke · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Bernt_Notke_Danse_Macabre.jpg',
    coverObjectPosition: 'center 40%',
    galleryItem: {
      path: './media/danse-macabre-medieval-gallery.jpg',
      alt: 'A montserrati Llibre Vermell (Vörös Könyv, 1399 körül) eredeti kottás pergamenlapja (Mariam matrem virginem)',
      title: 'Llibre Vermell de Montserrat kódexlap',
      caption:
        'A katalán Montserrat bencés kolostor zarándok-kódexe, amely az Ad mortem festinamus táncos kottáját is megőrizte',
      credit: 'Közkincs (Public Domain) · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Mariam_matrem_virginem.jpg',
      objectPosition: 'center 40%',
    },
  },
  'josquin-ave-maria': {
    coverPath: './covers/josquin-ave-maria.jpg',
    coverAlt:
      'Josquin des Prez reneszánsz fametszet-portréja (Petrus Opmeer gyűjteményéből, 1611)',
    coverCaption:
      'Josquin des Prez (kb. 1450 - 1521): a franko-flamand reneszánsz polifónia legnagyobb mestere',
    coverCredit: 'Közkincs (Public Domain) · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Josquin_woodcut.jpg',
    coverObjectPosition: 'center 32%',
    galleryItem: {
      path: './media/josquin-ave-maria-gallery.jpg',
      alt: 'I. Ercole d Este ferrarai herceg reneszánsz portréja (Dosso Dossi), Josquin des Prez mecénása',
      title: 'I. Ercole d Este, Ferrara hercege',
      caption:
        'A ferrarai udvar mecénása (Dosso Dossi festménye), aki 1503-ban a kor legmagasabb fizetésével hívta meg Josquint Itáliába',
      credit:
        'Közkincs (Public Domain) · Dosso Dossi · Wikimedia Commons',
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Ercole_I_d'Este.jpg",
      objectPosition: 'center 28%',
    },
  },
  'palestrina-missa-papae-marcelli': {
    coverPath: './covers/palestrina-missa-papae-marcelli.jpg',
    coverAlt:
      'A római Lateráni Szent János-bazilika (San Giovanni in Laterano) monumentális homlokzata',
    coverCaption:
      'A római Lateráni Szent János-bazilika, ahol Palestrina 1555 és 1560 között karnagyként működött',
    coverCredit: 'CC BY-SA 2.5 · Pedro Reis · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:San_Giovanni_Laterano_Rom.jpg',
    coverObjectPosition: 'center 38%',
    galleryItem: {
      path: './media/palestrina-missa-papae-marcelli-gallery.jpg',
      alt: 'Giovanni Pierluigi da Palestrina Missa Papae Marcelli hatszólamú Kyrie tételének kottaképe',
      title: 'Missa Papae Marcelli: hatszólamú Kyrie',
      caption:
        'A hatszólamú a cappella polifónia kristálytiszta, szövegérthető ellenpontja Palestrina főművében',
      credit: 'GPL · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Palestrina_missa_papae_macelli_kyrie.PNG',
      objectPosition: 'center 42%',
    },
  },
  'bakfark-fantasia': {
    coverPath: './covers/bakfark-fantasia.jpg',
    coverAlt:
      'Bakfark Bálint (Valentin Greff Bakfark) 16. századi reneszánsz portréja',
    coverCaption:
      'Bakfark Bálint (1507 - 1576): a brassói születésű magyar-erdélyi lantvirtuóz és polifonikus mester',
    coverCredit: 'Közkincs (Public Domain) · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Valentin_Greff_Bakfark.jpg',
    coverObjectPosition: 'center 28%',
    galleryItem: {
      path: './media/bakfark-fantasia-gallery.jpg',
      alt: 'Bakfark Bálint 1564-es párizsi lanttabulatúrájának eredeti reneszánsz kottalapja',
      title: 'Bakfark Bálint lanttabulatúrája (Párizs, 1564)',
      caption:
        'Francia típusú betűs lanttabulatúra Bakfark Bálint 16. századi nyomtatott gyűjteményéből',
      credit:
        'Közkincs (Public Domain) · Valentin Bakfark (1564) · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Tabulature_Valentin_Bakfark.jpg',
      objectPosition: 'center 42%',
    },
  },
  'monteverdi-orfeo': {
    coverPath: './covers/monteverdi-orfeo.jpg',
    coverAlt:
      'Orpheusz lanttal a kezében (Cesare Gennari 17. századi olasz festménye)',
    coverCaption:
      'Orpheusz, a zene erejével az Alvilágot is megható mítoszi énekes (Cesare Gennari festménye)',
    coverCredit: 'Közkincs (Public Domain) · Cesare Gennari · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Cesare_Gennari_Orfeo.jpg',
    coverObjectPosition: 'center 30%',
    galleryItem: {
      path: './media/monteverdi-orfeo-gallery.jpg',
      alt: 'Claudio Monteverdi L Orfeo című operájának 1609-es velencei első kiadású címlapja (Ricciardo Amadino)',
      title: 'Az 1609-es velencei L Orfeo címlapja',
      caption:
        'Claudio Monteverdi 1607-es mantovai ősbemutatója után Velencében megjelent partitúrájának eredeti címlapja',
      credit:
        'Közkincs (Public Domain) · Claudio Monteverdi (1609) · Wikimedia Commons',
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Frontispiece_of_L'Orfeo.jpg",
      objectPosition: 'center 36%',
    },
  },
  'liszt-totentanz': {
    coverPath: './covers/liszt-totentanz.jpg',
    coverAlt:
      'A halál diadala (Il Trionfo della Morte) 14. századi freskó a pisai Camposanto Monumentaléból (Buonamico Buffalmacco)',
    coverCaption:
      'A halál diadala freskó a pisai Camposantóban (Buonamico Buffalmacco): Liszt 1838-as látogatásának közvetlen ihletforrása',
    coverCredit:
      'Közkincs (Public Domain) · Buonamico Buffalmacco · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Buonamico_Buffalmacco_001.jpg',
    coverObjectPosition: 'center 42%',
    galleryItem: {
      path: './media/liszt-totentanz-gallery.jpg',
      alt: 'Haláltánc fametszet a Nürnbergi Krónikából (Michael Wolgemut, 1493)',
      title: 'Haláltánc a Nürnbergi Krónikában (1493)',
      caption:
        'Michael Wolgemut 1493-as fametszete: a középkori haláltánc-ikonográfia és a Dies irae variációs szelleme',
      credit:
        'Közkincs (Public Domain) · Michael Wolgemut · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Nuremberg_chronicles_-_Dance_of_Death_(CCLXIIIIv).jpg',
      objectPosition: 'center 40%',
    },
  },
  'orff-carmina-burana': {
    coverPath: './covers/orff-carmina-burana.jpg',
    coverAlt:
      'A bajorországi Benediktbeuern kolostor épületegyüttese, ahol a Carmina Burana kéziratot megtalálták',
    coverCaption:
      'A benediktbeuerni apátság: innen került elő 1803-ban a középkori versgyűjtemény, amelyből Carl Orff 1936-os kantátája született',
    coverCredit: 'CC BY-SA 3.0 · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Kloster_Benediktbeuern-1.jpg',
    coverObjectPosition: 'center 42%',
    galleryItem: {
      path: './media/orff-carmina-burana-gallery.jpg',
      alt: 'Carl Orff Carmina Burana 1959-es müncheni színlapja és előadási emléklapja',
      title: 'Carmina Burana színpadi hagyomány (München, 1959)',
      caption:
        'Carl Orff szcenikus kantátájának bajorországi előadástörténeti emléke 1959-ből',
      credit: 'CC BY-SA 3.0 · UweJuergens · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Orff%2C_C._Carmina_Burana_(M%C3%BCnchen%2C_1959).JPG',
      objectPosition: 'center 38%',
    },
  },
  'verdi-aida': {
    coverPath: './covers/verdi-aida.jpg',
    coverAlt:
      'A luxori ókori egyiptomi templom monumentális oszlopcsarnoka és obeliszkje, Giuseppe Verdi Aida című operájának történelmi környezete',
    coverCaption:
      'A luxori ókori egyiptomi templom (Théba): Verdi 1871-es Aida című operájának monumentális színhelye és ihletforrása',
    coverCredit: 'CC BY-SA 4.0 · Holger Uwe Schmitt · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:1550_bis_1070_v._Chr._ca._wurde_der_Tempel_von_Luxor_erbaut._01.jpg',
    coverObjectPosition: 'center 40%',
    galleryItem: {
      path: './media/khedivial-opera-cairo.jpg',
      alt: 'A kairói Khedivial Operaház korabeli épülete, Giuseppe Verdi Aida című operája 1871-es ősbemutatójának helyszíne',
      title: 'Kairói Khedivial Operaház (1871)',
      caption:
        'A kairói Khedivial Operaház, amely az 1869-es Szuezi-csatorna-ünnepségekre épült (és 1869-ben Verdi Rigolettójával nyílt meg), majd két évvel később, 1871. december 24-én itt tartották az Aida ősbemutatóját',
      credit: 'Közkincs (Public Domain) · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:ModernEgypt,_Khedivial_Opera_House,_BAP_25178.jpg',
      objectPosition: 'center 42%',
    },
  },
  'brahms-hungarian-dances': {
    coverPath: './covers/brahms-hungarian-dances.jpg',
    coverAlt:
      'Strelisky Lipót 19. századi Csárdás című képe, a magyar verbunkos és csárdás hagyomány megidézése Johannes Brahms Magyar táncaihoz',
    coverCaption:
      'Strelisky Lipót: Csárdás. A 19. századi magyar népi-városi tánczene és a verbunkos-csárdás világ, amely Brahmsot 1853-tól elbűvölte',
    coverCredit: 'Közkincs (Public Domain) · Strelisky Lipót · Wikimedia Commons',
    coverSourceUrl: 'https://commons.wikimedia.org/wiki/File:Cs%C3%A1rd%C3%A1s.tif',
    coverObjectPosition: 'center 32%',
    galleryItem: {
      path: './media/keler-bela-portrait.jpg',
      alt: 'Kéler Béla (1820 - 1882) magyar zeneszerző és karmester 19. századi portréja',
      title: 'Kéler Béla (1820 - 1882)',
      caption:
        'Kéler Béla magyar zeneszerző, akinek Bártfai emlék című csárdása adta a közvetlen dallami alapot Brahms világhírű 5. magyar táncához',
      credit: 'Közkincs (Public Domain) · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:K%C3%A9ler_B%C3%A9la_(1820%E2%80%931882).jpg',
      objectPosition: 'center 26%',
    },
  },
  'beethoven-sym5': {
    coverPath: './covers/beethoven-sym5.jpg',
    coverAlt:
      'Ludwig van Beethoven V. (c-moll) szimfóniájának 1809-es lipcsei Breitkopf & Härtel első nyomtatott kiadású címlapja',
    coverCaption:
      'Beethoven V. szimfóniájának (op. 67) 1809-es Breitkopf & Härtel első kiadású címlapja, Lobkowitz hercegnek és Razumovszkij grófnak ajánlva',
    coverCredit: 'CC BY-SA 3.0 · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Beethoven-Deckblatt.png',
    coverObjectPosition: 'center 36%',
    galleryItem: {
      path: './media/theater-an-der-wien.jpg',
      alt: 'A bécsi Theater an der Wien történelmi színházépülete a Linke Wienzeilén',
      title: 'Theater an der Wien, Bécs',
      caption:
        'A bécsi Theater an der Wien, ahol 1808. december 22-én a legendás négyórás Beethoven-akadémián az V. és a VI. szimfónia egyszerre hangzott el',
      credit: 'CC BY-SA 4.0 · Rosso Robot · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:2020-05-23_Theater_an_der_Wien_Linke_Wienzeile.jpg',
      objectPosition: 'center 40%',
    },
  },
  'beethoven-egmont': {
    coverPath: './covers/beethoven-egmont.jpg',
    coverAlt:
      'Az 1956-os budapesti magyar forradalom lyukas nemzeti zászlaja, Beethoven Egmont-nyitányának magyar szabadságtörténeti szimbóluma',
    coverCaption:
      '1956-os lyukas magyar zászló Budapesten: Beethoven Egmont-nyitánya a forradalom rádióadásainak és emlékezetének hiteles zenei jelképe lett',
    coverCredit:
      'Attribution · American Hungarian Federation · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Hole_in_flag_-_Budapest_1956.jpg',
    coverObjectPosition: 'center 42%',
    galleryItem: {
      path: './media/egmont-parliament-budapest.jpg',
      alt: 'A budapesti Országház látképe a Duna túlpartjáról, az 1956-os parlamenti rádióstúdió történelmi helyszíne',
      title: 'A budapesti Országház',
      caption:
        'A budapesti Országház, ahol 1956 őszén az ideiglenes rádióstúdió adásaiban újra és újra felhangzott az Egmont-nyitány',
      credit: 'CC BY 4.0 · Kilyann Le Hen · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Hungarian_Parliament_Building_from_across_the_Danube,_2025-01-11.jpg',
      objectPosition: 'center 42%',
    },
  },
  'mozart-eine-kleine': {
    coverPath: './covers/mozart-eine-kleine.jpg',
    coverAlt:
      'Wolfgang Amadeus Mozart Kis éji zene (K. 525) eredeti autográf kéziratának első kottalapja 1787-ből',
    coverCaption:
      'Mozart saját kezű 1787-es autográf kéziratlapja a G-dúr szerenád (Eine kleine Nachtmusik, K. 525) nyitó ütemeivel',
    coverCredit: 'Közkincs (Public Domain) · W. A. Mozart · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Mozart_-_Eine_kleine_Nachtmusik_K.525_autograph.png',
    coverObjectPosition: 'center 38%',
    galleryItem: {
      path: './media/mozarthaus-vienna.jpg',
      alt: 'A bécsi Mozarthaus (Domgasse 5.) történelmi lakóépületének homlokzata',
      title: 'Mozarthaus Vienna (Domgasse 5.)',
      caption:
        'Mozart bécsi évei és kamaramuzsikájának világát őrző történelmi belvárosi lakóház a Szent István-székesegyház közelében',
      credit: 'CC BY 2.5 · Georges Jansoone · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Wien.Mozarthouse02.jpg',
      objectPosition: 'center 36%',
    },
  },
  'mozart-zauberflote-overture': {
    coverPath: './covers/mozart-zauberflote-overture.jpg',
    coverAlt:
      'Wolfgang Amadeus Mozart A varázsfuvola című operája 1791. szeptember 30-i bécsi ősbemutatójának eredeti színlapja',
    coverCaption:
      'A varázsfuvola 1791. szeptember 30-i ősbemutatójának eredeti bécsi színlapja a Theater auf der Wiedenből',
    coverCredit: 'Közkincs (Public Domain) · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Mozart_magic_flute.jpg',
    coverObjectPosition: 'center 36%',
    galleryItem: {
      path: './media/zauberflote-papageno.jpg',
      alt: 'Emanuel Schikaneder Papageno jelmezében Ignaz Alberti 1791-es rézmetszetén, A varázsfuvola szövegírója és első főszereplője',
      title: 'Emanuel Schikaneder mint Papageno (1791)',
      caption:
        'Ignaz Alberti 1791-es metszete Emanuel Schikanederről, A varázsfuvola librettistájáról, színházigazgatójáról és első Papagenójáról',
      credit: 'Közkincs (Public Domain) · Ignaz Alberti · Wikimedia Commons',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Papageno.jpg',
      objectPosition: 'center 26%',
    },
  },
  'mozart-zauberflote-queen': {
    coverPath: './covers/mozart-zauberflote-queen.jpg',
    coverAlt:
      'Karl Friedrich Schinkel 1815-ös csillagos égbolt díszletterve Mozart A varázsfuvola című operájához, az Éj királynője birodalma',
    coverCaption:
      'Karl Friedrich Schinkel legendás 1815-ös berlini csillagcsarnok-díszletterve az Éj királynője megjelenéséhez',
    coverCredit:
      'Közkincs (Public Domain) · Karl Friedrich Schinkel · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Karl_Friedrich_Schinkel_-_Stage_set_for_Mozart%27s_Magic_Flute_-_WGA21001.jpg',
    coverObjectPosition: 'center 38%',
    galleryItem: {
      path: './media/zauberflote-queen-stage.jpg',
      alt: 'Az Éj királynője drámai modern színpadi megjelenése Mozart A varázsfuvola című operájának előadásán',
      title: 'Az Éj királynője a modern operaszínpadon',
      caption:
        'A bosszúária („Der Hölle Rache”) drámai fény-árnyék és színpadi színházművészete modern operaprodukcióban',
      credit: 'CC BY 2.0 · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:15031-Magic_Flute_Production-0394_(16425045306).jpg',
      objectPosition: 'center 32%',
    },
  },
  'handel-water-music': {
    coverPath: './covers/handel-water-music.jpg',
    coverAlt:
      'Edouard Hamman festménye I. György brit királyról és Georg Friedrich Händelről a Temze királyi uszályán 1717-ben',
    coverCaption:
      'Edouard Hamman: I. György király és Händel a Temzén. Az 1717. július 17-i vízi ünnepély romantikus képzőművészeti megidézése',
    coverCredit: 'Közkincs (Public Domain) · Edouard Hamman · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:GeorgIvonGro%C3%9FbritannienGeorgFriedrichHaendelHamman.jpg',
    coverObjectPosition: 'center 36%',
    galleryItem: {
      path: './media/canaletto-thames-1747.jpg',
      alt: 'Canaletto 1746 - 1747-es festménye a londoni Temzéről és a Westminster hídról ünnepi bárkákkal',
      title: 'Canaletto: A londoni Temze ünnepi bárkákkal (1746 - 1747)',
      caption:
        'Canaletto korabeli londoni városképe: pont ilyen díszes folyami felvonulások és vízi zenekarok kísérték a 18. századi Temze ünnepeit',
      credit: 'Közkincs (Public Domain) · Canaletto · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Canaletto,_Westminster_Bridge_from_the_North_on_Lord_Mayor%27s_Day,_1746-47,_detail.jpg',
      objectPosition: 'center 42%',
    },
  },
  'strauss-till-eulenspiegel': {
    coverPath: './covers/strauss-till-eulenspiegel.jpg',
    coverAlt:
      'Till Eulenspiegel 1515-ös strasbourgi népkönyvének eredeti reneszánsz fametszete bagollyal és tükörrel',
    coverCaption:
      'Till Eulenspiegel 1515-ös strasbourgi népkönyvének fametszete: a bagoly (Eule) és a tükör (Spiegel) adja a csínytevő csavargó nevét',
    coverCredit: 'Közkincs (Public Domain) · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Dyl_Ulenspiegel.jpg',
    coverObjectPosition: 'center 34%',
    galleryItem: {
      path: './media/strauss-till-1895-receipt.jpg',
      alt: 'Richard Strauss saját kezű 1895. október 17-i kiadói átvételi elismervénye a Till Eulenspiegel partitúrájáról',
      title: 'Richard Strauss 1895-ös kiadói nyugtája (Till Eulenspiegel)',
      caption:
        'Richard Strauss kézírásos 1895. október 17-i kiadói dokumentuma, amely közvetlenül a novemberi kölni ősbemutató előtt született',
      credit: 'Közkincs (Public Domain) · Richard Strauss · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Richard_Strauss_Verlagsschein_Till_Eulenspiegel_1895-10-17.jpg',
      objectPosition: 'center 40%',
    },
  },
  'corelli-op6-4': {
    coverPath: './covers/corelli-op6-4.jpg',
    coverAlt:
      'Arcangelo Corelli 1714-es amszterdami Opera Sesta (op. 6) concerti grossi első kiadásának eredeti címlapja (Estienne Roger)',
    coverCaption:
      'Arcangelo Corelli op. 6-os concerti grossi gyűjteményének 1714-es amszterdami első kiadása (Estienne Roger nyomdája)',
    coverCredit: 'Közkincs (Public Domain) · Estienne Roger · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Arcangelo_Corelli_-_Opera_Sesta.jpg',
    coverObjectPosition: 'center 36%',
    galleryItem: {
      path: './media/corelli-op6-frontispiece.jpg',
      alt: 'Arcangelo Corelli op. 6 Concerti Grossi rézmetszetű díszcímlapja allegorikus alakokkal és hangszerekkel',
      title: 'Corelli op. 6 rézmetszetű frontiszpísz',
      caption:
        'Az 1714-es posztumusz op. 6 kiadás barokk rézmetszete, amely egész Európa vonószenekari szabványává emelte Corelli concerto grosso műfaját',
      credit: 'Közkincs (Public Domain) · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Arcangelo_Corelli_-_concerti_grossi.jpg',
      objectPosition: 'center 36%',
    },
  },
  'purcell-dido-lament': {
    coverPath: './covers/purcell-dido-lament.jpg',
    coverAlt:
      'J. M. W. Turner: Dido felépíti Karthágót (1815, National Gallery, London), Henry Purcell Dido és Aeneas operájának antik látképe',
    coverCaption:
      'J. M. W. Turner: Dido felépíti Karthágót (1815, National Gallery, London)',
    coverCredit: 'Közkincs (Public Domain) · J. M. W. Turner · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Dido_building_Carthage_-_JMW_Turner.jpg',
    coverObjectPosition: 'center 42%',
    galleryItem: {
      path: './media/purcell-dido-westminster.jpg',
      alt: 'A londoni Westminster Abbey gótikus nyugati homlokzata, ahol Henry Purcell orgonista volt és nyugszik',
      title: 'Westminster Abbey, London',
      caption:
        'A londoni Westminster Abbey, ahol Henry Purcell 1679-től haláláig orgonistaként szolgált, és ahol 1695 óta örök nyugalomra lelt',
      credit: 'CC BY-SA 4.0 · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Westminster_Abbey,_Westminster.jpg',
      objectPosition: 'center 38%',
    },
  },
  'rossini-barber-overture': {
    coverPath: './covers/rossini-barber-overture.jpg',
    coverAlt:
      'Alexandre Fragonard: A vihar jelenete A sevillai borbélyból (Le Barbier de Séville), színpadi festmény Rossini vígoperájához',
    coverCaption:
      'Alexandre Fragonard: Jelenet A sevillai borbélyból (Scène de L\'orage)',
    coverCredit:
      'Közkincs (Public Domain) · Alexandre Fragonard · Wikimedia Commons',
    coverSourceUrl:
      "https://commons.wikimedia.org/wiki/File:Alexandre_Fragonard_-_Sc%C3%A8ne_de_L'orage_(Barbier_de_S%C3%A9ville).jpg",
    coverObjectPosition: 'center 32%',
    galleryItem: {
      path: './media/rossini-barber-beaumarchais.jpg',
      alt: 'Jean-Marc Nattier portréfestménye Pierre-Augustin Caron de Beaumarchais francia drámaíróról, A sevillai borbély eredeti vígjátékának szerzőjéről',
      title: 'Beaumarchais arcképe (Jean-Marc Nattier)',
      caption:
        'Pierre-Augustin Caron de Beaumarchais francia író, akinek szellemes és társadalomkritikus 1775-ös vígjátékából Rossini A sevillai borbélyt komponálta',
      credit:
        'Közkincs (Public Domain) · Jean-Marc Nattier · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Pierre-Augustin_Caron_de_Beaumarchais_par_Jean-Marc_Nattier.jpg',
      objectPosition: 'center 22%',
    },
  },
  'bizet-carmen-overture-habanera': {
    coverPath: './covers/bizet-carmen-overture-habanera.jpg',
    coverAlt:
      'Prudent-Louis Leray eredeti 1875-ös párizsi bemutatóplakátja Georges Bizet Carmen című operájához (Opéra-Comique)',
    coverCaption:
      'Prudent-Louis Leray eredeti 1875-ös plakátja a Carmen párizsi ősbemutatójához (Opéra-Comique)',
    coverCredit:
      'Közkincs (Public Domain) · Prudent-Louis Leray · Wikimedia Commons',
    coverSourceUrl:
      "https://commons.wikimedia.org/wiki/File:Prudent-Louis_Leray_-_Poster_for_the_premi%C3%A8re_of_Georges_Bizet's_Carmen.jpg",
    coverObjectPosition: 'center 26%',
    galleryItem: {
      path: './media/bizet-carmen-opera-comique.jpg',
      alt: 'A párizsi Opéra-Comique (Salle Favart) történelmi nézőtere és színpada, a Carmen 1875-ös ősbemutatójának színháza',
      title: 'Opéra-Comique (Salle Favart), Párizs',
      caption:
        'A párizsi Opéra-Comique (Salle Favart), amelynek színpadán 1875. március 3-án először csendült fel a Carmen és a Habanera',
      credit: 'CC BY-SA 4.0 · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Salle_Favart_proscenium.jpg',
      objectPosition: 'center 38%',
    },
  },
  'beethoven-sym9': {
    coverPath: './covers/beethoven-sym9.jpg',
    coverAlt:
      'Ludwig van Beethoven IX. szimfóniája 1824. május 7-i bécsi ősbemutatójának historikus ábrázolása',
    coverCaption:
      'A IX. szimfónia 1824-es bécsi ősbemutatójának historikus ábrázolása',
    coverCredit: 'Közkincs (Public Domain) · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:The_Premiere_of_Symphony_No._9.jpg',
    coverObjectPosition: 'center 34%',
    galleryItem: {
      path: './media/beethoven-sym9-schiller.jpg',
      alt: 'Friedrich Schiller An die Freude (Örömóda) című költeményének kézirata',
      title: 'Friedrich Schiller: An die Freude kézirata',
      caption:
        'Friedrich Schiller „An die Freude” (Örömóda) című versének kézirata, amelynek válogatott strófáira Beethoven a IX. szimfónia kórusfináléját írta',
      credit: 'Közkincs (Public Domain) · Friedrich Schiller · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Schiller_an_die_freude_manuskript_2.jpg',
      objectPosition: 'center 32%',
    },
  },
  'verdi-nabucco-va-pensiero': {
    coverPath: './covers/verdi-nabucco-va-pensiero.jpg',
    coverAlt:
      'A milánói Teatro alla Scala neoklasszicista főhomlokzata, Verdi Nabucco operája 1842-es ősbemutatójának színhelye',
    coverCaption:
      'A milánói Teatro alla Scala homlokzata, a Nabucco 1842-es ősbemutatójának színhelye',
    coverCredit: 'CC BY-SA 4.0 · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Exterior_Teatro_Alla_Scala_high_quality_01.jpg',
    coverObjectPosition: 'center 42%',
    galleryItem: {
      path: './media/verdi-nabucco-cinque-giornate.jpg',
      alt: 'Baldassare Verazzi festménye az 1848-as milánói Öt Nap (Cinque giornate) felkelésről',
      title: 'Baldassare Verazzi: Az 1848-as milánói Öt Nap (Cinque giornate)',
      caption:
        'Baldassare Verazzi történelmi festménye az 1848-as milánói felkelésről: a Risorgimento emlékezete szőtte össze a „Va, pensiero” kórust az olasz szabadságvággyal',
      credit:
        'Közkincs (Public Domain) · Baldassare Verazzi · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Episodio_delle_cinque_giornate_(Baldassare_Verazzi).jpg',
      objectPosition: 'center 36%',
    },
  },
  'shostakovich-sym5': {
    coverPath: './covers/shostakovich-sym5.jpg',
    coverAlt:
      'A szentpétervári (korábban leningrádi) Filharmónia Nagytermének klasszicista oszlopcsarnoka és homlokzata, az 1937-es ősbemutató helyszíne',
    coverCaption:
      'A leningrádi / szentpétervári Filharmónia Nagyterme, az 1937. november 21-i ősbemutató színhelye',
    coverCredit: 'CC BY-SA 3.0 · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Philharmonics_Hall_SPB.jpg',
    coverObjectPosition: 'center 38%',
    galleryItem: {
      path: './media/shostakovich-sym5-leningrad-hall.jpg',
      alt: 'A szentpétervári Filharmónia Nagytermének belső tere a fehér korinthoszi oszlopsorral, kristálycsillárokkal, orgonával és a koncertszínpaddal',
      title: 'A szentpétervári Filharmónia Nagyterme (belső tér)',
      caption:
        'A szentpétervári (egykori leningrádi) Filharmónia Nagytermének ikonikus fehér korinthoszi oszlopos, kristálycsilláros és orgonás hangversenyterme, ahol Jevgenyij Mravinszkij 1937. november 21-én bemutatta Sosztakovics V. szimfóniáját',
      credit: 'CC BY-SA 3.0 · Ingvar-fed · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Saint_Petersburg_Philharmonia_(the_Grand_Hall).JPG',
      objectPosition: 'center 42%',
    },
  },
  'mozart-piano-concerto-20': {
    coverPath: './covers/mozart-piano-concerto-20.jpg',
    coverAlt:
      'A bécsi Mozarthaus (Domgasse 5) történelmi homlokzata, ahol Mozart 1785 februárjában a 20. (d-moll) zongoraversenyt befejezte',
    coverCaption:
      'Mozarthaus Bécs (Domgasse 5), ahol Mozart 1785-ben a d-moll zongoraversenyt komponálta',
    coverCredit: 'CC BY-SA · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Wien.Mozarthouse02.jpg',
    coverObjectPosition: 'center 38%',
    galleryItem: {
      path: './media/mozart-k466-autograph.jpg',
      alt: 'Wolfgang Amadeus Mozart 20. (d-moll) zongoraversenyének (K. 466) 1785-ös autográf kéziratának első oldala',
      title: 'Mozart: d-moll zongoraverseny (K. 466) autográf kézirata (1785)',
      caption:
        'Mozart d-moll zongoraversenyének (K. 466) 1785-ös autográf kéziratának első oldala a nyitó szinkópás vonóslüktetéssel',
      credit: 'Közkincs (Public Domain) · W. A. Mozart · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:PC_20_autograph.jpg',
      objectPosition: 'center 35%',
    },
  },
  'paganini-caprice-24': {
    coverPath: './covers/paganini-caprice-24.jpg',
    coverAlt:
      'Niccolò Paganini 1743-as Guarneri del Gesù „Il Cannone” hegedűje a genovai Palazzo Doria-Tursi múzeumban',
    coverCaption:
      'Paganini 1743-as Guarneri del Gesù „Il Cannone” hegedűje, Palazzo Doria-Tursi, Genova',
    coverCredit: 'CC BY-SA · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Cannone_paganini_Palazzo_Doria-Tursi.jpg',
    coverObjectPosition: 'center 40%',
    galleryItem: {
      path: './media/paganini-caprice-portrait.jpg',
      alt: 'Jean-Auguste-Dominique Ingres 1819-es római ceruzarajza Niccolò Paganiniről (Louvre)',
      title: 'J.-A.-D. Ingres: Niccolò Paganini portrérajza (Róma, 1819)',
      caption:
        'Jean-Auguste-Dominique Ingres 1819-es római ceruzarajza Paganiniről (Louvre), közvetlenül a 24 caprice 1820-as kiadása előtt',
      credit: 'Közkincs (Public Domain) · J.-A.-D. Ingres · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:NiccoloPaganini.jpeg',
      objectPosition: 'center 24%',
    },
  },
  'dvorak-cello-concerto': {
    coverPath: './covers/dvorak-cello-concerto.jpg',
    coverAlt:
      'A prágai Rudolfinum neoreneszánsz homlokzata Antonín Dvořák szobrával',
    coverCaption:
      'A prágai Rudolfinum homlokzata Dvořák szobrával, a cseh szimfonikus élet központja',
    coverCredit: 'CC BY-SA · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Praha_Rudolfinum_front.jpg',
    coverObjectPosition: 'center 38%',
    galleryItem: {
      path: './media/dvorak-nyc-conservatory.jpg',
      alt: 'A New York-i National Conservatory of Music of America korabeli fényképe, ahol Dvořák az op. 104 csellóversenyt komponálta',
      title: 'National Conservatory of Music of America, New York',
      caption:
        'A New York-i National Conservatory of Music of America korabeli fotója, ahol Dvořák igazgatóként 1894 - 1895-ben az op. 104 csellóversenyt komponálta',
      credit: 'Közkincs (Public Domain) · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:The_National_Conservatory_of_Music_of_America_building.jpg',
      objectPosition: 'center 36%',
    },
  },
  'rachmaninoff-piano-concerto-2': {
    coverPath: './covers/rachmaninoff-piano-concerto-2.jpg',
    coverAlt:
      'A Moszkvai Konzervatórium történelmi épülete, Rahmanyinov tanulmányainak és moszkvai sikereinek központja',
    coverCaption:
      'A Moszkvai Konzervatórium épülete, Rahmanyinov művészi otthona',
    coverCredit: 'CC BY-SA · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Moscow_05-2017_img41_Conservatory.jpg',
    coverObjectPosition: 'center 38%',
    galleryItem: {
      path: './media/rachmaninoff-1900.jpg',
      alt: 'Szergej Rahmanyinov zongoránál 1900-ban, a 2. (c-moll) zongoraverseny komponálásának évében',
      title: 'Szergej Rahmanyinov zongoránál (1900)',
      caption:
        'Szergej Rahmanyinov zongoránál 1900-ban, pontosan az op. 18 komponálásának és dr. Nyikolaj Dahl terápiájának évében',
      credit: 'Közkincs (Public Domain) · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Rachmaninoff_1900.jpg',
      objectPosition: 'center 26%',
    },
  },
  'berlioz-symphonie-fantastique': {
    coverPath: './covers/berlioz-symphonie-fantastique.jpg',
    coverAlt:
      'Francisco de Goya 1798-as „Boszorkányszombat” (El aquelarre) című olajfestménye',
    coverCaption:
      'Francisco de Goya: Boszorkányszombat (1798), a Fantasztikus szimfónia zárótételének vizuális párja',
    coverCredit: 'Közkincs (Public Domain) · Francisco de Goya · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Francisco_de_Goya_y_Lucientes_-_Witches_Sabbath_-_Google_Art_Project.jpg',
    coverObjectPosition: 'center 32%',
    galleryItem: {
      path: './media/berlioz-symphonie-fantastique-gallery.jpg',
      alt: 'Eugène Delacroix „A Szabadság vezeti a népet” című 1830-as festménye a párizsi Louvre-ban (2024-es restaurálás után)',
      title: 'Eugène Delacroix: A Szabadság vezeti a népet (Párizs, 1830)',
      caption:
        'Eugène Delacroix 1830-as főműve (Louvre), pontosan a Fantasztikus szimfónia párizsi születésének és bemutatójának forradalmi évéből',
      credit: 'Közkincs (Public Domain) · Eugène Delacroix · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:La_Liberté_guidant_le_peuple_-_Eugène_Delacroix_-_Musée_du_Louvre_Peintures_RF_129_-_après_restauration_2024.jpg',
      objectPosition: 'center 30%',
    },
  },
  'smetana-moldau': {
    coverPath: './covers/smetana-moldau.jpg',
    coverAlt:
      'Alois Kirnig 1902-es festménye Prágáról és a Moldva folyóról a Letná-domb felől nézve',
    coverCaption:
      'Alois Kirnig: Prága és a Moldva a Letná-domb felől (1902)',
    coverCredit: 'Közkincs (Public Domain) · Alois Kirnig · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Alois_Kirnig_-_Pohled_na_Malou_Stranu_z_nábřeží_pod_Letnou_(1902).jpg',
    coverObjectPosition: 'center 42%',
    galleryItem: {
      path: './media/smetana-moldau-gallery.jpg',
      alt: 'Zdenka Braunerová 1885-ös tájképe a Moldva öbléről Roztokynál',
      title: 'Zdenka Braunerová: A Moldva öble Roztokynál (1885)',
      caption:
        'Zdenka Braunerová 1885-ös cseh tájképe a Moldva folyó békés, erdőszéli kanyarulatáról, egy évvel Smetana halála után',
      credit: 'Közkincs (Public Domain) · Zdenka Braunerová · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Zdenka_Braunerová_-_Zátoka_Vltavy_v_Roztokách_(1885).jpg',
      objectPosition: 'center 45%',
    },
  },
  'holst-planets': {
    coverPath: './covers/holst-planets.jpg',
    coverAlt:
      'Andreas Cellarius 1660-as Planisphaerium Copernicanum csillagtérképe a Harmonia Macrocosmica atlaszból',
    coverCaption:
      'Andreas Cellarius: Planisphaerium Copernicanum (Harmonia Macrocosmica, 1660)',
    coverCredit: 'Közkincs (Public Domain) · Andreas Cellarius · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:PLANISPHÆRIVM_COPERNICANVM_(CBL_Rare_Books_AI788,_plate_22).jpg',
    coverObjectPosition: 'center 45%',
    galleryItem: {
      path: './media/holst-planets-gallery.jpg',
      alt: 'Gustav Holst egykori thaxtedi lakóháza (The Manse, 1917 - 1925 kék emléktáblával) abban az essexi kisvárosban, ahol 1914 és 1916 között A bolygók szvit született',
      title: 'Gustav Holst thaxtedi lakóháza (1917 - 1925, Essex, Anglia)',
      caption:
        'Gustav Holst egykori thaxtedi lakóháza (1917 - 1925), abban az essexi kisvárosban, ahol 1914 és 1916 között A bolygók szvit (köztük a „Thaxted” Jupiter-himnusz) született',
      credit: 'CC BY-SA 4.0 · Acabashi · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Gustav_Holst_house_Thaxted_Essex_England.jpg',
      objectPosition: 'center 40%',
    },
  },
  'williams-star-wars-suite': {
    coverPath: './covers/williams-star-wars-suite.jpg',
    coverAlt:
      'Az Európai Déli Obszervatórium (ESO) felvétele az NGC 3324 csillagkeletkezési ködről a Carina-ködben',
    coverCaption:
      'ESO: NGC 3324 csillagkeletkezési köd a Carina-ködben, a galaktikus szimfonikus mesemondás távlata',
    coverCredit: 'CC BY 4.0 · ESO · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:The_star_formation_region_NGC_3324.jpg',
    coverObjectPosition: 'center 45%',
    galleryItem: {
      path: './media/williams-star-wars-suite-gallery.jpg',
      alt: 'A bostoni Symphony Hall történelmi hangversenyterme (Beyond My Ken, 2018), John Williams bostoni karmesteri évtizedeinek otthona',
      title: 'Boston Symphony Hall (2018)',
      caption:
        'A bostoni Symphony Hall, ahol John Williams 1980 és 1993 között a Boston Pops Orchestra vezető karmestereként a filmzenét a hangversenytermek állandó repertoárjává emelte',
      credit: 'CC BY-SA 4.0 · Beyond My Ken · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:2018_Symphony_Hall_Boston.jpg',
      objectPosition: 'center 40%',
    },
  },
  'schubert-erlkonig': {
    coverPath: './covers/schubert-erlkonig.jpg',
    coverAlt:
      'Moritz von Schwind 1830-as „Der Erlkönig” (A rémkirály) című romantikus olajfestménye a bécsi Belvedere gyűjteményéből',
    coverCaption:
      'Moritz von Schwind: A rémkirály (Der Erlkönig, 1830, Belvedere, Bécs)',
    coverCredit: 'Közkincs (Public Domain) · Moritz von Schwind · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Moritz_von_Schwind_-_Der_Erlk%C3%B6nig_-_615_-_%C3%96sterreichische_Galerie_Belvedere.jpg',
    coverObjectPosition: 'center 32%',
    galleryItem: {
      path: './media/schubert-erlkonig-gallery.jpg',
      alt: 'Julius Schmid 1897-es „Schubertiade” című festménye: Franz Schubert zongoránál játszik bécsi baráti köre számára',
      title: 'Julius Schmid: Schubertiade (1897)',
      caption:
        'Julius Schmid híres festménye egy bécsi Schubertiádáról: Schubert baráti házikoncerteken, zongora mellett mutatta be új dalait',
      credit: 'Közkincs (Public Domain) · Julius Schmid · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Julius_Schmid_Schubertiade.jpg',
      objectPosition: 'center 36%',
    },
  },
  'schubert-winterreise': {
    coverPath: './covers/schubert-winterreise.jpg',
    coverAlt:
      'Caspar David Friedrich 1809 - 1810-es „Apátság a tölgyerdőben” (Abtei im Eichwald) című téli romantikus festménye',
    coverCaption:
      'Caspar David Friedrich: Apátság a tölgyerdőben (1809 - 1810), a Téli utazás vizuális párja',
    coverCredit:
      'Közkincs (Public Domain) · Caspar David Friedrich · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Caspar_David_Friedrich_-_Abtei_im_Eichwald_-_Google_Art_Project.jpg',
    coverObjectPosition: 'center 42%',
    galleryItem: {
      path: './media/schubert-winterreise-gallery.jpg',
      alt: 'Caspar David Friedrich 1808-as „Téli táj az eldenai kolostor romjaival” című festménye',
      title: 'Caspar David Friedrich: Téli táj az eldenai kolostor romjaival (1808)',
      caption:
        'Caspar David Friedrich 1808-as téli tájképe a hóval borított romokkal: a német romantika belső téli magányának képi tükre',
      credit:
        'Közkincs (Public Domain) · Caspar David Friedrich · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Caspar_David_Friedrich_Winterlandschaft_mit_der_Ruine_des_Klosters_Eldena.jpg',
      objectPosition: 'center 40%',
    },
  },
  'chopin-nocturnes-op9': {
    coverPath: './covers/chopin-nocturnes-op9.jpg',
    coverAlt:
      'Caspar David Friedrich 1822-es „Holdkelte a tenger felett” (Mondaufgang am Meer) című romantikus olajfestménye',
    coverCaption:
      'Caspar David Friedrich: Holdkelte a tenger felett (1822), a romantikus noktürn éjszakai hangulatképe',
    coverCredit:
      'Közkincs (Public Domain) · Caspar David Friedrich · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Caspar_David_Friedrich_-_Mondaufgang_am_Meer_-_Google_Art_Project.jpg',
    coverObjectPosition: 'center 40%',
    galleryItem: {
      path: './media/chopin-nocturnes-op9-gallery.jpg',
      alt: 'Frédéric Chopin Pleyel pianínója a mallorcai valldemossai karthauzi kolostor (Cartuja de Valldemossa) múzeumában kiállítva',
      title: 'Chopin Pleyel-zongorája a valldemossai kolostorban (Mallorca)',
      caption:
        'Frédéric Chopin Pleyel-zongorája a mallorcai valldemossai kolostorban: a finom, áttetsző párizsi zongoramechanika, amelyre a Noktürnök hangzása épült',
      credit: 'CC BY-SA 3.0 · Gryffindor · Wikimedia Commons',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Valldemossa_028.JPG',
      objectPosition: 'center 44%',
    },
  },
  'dvorak-sym9': {
    coverPath: './covers/dvorak-sym9.jpg',
    coverAlt:
      'Albert Bierstadt 1870 körüli „Napfelkelte a Yosemite-völgyben” című amerikai tájfestménye',
    coverCaption:
      'Albert Bierstadt: Napfelkelte a Yosemite-völgyben (1870 körül), az amerikai horizont és a „népek hajnala” hangulatképe',
    coverCredit: 'Közkincs (Public Domain) · Albert Bierstadt · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Albert_Bierstadt_-_Sunrise%2C_Yosemite_Valley_(c._1870).jpg',
    coverObjectPosition: 'center 44%',
    galleryItem: {
      path: './media/dvorak-sym9-gallery.jpg',
      alt: 'Antonín Dvořák IX. („Az Újvilágból”) szimfóniája 1893-as autográf partitúrájának saját kezű címlapja a „Z Nového světa” felirattal',
      title: 'Dvořák IX. szimfóniájának 1893-as autográf címlapja',
      caption:
        'Antonín Dvořák saját kezű kéziratának címlapja (1893), amelyre a Carnegie Hall-beli ősbemutató előtt maga írta rá a „Z Nového světa” („Az Újvilágból”) alcímet',
      credit: 'Közkincs (Public Domain) · Antonín Dvořák · Wikimedia Commons',
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:The_title_page_of_the_autograph_score_of_Dvo%C5%99%C3%A1k's_ninth_symphony.jpg",
      objectPosition: 'center 38%',
    },
  },
  'satie-gymnopedies': {
    coverPath: './covers/satie-gymnopedies.jpg',
    coverAlt:
      'Pierre Puvis de Chavannes 1884 - 1889-es „A szent liget, a művészetek és a múzsák kedvelt helye” című szimbolista festménye',
    coverCaption:
      'Pierre Puvis de Chavannes: A szent liget (1884 - 1889, Art Institute of Chicago), az antik nyugalom és Satie 1888-as ciklusának kortárs párja',
    coverCredit:
      'Közkincs (Public Domain) · Pierre Puvis de Chavannes · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Pierre_Puvis_de_Chavannes_-_The_Sacred_Grove%2C_Beloved_of_the_Arts_and_the_Muses_-_1922.445_-_Art_Institute_of_Chicago.jpg',
    coverObjectPosition: 'center 42%',
    galleryItem: {
      path: './media/satie-gymnopedies-gallery.jpg',
      alt: 'Erik Satie 1. Gymnopédie-jének 1888-as saját kezű autográf kottakézirata (Gallica / BnF)',
      title: 'Erik Satie: 1. Gymnopédie autográf kézirat (1888)',
      caption:
        'Erik Satie kalligrafikus, saját kezű kottakézirata az 1. Gymnopédie-ből (1888, Bibliothèque nationale de France)',
      credit: 'Közkincs (Public Domain) · Erik Satie · Wikimedia Commons',
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Gymnop%C3%A9die_1_d'Erik_Satie%2C_autographe.jpg",
      objectPosition: 'center 30%',
    },
  },
  'debussy-suite-bergamasque': {
    coverPath: './covers/debussy-suite-bergamasque.jpg',
    coverAlt:
      'Jean-Antoine Watteau 1717-es „Indulás Cythère szigetére” (L\'Embarquement pour Cythère) című rokokó festménye',
    coverCaption:
      'Jean-Antoine Watteau: Indulás Cythère szigetére (1717, Louvre), a Suite bergamasque és Verlaine verseinek ihlető rokokó világa',
    coverCredit:
      'Közkincs (Public Domain) · Jean-Antoine Watteau · Wikimedia Commons',
    coverSourceUrl:
      "https://commons.wikimedia.org/wiki/File:L'Embarquement_pour_Cyth%C3%A8re%2C_by_Antoine_Watteau%2C_from_C2RMF_retouched.jpg",
    coverObjectPosition: 'center 40%',
    galleryItem: {
      path: './media/debussy-suite-bergamasque-gallery.jpg',
      alt: 'Claude Monet 1906-os „Vízililiomok” (Water Lilies) című impresszionista olajfestménye',
      title: 'Claude Monet: Vízililiomok (1906)',
      caption:
        'Claude Monet 1906-os Vízililiomok festménye: a vízre vetülő fények és elmosódó kontúrok impresszionista párhuzama a Clair de lune hangzásvilágával',
      credit: 'Közkincs (Public Domain) · Claude Monet · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Claude_Monet_-_Water_Lilies_-_1906%2C_Ryerson.jpg',
      objectPosition: 'center 45%',
    },
  },
  'debussy-la-mer': {
    coverPath: './covers/debussy-la-mer.jpg',
    coverAlt:
      'Katsushika Hokusai 1830 - 1832 körüli „A kanagavai nagy hullám” című japán fametszete, amelyet Debussy választott a La mer 1905-ös első kiadásának címlapjára',
    coverCaption:
      'Katsushika Hokusai: A kanagavai nagy hullám (1830 - 1832), Debussy A tenger (1905) első kiadásának ikonikus címlap-inspirációja',
    coverCredit: 'Közkincs (Public Domain) · Katsushika Hokusai · Wikimedia Commons',
    coverSourceUrl:
      'https://commons.wikimedia.org/wiki/File:Tsunami_by_hokusai_19th_century.jpg',
    coverObjectPosition: 'center 42%',
    galleryItem: {
      path: './media/debussy-la-mer-gallery.jpg',
      alt: 'Claude Monet 1872-es „Impresszió, a felkelő nap” (Impression, soleil levant) című kikötői tengeri festménye',
      title: 'Claude Monet: Impresszió, a felkelő nap (1872)',
      caption:
        'Claude Monet 1872-es Le Havre-i kikötőképe, amely az impresszionizmus nevét adta, és közvetlen vizuális párja A tenger „Hajnaltól délig” tételének',
      credit: 'Közkincs (Public Domain) · Claude Monet · Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Monet_-_Impression%2C_Sunrise.jpg',
      objectPosition: 'center 42%',
    },
  },
};

export function getWorkVisualMedia(workId: string): WorkVisualMedia | null {
  return WORK_VISUAL_MEDIA[workId] ?? null;
}
