export const COMPANY_INFO = {
  name: 'Senecasa AG',
  claim: 'PFLEGT LÄBE IM DORF UND AM SEE',
  domain: 'www.senecasa.ch',
  email: 'info@senecasa.ch',
  leitung: 'Anina Schüpbach',
};

export const LOCATIONS = {
  iffwil: {
    id: 'iffwil',
    slug: 'seniorenhof-iffwil',
    name: 'Seniorenhof',
    fullName: 'Seniorenhof Iffwil',
    claim: 'PFLEGT LÄBE IM DORF',
    logoClaim: 'PFLEGT LÄBE IM DORF IFFWIL',
    logo: './images/logo-seniorenhof.svg',
    heroImage: './images/seniorenhof-aussen.jpg',
    secondaryImage: './images/stoeckli-garten.jpg',
    galleryImages: [
      { src: './images/seniorenhof-aussen.jpg', caption: 'Der Seniorenhof in Iffwil, umgeben von Wiesen und Gärten' },
      { src: './images/stoeckli-garten.jpg', caption: 'Das Stöckli neben dem Hauptgebäude mit blühendem Obstgarten' },
      { src: './images/hofcafe-innen.jpg', caption: 'Das Hofcafé – Treffpunkt für Bewohnende, Besuch und Gäste aus dem Dorf' },
      { src: './images/gartenfest-sommer.jpg', caption: 'Sommerlicher Nachmittag im Hofgarten' },
    ],
    address: {
      street: 'Dorf 18',
      zipCity: '3305 Iffwil',
      phone: '031 761 09 55',
      phoneHref: 'tel:+41317610955',
      email: 'info@seniorenhof.ch',
    },
    facts: [
      { label: 'Ort', value: 'Dorf 18, 3305 Iffwil' },
      { label: 'Plätze', value: 'Rund 32 Bewohnerinnen und Bewohner' },
      { label: 'Wohnformen', value: 'Pflegestudios, Betreutes Wohnen im Hof & Stöckli' },
      { label: 'Treffpunkt', value: 'Offenes Hofcafé mit eigener Hofküche' },
    ],
    shortDescription:
      'Mitten im Dorf Iffwil, umgeben von Wiesen und Obstbäumen, wohnen rund 32 Menschen im ehemaligen Chorrichterhof. Ruhig, ländlich und offen für Besuch.',
    introText:
      'Im Seniorenhof Iffwil leben wir in einer überschaubaren Hausgemeinschaft. Wer hier einzieht, bringt seine eigenen Möbel mit und behält seinen gewohnten Tagesrhythmus. Die offene Hofküche und das Hofcafé bringen Leben ins Haus – Kinder, Nachbarn und Angehörige schauen einfach herein.',
    highlights: [
      'Helle Pflegestudios mit eigenem Bad sowie betreute Wohnungen im Hof und im Stöckli',
      'Offenes Hofcafé und frisch gekochte Mahlzeiten aus der eigenen Hofküche',
      'Ruhige Lage im Dorf, rund 2 km von Jegenstorf und 13 km von Bern entfernt',
      'Tagesgäste, Ferien- und Schnupperaufenthalte sind jederzeit willkommen',
    ],
    tourDescription:
      'Auf dem Rundgang zeigen wir Ihnen die Stube, die offene Hofküche, die Zimmer sowie das Stöckli und den Garten.',
    videoPlaceholderTitle: 'Hausrundgang – Seniorenhof Iffwil',
    videoPlaceholderNote: 'Hier wird das Rundgang-Video durch den Seniorenhof und den Hofgarten eingebunden.',
    directions: {
      summary: 'Iffwil liegt im Berner Fraubrunnenamt, nur wenige Minuten von Jegenstorf und der Autobahnausfahrt Schönbühl entfernt.',
      publicTransport: 'Mit der RBS (S8) bis Jegenstorf, danach mit dem PostAuto oder Rufbus bis «Iffwil, Dorf». Von der Haltestelle sind es zwei Minuten zu Fuss.',
      car: 'Von Bern oder Solothurn über die Ausfahrt Schönbühl Richtung Jegenstorf und Iffwil. Besucherparkplätze gibt es direkt beim Haus.',
      dronePlaceholderTitle: 'Luftaufnahme – Seniorenhof & Dorf Iffwil',
      dronePlaceholderNote: 'Platzhalter für die Drohnenaufnahme des Hofs, des Stöcklis und der umliegenden Wiesen.',
    },
  },
  moosseedorf: {
    id: 'moosseedorf',
    slug: 'seniorenhuus-moosseedorf',
    name: 'Seniorenhuus',
    fullName: 'Seniorenhuus Moosseedorf',
    claim: 'PFLEGT LÄBE AM MOOSSEE',
    logoClaim: 'PFLEGT LÄBE AM MOOSSEE',
    logo: './images/logo-seniorenhuus.svg',
    heroImage: './images/seniorenhuus-aussen.jpg',
    secondaryImage: './images/seniorenhuus-garten.jpg',
    galleryImages: [
      { src: './images/seniorenhuus-aussen.jpg', caption: 'Das Seniorenhuus am Badweg in Moosseedorf' },
      { src: './images/seniorenhuus-garten.jpg', caption: 'Eingangsbereich, Balkone und Gartenanlage' },
      { src: './images/bewohner-gemeinschaft.jpg', caption: 'Gemeinsame Nachmittage in der Stube' },
      { src: './images/alltag-ausflug.jpg', caption: 'Unterwegs im Grünen und Richtung Moossee' },
    ],
    address: {
      street: 'Badweg 5',
      zipCity: '3302 Moosseedorf',
      phone: '031 859 57 34',
      phoneHref: 'tel:+41318595734',
      email: 'info@seniorenhuus.ch',
    },
    facts: [
      { label: 'Ort', value: 'Badweg 5, 3302 Moosseedorf' },
      { label: 'Rahmen', value: 'Kleine, sehr persönliche Hausgemeinschaft' },
      { label: 'Wohnformen', value: 'Pflegeappartements & Betreutes Wohnen' },
      { label: 'Umgebung', value: 'Wenige Gehminuten zum Moossee und ins Dorf' },
    ],
    shortDescription:
      'Ein kleines, ruhiges Haus am Badweg in Moosseedorf – nur ein paar Minuten zu Fuss vom Moossee, von Einkaufsmöglichkeiten und vom Bahnhof entfernt.',
    introText:
      'Seit 2019 gehört das Seniorenhuus am Badweg zum Verbund mit dem Seniorenhof Iffwil. Weil das Haus bewusst klein gehalten ist, kennt man einander vom ersten Tag an. Die helle Gartenstube, der Sitzplatz draussen und die flachen Spazierwege zum Moossee machen den Alltag angenehm und unkompliziert.',
    highlights: [
      'Überschaubare Hausgemeinschaft mitten in Moosseedorf',
      'Helle Pflegeappartements mit viel Tageslicht, teilweise mit Balkon',
      'Flache Wege Richtung Moossee und gute ÖV-Verbindung nach Bern',
      'Gemütliche Gartenstube für Bewohnerinnen, Angehörige und Gäste',
    ],
    tourDescription:
      'Im Rundgang erhalten Sie einen ersten Eindruck von der Gartenstube, den Pflegeappartements und dem Garten am Badweg.',
    videoPlaceholderTitle: 'Hausrundgang – Seniorenhuus Moosseedorf',
    videoPlaceholderNote: 'Hier wird das Rundgang-Video durch das Seniorenhuus eingebunden.',
    directions: {
      summary: 'Ruhig gelegen am Badweg im Zentrum von Moosseedorf, in Gehdistanz zum Moossee.',
      publicTransport: 'Mit der RBS bis Bahnhof Moosseedorf oder mit dem Bus bis «Moosseedorf, Dorf». Von dort gehen Sie rund vier Minuten ebenaus.',
      car: 'Autobahnausfahrt Schönbühl/Moosseedorf (A1/A6), danach Richtung Dorfzentrum und Badweg. Besucherparkplätze befinden sich direkt vor dem Haus.',
      dronePlaceholderTitle: 'Luftaufnahme – Seniorenhuus & Moossee',
      dronePlaceholderNote: 'Platzhalter für die Drohnenaufnahme des Hauses am Badweg mit Blick Richtung Moossee.',
    },
  },
};

