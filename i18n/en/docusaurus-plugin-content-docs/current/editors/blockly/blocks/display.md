---
title: Display
hide_title: false
---

import BlocklyFrame from '@site/src/components/BlocklyFrame'

# Display

## Allgemeines
In der senseBox ist ein OLED-Display enthalten. Dieses kann benutzt werden, um z.B. Text, Messwerte oder Graphen anzeigen zu lassen.
Das Display hat eine Auflösung von 128x64 Pixeln. Das heißt 128 Pixel in horizontaler Richtung (x-Achse) und 64 Pixel in vertikaler Richtung (y-Achse).

![](/img/blockly-bilder/display/Display.png)

Um Informationen auf dem Display anzeigen zu lassen, muss dieses zuerst im `Setup()` initalisiert werden. Anschließend können in der `Endlosschleife()` die `Zeige auf dem Display`-Schleife und der `Display löschen`-Block platziert werden. Im freien Abschnitt des `Zeige auf Display`-Blocks kann dann anschließend festgelegt werden, was genau angezeigt werden soll. Der `Display löschen`-Block muss hinzugefügt werden, damit verschiedene Informationen nicht übereinander geschrieben werden.

<BlocklyFrame
  height={204}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="arduino_functions" x="0" y="0">
    <statement name="SETUP_FUNC">
      <block type="sensebox_display_beginDisplay"></block>
    </statement>
    <statement name="LOOP_FUNC">
      <block type="sensebox_display_show">
        <next>
          <block type="sensebox_display_clearDisplay"></block>
        </next>
      </block>
    </statement>
  </block>
</xml>`}
/>

## Text/Zahl anzeigen
Um Text oder eine Zahl anzeigen zu lassen, ziehe den `Schreibe Text/Zahl`-Block in den freien Abschnitt des `Zeige auf Display`-Blocks.

<BlocklyFrame
  height={181}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="sensebox_display_printDisplay">
    <field name="COLOR">WHITE,BLACK</field>
    <field name="SIZE">1</field>
    <field name="X">0</field>
    <field name="Y">0</field>
  </block>
</xml>`}
/>

Der `Schreibe Text/Zahl`-Block verfügt über fünf Einstellungsmöglichkeiten:
* **Schriftfarbe:** Hier kannst du wählen ob du mit weißer Schrift auf schwarzem Grund, oder mit schwarzer Schrift auf weißem Grund schreiben möchtest.
* **Schriftgröße:** Hier kannst du einstellen, in welcher Größe dein Text, bzw. deine Zahl angezeigt werden soll. In Schriftgröße 1 ist ein Zeichen 8 Pixel hoch, in Schriftgröße 2 bereits 16 Pixel.
* **x-Koordinate:** Hier legst du fest, an welcher x-Koordinate (siehe Abb. oben) du beginnen möchtest zu schreiben.
* **y-Koordinate:** Hier legst du fest, an welcher y-Koordinate (siehe Abb. oben) du beginnen möchtest zu schreiben.
* **Wert:** An diesen freien Blockabschnitt kann der jeweilige Text, die Zahl oder der Messwert angefügt werden.

<BlocklyFrame
  height={407}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="sensebox_display_printDisplay" x="0" y="0">
    <field name="COLOR">WHITE,BLACK</field>
    <field name="SIZE">1</field>
    <field name="X">0</field>
    <field name="Y">0</field>
    <value name="printDisplay">
      <block type="text">
        <field name="TEXT">Hello World!</field>
      </block>
    </value>
  </block>
  <block type="sensebox_display_printDisplay" x="360" y="0">
    <field name="COLOR">WHITE,BLACK</field>
    <field name="SIZE">1</field>
    <field name="X">0</field>
    <field name="Y">0</field>
    <value name="printDisplay">
      <block type="math_number">
        <field name="NUM">999</field>
      </block>
    </value>
  </block>
  <block type="sensebox_display_printDisplay" x="0" y="200">
    <field name="COLOR">WHITE,BLACK</field>
    <field name="SIZE">1</field>
    <field name="X">0</field>
    <field name="Y">0</field>
    <value name="printDisplay">
      <block type="sensebox_sensor_temp_hum">
        <field name="NAME">Temperature</field>
      </block>
    </value>
  </block>
