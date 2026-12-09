---
sidebar_position: 12
title: Text
hide_title: false
---

import BlocklyFrame from '@site/src/components/BlocklyFrame'

# Text

## Textfeld
Mit dem Textfeld Block `" "` kannst du Text erstellen. Schreibe den gewünschten Text dazu in das Feld zwischen den Anführungszeichen.

<BlocklyFrame
  height={46}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="text"></block>
</xml>`}
/>

## Erstelle Text aus
Mit dem `Erstelle Text aus`-Block kannst du einerseits Messwerte in Text umwandeln und andererseits zusammengesetze Texte (aus mehreren Textfeldern, Zahlen, Messwerten oder Variablen) erstellen.

<BlocklyFrame
  height={71}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="text_join"></block>
</xml>`}
/>

Der normale Erstelle-Text-Aus-Block kann mit einem Klick auf das Zahnrad erweitert werden. Du kannst noch weitere Elemente durch Klicken und Ziehen hinzufügen, um Text aus mehreren Elementen zu erstellen. Nach dem Bearbeiten kann mit einem weiteren Klick auf das Zahnrad das Fenster wieder geschlossen werden.

![](/img/blockly-bilder/text/blockly-text-6.gif)

## Text anhängen

Mit dem `Text anhängen`-Block kannst du Text an eine bestehende Variable anhängen.

<BlocklyFrame
  height={50}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <variables>
    <variable type="String" id="varElement">Element</variable>
  </variables>
  <block type="text_append">
    <field name="VAR" id="varElement" variabletype="String">Element</field>
    <value name="TEXT">
      <block type="text"></block>
    </value>
  </block>
</xml>`}
/>

## Länge

Mit dem `Länge`-Block kannst du dir die Länge eines Textblocks ausgeben lassen.

<BlocklyFrame
  height={46}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="text_length"></block>
</xml>`}
/>

> Der Textblock "senseBox" wäre zum Beispiel 8 Einheiten lang.

## ist leer?

Mit dem `ist leer?`-Block kannst du überprüfen, ob ein gegebener Textblock leer ist (die Länge 0 hat). Das Ergebnis ist entweder wahr (wenn der gegebene Textblock tatsächlich leer ist) oder falsch (wenn sich Zeichen im Textblock befinden).

<BlocklyFrame
  height={56}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="text_isEmpty"></block>
</xml>`}
/>


> - [Blockly.senseBox.de](https://blockly.sensebox.de/)