export const HERO_SLIDES = [
  {
    id: 'slide-iffwil',
    image: './images/seniorenhof-aussen.jpg',
    alt: 'Seniorenhof Iffwil hinter einer blühenden Wiese mit Mohnblumen',
    eyebrow: 'Seniorenhof Iffwil',
    headline: 'Pflegt läbe im Dorf Iffwil',
    subline: 'Wohnen wie daheim – mit Pflege rund um die Uhr und offenem Hofcafé.',
    objectPosition: 'center 42%',
  },
  {
    id: 'slide-moosseedorf',
    image: './images/seniorenhuus-aussen.jpg',
    alt: 'Seniorenhuus Moosseedorf mit Balkonen und grünem Rasen',
    eyebrow: 'Seniorenhuus Moosseedorf',
    headline: 'Pflegt läbe am Moossee',
    subline: 'Ein kleines, persönliches Haus am Badweg – nah beim Dorf und beim See.',
    objectPosition: 'center 40%',
  },
  {
    id: 'slide-alltag',
    image: './images/alltag-ausflug.jpg',
    alt: 'Bewohnerinnen und Bewohner sitzen bei einem Ausflug im Freien und lachen mit einem Hund',
    eyebrow: 'Senecasa AG',
    headline: 'Pflegt läbe im Dorf und am See',
    subline: 'Zwei familiäre Häuser, in denen man einander kennt und sich Zeit nimmt.',
    objectPosition: 'center 30%',
  },
];
