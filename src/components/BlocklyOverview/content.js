// Texts of the Blockly overview page, one entry per Docusaurus locale.
// Images are shared between the languages (see static/img/blockly/).

const de = {
  header: {
    title: 'senseBox Blockly',
    lead: 'Mit senseBox Blockly stecken Schüler:innen Programme aus Blöcken zusammen, statt Code zu tippen. Blockly erzeugt daraus Arduino-Code, kompiliert ihn und überträgt ihn direkt aus dem Browser auf das Board.',
    start: "Los geht's",
    imageTitle: 'Die Blockly-Oberfläche',
    imageAlt:
      'Die Blockly-Oberfläche mit Werkzeugkasten, Arbeitsfläche und Code-Ansicht',
  },
  links: {
    blockly: 'Blockly öffnen ↗',
    tutorials: 'Tutorials ↗',
    github: 'GitHub ↗',
  },
  tabs: {
    categories: 'Kategorien',
    features: 'Funktionen',
  },
  categories: {
    title: 'Jede Farbe ist eine Kategorie',
    intro:
      'Der Werkzeugkasten sortiert die Blöcke nach Themen. Sensorblöcke kennen die Pins und Ports des gewählten Boards, sodass nichts von Hand eingetragen werden muss. Ein Klick auf eine Kategorie öffnet ihre Seite in der Doku.',
    names: {
      sensors: 'Sensoren',
      led: 'LED',
      display: 'Display',
      web: 'Datenübertragung',
      lora: 'LoRa',
      sd: 'SD',
      text: 'Text',
      logic: 'Logik',
      loops: 'Schleifen',
      time: 'Zeit',
      math: 'Mathematik',
      variables: 'Variablen',
      functions: 'Eigene Funktionen',
      serial: 'Seriell',
      io: 'Eingang/Ausgang',
      motors: 'Motoren',
      webserver: 'Webserver',
      audio: 'Audio',
    },
    note: 'Die Kategorien entsprechen dem Werkzeugkasten der senseBox MCU S2. Seriell, Eingang/Ausgang, Motoren, Webserver und Audio findest du dort unter „Erweitert“. Bei anderen Boards sieht der Werkzeugkasten etwas anders aus.',
  },
  features: {
    title: 'Mehr als eine Arbeitsfläche',
    items: [
      {
        img: 'code-example-image.webp',
        alt: 'Der Arduino-Quellcode neben den Blöcken, umschaltbar zwischen Arduino und XML',
        title: 'Code-Ansicht',
        text: 'Neben den Blöcken steht der erzeugte Arduino-C++-Code, auf Wunsch auch als XML. So sieht man, was jeder Block im Programm bewirkt.',
      },
      {
        img: 'sharing-example-image.webp',
        alt: 'Dialog „Programm teilen“ mit Link und QR-Code',
        title: 'Speichern und teilen',
        text: 'Programme per Link oder QR-Code an die Klasse weitergeben, als Datei herunterladen oder im Konto speichern.',
      },
      {
        img: 'code-editor-example-image.webp',
        alt: 'Der Code-Editor mit einem Arduino-Sketch für die senseBox MCU S2',
        title: 'Code-Editor',
        linkLabel: 'Code-Editor öffnen ↗',
        text: 'Wer weiter will, schreibt Arduino-Code direkt im Editor, kompiliert ihn und überträgt ihn wie gewohnt auf die senseBox.',
      },
      {
        img: 'gallery-example-image.webp',
        alt: 'Galerie mit Beispielprojekten, gefiltert nach Board',
        title: 'Galerie',
        linkLabel: 'Galerie öffnen ↗',
        text: 'Fertige Beispielprojekte zum Öffnen, Ausprobieren und Weiterbauen, gefiltert nach Board.',
      },
      {
        img: 'machine-learing-example-image.webp',
        alt: 'Machine-Learning-Übersicht mit Orientierungen, Zaubersprüchen und Bildern',
        title: 'Teachable senseBox',
        linkLabel: 'Teachable senseBox öffnen ↗',
        text: 'Eigene KI-Modelle für Bewegungen, Gesten und Bilder trainieren und auf die senseBox bringen.',
      },
      {
        img: 'tutorial-example-image.webp',
        alt: 'Tutorial-Übersicht mit Suche, Schwierigkeitsstufen und Tutorial-Karten',
        title: 'Tutorials',
        linkLabel: 'Tutorials öffnen ↗',
        text: 'Schritt-für-Schritt-Anleitungen führen durch erste Projekte, sortiert nach Jahrgangsstufe, Fach und Schwierigkeit. Mit dem Tutorial-Builder erstellen Lehrkräfte eigene.',
      },
    ],
  },
  close: {
    title: 'Direkt im Browser ausprobieren',
    text: 'Blockly öffnen, Board wählen und den ersten Sensorwert auf dem Display anzeigen. Ein Konto braucht man erst zum Speichern in der Cloud.',
    openBlockly: 'Blockly öffnen',
    tutorials: 'Tutorials ansehen',
  },
}

