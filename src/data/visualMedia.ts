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
};

export function getWorkVisualMedia(workId: string): WorkVisualMedia | null {
  return WORK_VISUAL_MEDIA[workId] ?? null;
}
