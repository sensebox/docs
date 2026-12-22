---
sidebar_position: 9
title: Mathematik
hide_title: false
---

import BlocklyFrame from '@site/src/components/BlocklyFrame'

# Mathematik

## Allgemeines
In Blockly hast du die Möglichkeit, verschiedene mathematische Operationen durchzuführen. Du kannst Zahlen verrechnen, Zufallszahlen erstellen und Werte auf einen anderen Wertebereich verteilen.

## Zahlen verrechnen
In Blockly kannst du verschiedene mathematische Berechnungn durchführen lassen. Dazu stehen dir folgende Blöcke zur Verfügung:

**Zahl**: Eine Zahl.

<BlocklyFrame
  height={46}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="math_number">
    <field name="NUM">0</field>
  </block>
</xml>`}
/>

**Rechnen**: Einfache mathematische Operationen.

<BlocklyFrame
  height={56}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="math_arithmetic">
    <field name="OP">ADD</field>
  </block>
</xml>`}
/>

**Mathematische Funktionen**: Zum Beispiel die Quadratwurzel oder der Betrag einer Zahl.

<BlocklyFrame
  height={46}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="math_single">
    <field name="OP">ROOT</field>
  </block>
</xml>`}
/>

**Trigonometrie**: Trigonometrische Funktionen.

<BlocklyFrame
  height={46}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="math_trig">
    <field name="OP">SIN</field>
  </block>
</xml>`}
/>

**Konstanten**: Mathematische Konstanten.

<BlocklyFrame
  height={46}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="math_constant">
    <field name="CONSTANT">PI</field>
  </block>
</xml>`}
/>

**Zahleneigenschaft**: Zahlen überprüfen.

<BlocklyFrame
  height={56}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="math_number_property">
    <field name="PROPERTY">EVEN</field>
  </block>
</xml>`}
/>

**Erhöhen**: Einen bestimmten Wert zu einer Zahl addieren.

<BlocklyFrame
  height={50}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="math_change">
    <field name="DIRECTION">+=</field>
    <field name="VAR">x</field>
    <value name="DELTA">
      <block type="math_number">
        <field name="NUM">1</field>
      </block>
    </value>
  </block>
</xml>`}
/>

**Runden**: Eine Zahl runden.

<BlocklyFrame
  height={46}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="math_round">
    <field name="OP">ROUND</field>
  </block>
</xml>`}
/>

**Rest**: Den Rest einer Division angeben.

<BlocklyFrame
  height={56}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="math_modulo"></block>
</xml>`}
/>

**Begrenzen**: Den Wertebereich einer Zahl begrenzen.

<BlocklyFrame
  height={56}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="math_constrain">
    <value name="LOW">
      <block type="math_number">
        <field name="NUM">1</field>
      </block>
    </value>
    <value name="HIGH">
      <block type="math_number">
        <field name="NUM">100</field>
      </block>
    </value>
  </block>
</xml>`}
/>

## Zufallszahlen
In Blockly kannst du dir zufällige Zahlen ausgeben lassen. Dazu stehen dir zwei verschiedene Blöcke zur Verfügung.

<BlocklyFrame
  height={56}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="math_random_int">
    <value name="FROM">
      <block type="math_number">
        <field name="NUM">1</field>
      </block>
    </value>
    <value name="TO">
      <block type="math_number">
        <field name="NUM">100</field>
      </block>
    </value>
  </block>
</xml>`}
/>

Mit dem Block `ganzzahliger Zufallswert` kannst du dir einen ganzzahligen Zufallswert aus einem definierten Wertebereich ausgeben lassen.

<BlocklyFrame
  height={46}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="math_random_float"></block>
</xml>`}
/>

Mit dem Block `Zufallszahl (0.0-1.0)` kannst du eine zufällige Kommazahl zwischen 0.0 und 1.0 ausgeben lassen.

## Werte verteilen
Mit dem `Verteile Wert`-Block kannst du Zahlen, bspw. Messwerte, auf einen neuen Wertebereich verteilen (engl. mappen). Dies ist dann nützlich, wenn du deine Messwerte beispielsweise direkt in einen Prozentwert zwischen 0 und 100 umrechnen möchtest.

<BlocklyFrame
  height={150}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="base_map"></block>
</xml>`}
/>

An den freien Blockabschnitten werden musst die die Grenzen des ursprünglichen und die Grenzen des neuen Wertebreichs mit Hilfe der `Zahl`-Blöcke festlege.

Im folgenden Beispiel wird der gesamte Wertebereich des Hellgikeitssensors (von 3 bis 200.000 Lux) auf einen neuen Wertebereich von 0 bis 100 verteilt.

<BlocklyFrame
  height={470}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="arduino_functions" x="0" y="0">
    <statement name="SETUP_FUNC">
      <block type="sensebox_display_beginDisplay"></block>
    </statement>
    <statement name="LOOP_FUNC">
      <block type="sensebox_display_show">
        <statement name="SHOW">
          <block type="sensebox_display_printDisplay">
            <field name="COLOR">WHITE,BLACK</field>
            <field name="SIZE">1</field>
            <field name="X">0</field>
            <field name="Y">0</field>
            <value name="printDisplay">
              <block type="base_map">
                <value name="NUM">
                  <block type="sensebox_sensor_uv_light">
                    <field name="NAME">Illuminance</field>
                  </block>
                </value>
                <value name="FMIN">
                  <block type="math_number">
                    <field name="NUM">3</field>
                  </block>
                </value>
                <value name="FMAX">
                  <block type="math_number">
                    <field name="NUM">200000</field>
                  </block>
                </value>
                <value name="DMIN">
                  <block type="math_number">
                    <field name="NUM">0</field>
                  </block>
                </value>
                <value name="DMAX">
                  <block type="math_number">
                    <field name="NUM">100</field>
                  </block>
                </value>
              </block>
            </value>
          </block>
        </statement>
        <next>
          <block type="sensebox_display_clearDisplay"></block>
        </next>
      </block>
    </statement>
  </block>
</xml>`}
/>


> - [Blockly.senseBox.de](https://blockly.sensebox.de/)