</xml>`}
/>

## Punkt zeichnen
Um einen Punkt auf dem Display anzeigen zu lassen, ziehe den `Zeichne Punkt`-Block in den freien Abschnitt des `Zeige auf Display`-Blocks.

<BlocklyFrame
  height={155}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="sensebox_display_fillCircle">
    <value name="X">
      <block type="math_number">
        <field name="NUM">0</field>
      </block>
    </value>
    <value name="Y">
      <block type="math_number">
        <field name="NUM">0</field>
      </block>
    </value>
    <value name="Radius">
      <block type="math_number">
        <field name="NUM">0</field>
      </block>
    </value>
    <field name="FILL">TRUE</field>
  </block>
</xml>`}
/>

Der `Zeichne Punkt`-Block verfügt über vier Einstellungsmöglichkeiten:
* **x-Koordinate:** Hier legst du fest, an welcher x-Koordinate (siehe Abb. oben) der Punkt gezeichnet werden soll.
* **y-Koordinate:** Hier legst du fest, an welcher y-Koordinate (siehe Abb. oben) der Punkt gezeichnet werden soll.
* **Radius:**  Hier kannst du den Radius des Kreises in Pixeln festlegen.
* **Ausgefüllt:** Durch setzen oder entfernen des Häkchens legst du fest, ob dein Punkt ausgefüllt, also komplett weiß oder nur seine Kontur gezeichnet werden soll.

## Rechteck zeichnen
Um ein Rechteck auf dem Display anzeigen zu lassen, ziehe den `Zeichne Rechteck`-Block in den freien Abschnitt des `Zeige auf Display`-Blocks.

<BlocklyFrame
  height={181}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="sensebox_display_drawRectangle">
    <value name="X">
      <block type="math_number">
        <field name="NUM">0</field>
      </block>
    </value>
    <value name="Y">
      <block type="math_number">
        <field name="NUM">0</field>
      </block>
    </value>
    <value name="width">
      <block type="math_number">
        <field name="NUM">0</field>
      </block>
    </value>
    <value name="height">
      <block type="math_number">
        <field name="NUM">0</field>
      </block>
    </value>
    <field name="FILL">TRUE</field>
  </block>
</xml>`}
/>

Der `Zeichne Rechteck`-Block verfügt über vier Einstellungsmöglichkeiten:
* **x-Koordinate:** Hier legst du fest, an welcher x-Koordinate (siehe Abb. oben) das Rechteck gezeichnet werden soll.
* **y-Koordinate:** Hier legst du fest, an welcher y-Koordinate (siehe Abb. oben) das Rechteck gezeichnet werden soll.
* **Breite:**  Hier kannst du die Breite des Rechtecks in Pixeln festlegen.
* **Höhe:**  Hier kannst du die Höhe des Rechtseckts in Pixeln festlegen festelegen.
* **Ausgefüllt:** Durch setzen oder entfernen des Häkchens legst du fest, ob dein Rechteck ausgefüllt, also komplett weiß oder nur seine Kontur gezeichnet werden soll.

## Diagramm zeichnen
Um ein Diagramm in Echtzeit aus Messwerten zeichenen zu lassen, ziehe den `Zeichne Diagramm`-Block in den freien Abschnitt des `Zeige auf Display`-Blocks. Auf der x-Achse wird standardmäßig die Zeit abgebildet und auf der y-Achse dein ausgewählter Messwert.

<BlocklyFrame
  height={337}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="sensebox_display_plotDisplay">
    <value name="Title">
      <block type="text"></block>
    </value>
    <value name="YLabel">
      <block type="text"></block>
    </value>
    <value name="XLabel">
      <block type="text"></block>
    </value>
    <value name="XRange1">
      <block type="math_number">
        <field name="NUM">0</field>
      </block>
    </value>
    <value name="XRange2">
      <block type="math_number">
        <field name="NUM">15</field>
      </block>
    </value>
    <value name="YRange1">
      <block type="math_number">
        <field name="NUM">0</field>
      </block>
    </value>
    <value name="YRange2">
      <block type="math_number">
        <field name="NUM">50</field>
      </block>
    </value>
    <value name="XTick">
      <block type="math_number">
        <field name="NUM">5</field>
      </block>
    </value>
    <value name="YTick">
      <block type="math_number">
        <field name="NUM">0</field>
      </block>
    </value>
    <value name="TimeFrame">
      <block type="math_number">
        <field name="NUM">15</field>
      </block>
    </value>
  </block>
</xml>`}
/>

