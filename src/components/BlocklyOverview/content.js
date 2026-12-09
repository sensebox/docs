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
    steps: 'Ablauf',
    boards: 'Boards',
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
  steps: {
    title: 'Vom Block zum Board in drei Schritten',
    intro:
      'Alles läuft im Browser. Der Code wird auf dem senseBox-Compiler übersetzt, das fertige Programm landet per USB auf dem Board.',
    items: [
      {
        img: 'schritt-1-bloecke.svg',
        alt: 'Ein Block wird aus dem Werkzeugkasten gezogen',
        title: 'Blöcke zusammenstecken',
        text: 'Blöcke aus dem Werkzeugkasten auf die Arbeitsfläche ziehen und in den Setup- oder Loop-Block stecken. Nur passende Blöcke rasten ein.',
      },
      {
        img: 'schritt-2-kompilieren.svg',
        alt: 'Dialog beim Kompilieren',
        title: 'Kompilieren',
        text: 'Ein Klick schickt den erzeugten Arduino-Code an den Compiler. Fehler zeigt Blockly direkt an.',
      },
      {
        img: 'schritt-3-uebertragen.svg',
        alt: 'Upload auf die senseBox',
        title: 'Auf die senseBox übertragen',
        text: 'Das Programm geht per WebSerial oder über die senseBox Connect App auf das Board und läuft sofort los.',
      },
    ],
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
  boards: {
    title: 'Für welche senseBox?',
    intro:
      'Beim Start wählt man das Board. Blockly passt danach Werkzeugkasten, Pins und Compiler-Einstellungen an.',
    head: { board: 'Board', chip: 'Chip', status: 'Status' },
    active: 'aktiv',
    maintenance: 'nur Wartung',
    eyeNote: 'Board mit Kamera',
  },
  close: {
    title: 'Direkt im Browser ausprobieren',
    text: 'Blockly öffnen, Board wählen und den ersten Sensorwert auf dem Display anzeigen. Ein Konto braucht man erst zum Speichern in der Cloud.',
    openBlockly: 'Blockly öffnen',
    tutorials: 'Tutorials ansehen',
  },
  placeholderNote:
    'Alle Bilder auf dieser Seite sind Platzhalter für Screenshots der Oberfläche.',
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
    steps: 'Workflow',
    boards: 'Boards',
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
  steps: {
    title: 'From block to board in three steps',
    intro:
      'Everything runs in the browser. The code is translated on the senseBox compiler, and the finished program is uploaded to the board via USB.',
    items: [
      {
        img: 'schritt-1-bloecke.svg',
        alt: 'A block is dragged out of the toolbox',
        title: 'Snap blocks together',
        text: 'Drag blocks from the toolbox onto the workspace and snap them into the setup or loop block. Only matching blocks fit together.',
      },
      {
        img: 'schritt-2-kompilieren.svg',
        alt: 'Dialog while compiling',
        title: 'Compile',
        text: 'One click sends the generated Arduino code to the compiler. Blockly shows errors right away.',
      },
      {
        img: 'schritt-3-uebertragen.svg',
        alt: 'Upload to the senseBox',
        title: 'Upload to the senseBox',
        text: 'The program reaches the board via WebSerial or the senseBox Connect app and starts running immediately.',
      },
    ],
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
  boards: {
    title: 'Which senseBox?',
    intro:
      'You choose the board at the start. Blockly then adjusts the toolbox, pins and compiler settings.',
    head: { board: 'Board', chip: 'Chip', status: 'Status' },
    active: 'active',
    maintenance: 'maintenance only',
    eyeNote: 'Board with camera',
  },
  close: {
    title: 'Try it right in your browser',
    text: 'Open Blockly, choose a board and show your first sensor value on the display. You only need an account to save to the cloud.',
    openBlockly: 'Open Blockly',
    tutorials: 'View tutorials',
  },
  placeholderNote:
    'All images on this page are placeholders for screenshots of the interface.',
}

export default { de, en }
