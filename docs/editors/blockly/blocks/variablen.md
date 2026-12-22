---
sidebar_position: 6
title: Variablen
hide_title: false
---

import BlocklyFrame from '@site/src/components/BlocklyFrame'

# Variablen

## Allgemeines
Variablen sind Platzhalter für Zahlen, Buchstaben und Zeichenketten. Das bedeutet, dass eine Variable **nicht** über den gesamten Programmverlauf gleich bleiben muss. Dies ist besonders dann praktisch, wenn du eine bestimmte Information an verschiedenen Stellen im Programm nutzen möchtest.

Variablen lassen sich durch den `Schreibe Element`-Block definieren.

<BlocklyFrame
  height={50}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <variables>
    <variable type="int" id="varElement">Element</variable>
  </variables>
  <block type="variables_set_dynamic">
    <field name="VAR" id="varElement" variabletype="int">Element</field>
  </block>
</xml>`}
/>

Im Drodown-Menü des Blocks lässt sich die Variable umbenennen und eine neue Variable erstellen.

## Beispiel
Nach einem Fußballspiel soll in einer Variable gespeichert werden, wie viele Tore gefallen sind. Diese Variable wird dann auf dem Display angezeigt.

<BlocklyFrame
  height={366}
  openInBlockly
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <variables>
    <variable type="int" id="varTore">Tore</variable>
  </variables>
  <block type="arduino_functions" x="0" y="0">
    <statement name="SETUP_FUNC">
      <block type="sensebox_display_beginDisplay">
        <next>
          <block type="variables_set_dynamic">
            <field name="VAR" id="varTore" variabletype="int">Tore</field>
            <value name="VALUE">
              <block type="math_number">
                <field name="NUM">3</field>
              </block>
            </value>
          </block>
        </next>
      </block>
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
              <block type="variables_get_dynamic">
                <field name="VAR" id="varTore" variabletype="int">Tore</field>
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

Um das einfache Beispiel etwas zu erweitern, sollen nun live Punkte dazugezählt werden können. Für jedes gefallene Tor muss der eingebaute Knopf auf der MCU einmal gedrückt werden.

<BlocklyFrame
  height={453}
  openInBlockly
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <variables>
    <variable type="int" id="varTore">Tore</variable>
  </variables>
  <block type="arduino_functions" x="0" y="0">
    <statement name="SETUP_FUNC">
      <block type="sensebox_display_beginDisplay">
        <next>
          <block type="variables_set_dynamic">
            <field name="VAR" id="varTore" variabletype="int">Tore</field>
            <value name="VALUE">
              <block type="math_number">
                <field name="NUM">3</field>
              </block>
            </value>
          </block>
        </next>
      </block>
    </statement>
    <statement name="LOOP_FUNC">
      <block type="controls_if">
        <value name="IF0">
          <block type="sensebox_button"></block>
        </value>
        <statement name="DO0">
          <block type="math_change">
            <field name="VAR" id="varTore" variabletype="int">Tore</field>
            <value name="DELTA">
              <block type="math_number">
                <field name="NUM">1</field>
              </block>
            </value>
          </block>
        </statement>
        <next>
          <block type="sensebox_display_show">
            <statement name="SHOW">
              <block type="sensebox_display_printDisplay">
                <field name="COLOR">WHITE,BLACK</field>
                <field name="SIZE">1</field>
                <field name="X">0</field>
                <field name="Y">0</field>
                <value name="printDisplay">
                  <block type="variables_get_dynamic">
                    <field name="VAR" id="varTore" variabletype="int">Tore</field>
                  </block>
                </value>
              </block>
            </statement>
            <next>
              <block type="sensebox_display_clearDisplay"></block>
            </next>
          </block>
        </next>
      </block>
    </statement>
  </block>
</xml>`}
/>

## Datentypen
Je nachdem was in einer Variable gespeichert wird, sollte man den richtigen Datentyp festlegen. Den Datentyp legst du mit Hilfe des `als Zeichen`-Blocks fest. Dieser Block wird an einen `Schreibe Element`-Block angeknüpft. Anschließend wird im freien Blockabschnitt der zu speichernde Wert eingefügt und im Dropdown-Menü der Datentyp gewählt.

![](/img/blockly-bilder/variablen/blockly-variablen-4.svg)


In Blockly gibt es folgende Datentypen:

**Zeichen:**     Für einzelne Textzeichen

**Text:**        Für ganze Wörter oder Sätze

**Boolean:**     Für Werte die entweder wahr oder falsch sind (bzw. 1 oder 0)

**Zahl:**        Für ganze Zahlen von -32.768 bis 32.767

**große Zahl:**  Für große Zahlen von -2.147.483.648 bis 2.147.483.647

**Dezimalzahl:** Für Kommazahlen


> - [Blockly.senseBox.de](https://blockly.sensebox.de/)