const en = {
  header: {
    title: 'senseBox Blockly',
    lead: 'With senseBox Blockly, students build programs from blocks instead of typing code. Blockly turns them into Arduino code, compiles it and uploads it to the board straight from the browser.',
    start: "Let's go",
    imageTitle: 'The Blockly interface',
    imageAlt: 'The Blockly interface with toolbox, workspace and code view',
  },
  links: {
    blockly: 'Open Blockly ↗',
    tutorials: 'Tutorials ↗',
    github: 'GitHub ↗',
  },
  tabs: {
    categories: 'Categories',
    features: 'Features',
  },
  categories: {
    title: 'Every colour is a category',
    intro:
      'The toolbox sorts the blocks by topic. Sensor blocks know the pins and ports of the selected board, so nothing has to be entered by hand. Click a category to open its page in the docs.',
    names: {
      sensors: 'Sensors',
      led: 'LED',
      display: 'Display',
      web: 'Data transfer',
      lora: 'LoRa',
      sd: 'SD',
      text: 'Text',
      logic: 'Logic',
      loops: 'Loops',
      time: 'Time',
      math: 'Math',
      variables: 'Variables',
      functions: 'Custom functions',
      serial: 'Serial',
      io: 'Input/Output',
      motors: 'Motors',
      webserver: 'Web server',
      audio: 'Audio',
    },
    note: 'The categories match the toolbox of the senseBox MCU S2. Serial, Input/Output, Motors, Web server and Audio are under “Advanced” there. The toolbox looks slightly different for other boards.',
  },
  features: {
    title: 'More than a workspace',
    items: [
      {
        img: 'code-example-image.webp',
        alt: 'The Arduino source code next to the blocks, switchable between Arduino and XML',
        title: 'Code view',
        text: 'The generated Arduino C++ code is shown next to the blocks, also as XML if you like. So you can see what each block does in the program.',
      },
      {
        img: 'sharing-example-image.webp',
        alt: '“Share program” dialog with link and QR code',
        title: 'Save and share',
        text: 'Share programs with the class via link or QR code, download them as a file or save them in your account.',
      },
      {
        img: 'code-editor-example-image.webp',
        alt: 'The code editor with an Arduino sketch for the senseBox MCU S2',
        title: 'Code editor',
        linkLabel: 'Open code editor ↗',
        text: 'If you want to go further, write Arduino code directly in the editor, compile it and upload it to the senseBox as usual.',
      },
      {
        img: 'gallery-example-image.webp',
        alt: 'Gallery with example projects, filtered by board',
        title: 'Gallery',
        linkLabel: 'Open gallery ↗',
        text: 'Ready-made example projects to open, try out and build on, filtered by board.',
      },
      {
        img: 'machine-learing-example-image.webp',
        alt: 'Machine learning overview with orientations, spells and images',
        title: 'Teachable senseBox',
        linkLabel: 'Open Teachable senseBox ↗',
        text: 'Train your own AI models for movements, gestures and images and bring them to the senseBox.',
      },
      {
        img: 'tutorial-example-image.webp',
        alt: 'Tutorial overview with search, difficulty levels and tutorial cards',
        title: 'Tutorials',
        linkLabel: 'Open tutorials ↗',
        text: 'Step-by-step guides lead through first projects, sorted by grade, subject and difficulty. Teachers can create their own with the tutorial builder.',
      },
    ],
  },
  close: {
    title: 'Try it right in your browser',
    text: 'Open Blockly, choose a board and show your first sensor value on the display. You only need an account to save to the cloud.',
    openBlockly: 'Open Blockly',
    tutorials: 'View tutorials',
  },
}

export default { de, en }