Der `Zeichne Diagramm`-Block ist der umfangreichste Block in der Kategorie `Display`. Er verfügt über elf Einstellungsmöglichkeiten:
* **Title:** In das hier angeknüpfte Textfeld kannst du den Titel deines Diagramms eintragen.
* **Y-Achsenbeschriftung:** In das hier angeknüpfte Textfeld kannst du die Beschriftung der y-Achse eintragen.
* **X-Achsenbeschriftung:** In das hier angeknüpfte Textfeld kannst du die Beschriftung der y-Achse eintragen.

> Achtung: Je länger deine Beschriftungen an x- und y-Achse sind, desto weniger Platz bleibt für das eigentliche Diagramm. Versuche dich bei Beschriftungen am besten auf die Formelzeichen (z.B. T für Temperatur) zu beschränken.

* **X-Wertebereich Anfang:**  Hier legst du den Beginn des Wertebereichs der x-Achse fest.
* **X-Wertebereich Ende:** Hier legst du das Ende des Wertebereichs der x-Achse fest.
* **Y-Wertebereich Anfang:** Hier legst du den Beginn des Wertebereichs der y-Achse fest.
* **Y-Wertebereich Ende:** Hier legst du das Ende des Wertebereichs der y-Achse fest.

> Tipp: Am Wertebereich der x-Achse musst du für ein Standarddiagramm, welches einen Messwert gegen die Zeit aufträgt, nichts verändern. Den Wertebereich der y-Achse solltest du je nach Messwert anpassen.

* **X-Linienabstand:** Hier legst du den Abstand der Hilfslinien auf der x-Achse fest.
* **Y-Linienabstand:** Hier legst du den Abstand der Hilfslinien auf der y-Achse fest.

> Tipp: Bei einem Wert von 0 werden keine Hilfslinien gezeichnet.

* **Zeitabschnitt:** Hier legst du den Zeitabschnitt fest, nachdem dein Diagramm gelöscht und neu begonnen wird. Im Normalfall sollte dieser Wert immer gleich dem Endes des x-Wertebereichs sein.
* **Wert:** An diesem freien Blockabschnitt kann der jeweilige Sensor angeknüpft werden, dessen Messwert auf der y-Achse aufgetragen werden soll.

<BlocklyFrame
  height={363}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="sensebox_display_plotDisplay">
    <value name="Title">
      <block type="text">
        <field name="TEXT">Temperature</field>
      </block>
    </value>
    <value name="YLabel">
      <block type="text">
        <field name="TEXT">T</field>
      </block>
    </value>
    <value name="XLabel">
      <block type="text">
        <field name="TEXT">s</field>
      </block>
    </value>
    <value name="XRange1">
      <block type="math_number">
        <field name="NUM">0</field>
      </block>
    </value>
    <value name="XRange2">
      <block type="math_number">
        <field name="NUM">15</field>
      </block>
    </value>
    <value name="YRange1">
      <block type="math_number">
        <field name="NUM">0</field>
      </block>
    </value>
    <value name="YRange2">
      <block type="math_number">
        <field name="NUM">50</field>
      </block>
    </value>
    <value name="XTick">
      <block type="math_number">
        <field name="NUM">5</field>
      </block>
    </value>
    <value name="YTick">
      <block type="math_number">
        <field name="NUM">0</field>
      </block>
    </value>
    <value name="TimeFrame">
      <block type="math_number">
        <field name="NUM">15</field>
      </block>
    </value>
    <value name="plotDisplay">
      <block type="sensebox_sensor_temp_hum">
        <field name="NAME">Temperature</field>
      </block>
    </value>
  </block>
</xml>`}
/>

> In diesem Beispiel wird die Temperatur gegen die Zeit aufgetragen. Alle 5 Sekunden erscheint eine Hilfsline und nach 15 Sekunden wird das Diagramm gelöscht und neu begonnen, da das Display voll ist.


> - [Blockly.senseBox.de](https://blockly.sensebox.de/)