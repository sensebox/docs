---
sidebar_position: 7
title: Entscheidungen
hide_title: false
---

import BlocklyFrame from '@site/src/components/BlocklyFrame'

# Logik

## Entscheidungen
Entscheidungen oder Verzweigungn in Programmen gehören zu den wichtigsten Kontrollstrukturen beim Programmieren. Sie ermöglichen dir, dein Programm auf verschiedene Bedingungen reagieren zu lassen.

### Wenn, mache Beziehung
Der `wenn, mache`-Block verfügt über zwei freie Blockabschnitte `wenn` und `mache`.

<BlocklyFrame
  height={105}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU">
  <block type="controls_if"></block>
</xml>`}
/>

Die Aktionen, die am freien Blockabschnitt `mache` angeknüpft sind, werden nur dann ausgeführt, wenn die am Blockabschnitt `wenn` angeknüpfte Bedingung erfüllt ist.

Zum Beispiel soll die eingebaute LED auf der senseBox MCU eingeschaltet werden, **wenn* der eingebaute Button gedrückt wird.

<BlocklyFrame
  height={111}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU">
  <block type="controls_if">
    <value name="IF0">
      <block type="sensebox_button">
        <field name="FUNCTION">isPressed</field>
        <field name="PIN">0</field>
      </block>
    </value>
    <statement name="DO0">
      <block type="sensebox_led">
        <field name="PIN">7</field>
        <field name="STAT">HIGH</field>
      </block>
    </statement>
  </block>
</xml>`}
/>


Befehle, die nach dem `wenn, mache`-Block hinzugefügt wurden, werden auf jeden Fall ausgeführt, auch wenn die Bedingung zuvor nicht erfüllt wurde.

### Sonst
Mit einem Klick auf das kleine Zahnrad oben links im `wenn, mache`-Block kannst du den Block um einen `sonst`-Blockabschnitt erweitern. Befehle die in diesem Blockabschnitt abgelegt werden, werden nur dann ausgeführt wenn die Bedingung zuvor **nicht** erfüllt wurde. Wurde die Bedingung erfüllt, werden sie übersprungen.

Zum Beispiel soll hier die eingebaute LED 1 nur dann leuchten, **wenn** der eingebaute Button gedrückt wird und **sonst** die eingebaute LED 2.

<BlocklyFrame
  height={177}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU">
  <block type="controls_if">
    <mutation else="1"></mutation>
    <value name="IF0">
      <block type="sensebox_button">
        <field name="FUNCTION">isPressed</field>
        <field name="PIN">0</field>
      </block>
    </value>
    <statement name="DO0">
      <block type="sensebox_led">
        <field name="PIN">8</field>
        <field name="STAT">LOW</field>
        <next>
          <block type="sensebox_led">
            <field name="PIN">7</field>
            <field name="STAT">HIGH</field>
          </block>
        </next>
      </block>
    </statement>
    <statement name="ELSE">
      <block type="sensebox_led">
        <field name="PIN">8</field>
        <field name="STAT">HIGH</field>
      </block>
    </statement>
  </block>
</xml>`}
/>


### Verzweigungen
Mit einem Klick auf das kleine Zahnrad oben links im `wenn, mache`-Block kannst du den Block um einen `sonst wenn`-Blockabschnitt erweitern. Nun wird zuerst die oberste `wenn` Bedingung überprüft, sollte diese nicht erfüllt sein wird die darauf folgende `sonst wenn` Bedingung überprüft. So werden nur die Befehle ausgeführt, deren zugehörige Bedingung erfüllt ist.
Im Vergleich zur `sonst` Bedingung kannst du so mehr als zwei Bedingungen festlegen.

Zum Beispiel soll je nach Temperatur eine LED angeschaltet werden. Bei Temperaturen unter 0°C soll LED 1, bei genau 0°C LED 2 und bei Temperaturen über 0°C LED 3 angeschaltet werden.

<BlocklyFrame
  height={484}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU">
  <block type="controls_if">
    <mutation elseif="2"></mutation>
    <value name="IF0">
      <block type="logic_compare">
        <field name="OP">LT</field>
        <value name="A">
          <block type="sensebox_sensor_temp_hum">
            <field name="NAME">Temperature</field>
          </block>
        </value>
        <value name="B">
          <block type="math_number">
            <field name="NUM">0</field>
          </block>
        </value>
      </block>
    </value>
    <statement name="DO0">
      <block type="sensebox_led">
        <field name="PIN">1</field>
        <field name="STAT">HIGH</field>
        <next>
          <block type="sensebox_led">
            <field name="PIN">2</field>
            <field name="STAT">LOW</field>
            <next>
              <block type="sensebox_led">
                <field name="PIN">3</field>
                <field name="STAT">LOW</field>
              </block>
            </next>
          </block>
        </next>
      </block>
    </statement>
    <value name="IF1">
      <block type="logic_compare">
        <field name="OP">EQ</field>
        <value name="A">
          <block type="sensebox_sensor_temp_hum">
            <field name="NAME">Temperature</field>
          </block>
        </value>
        <value name="B">
          <block type="math_number">
            <field name="NUM">0</field>
          </block>
        </value>
      </block>
    </value>
    <statement name="DO1">
      <block type="sensebox_led">
        <field name="PIN">1</field>
        <field name="STAT">LOW</field>
        <next>
          <block type="sensebox_led">
            <field name="PIN">2</field>
            <field name="STAT">HIGH</field>
            <next>
              <block type="sensebox_led">
                <field name="PIN">3</field>
                <field name="STAT">LOW</field>
              </block>
            </next>
          </block>
        </next>
      </block>
    </statement>
    <value name="IF2">
      <block type="logic_compare">
        <field name="OP">GT</field>
        <value name="A">
          <block type="sensebox_sensor_temp_hum">
            <field name="NAME">Temperature</field>
          </block>
        </value>
        <value name="B">
          <block type="math_number">
            <field name="NUM">0</field>
          </block>
        </value>
      </block>
    </value>
    <statement name="DO2">
      <block type="sensebox_led">
        <field name="PIN">1</field>
        <field name="STAT">LOW</field>
        <next>
          <block type="sensebox_led">
            <field name="PIN">2</field>
            <field name="STAT">LOW</field>
            <next>
              <block type="sensebox_led">
                <field name="PIN">3</field>
                <field name="STAT">HIGH</field>
              </block>
            </next>
          </block>
        </next>
      </block>
    </statement>
  </block>
</xml>`}
/>


## Operatoren
In Blockly hast du die Möglichkeit verschiedene logische Operatoren zu benutzen um z.B. Messwerte zu vergleichen. Mit Hilfe dieser Operatoren lassen sich außerdem durch logische Verknüpfungen komplexere logische Ausdrücke formulieren.

### Logische Vergleiche
Mit dem Block für `logische Vergleiche` lassen sich Werte vergleichen.

<BlocklyFrame
  height={56}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU">
  <block type="logic_compare">
    <field name="OP">EQ</field>
  </block>
</xml>`}
/>


Der Block bietet eine Auswahl aus sechs Operatoren:

______________________________________________________________________________
| Operator              | Mathematik |
| :-------------------: | :----------: |
| gleich | = |
| ungleich | ≠ |
| kleiner | {'<'} |
| größer | {'>'} |
| kleiner oder gleich | &le; |
| größer oder gleich | &ge; |
______________________________________________________________________________ 

### Logische Verknüpfungen
Mit dem Block für `logische Verknüpfungen` lassen sich komplexere logische Ausdrücke formulieren. Zum Beispiel eine Lampe, die nur dann leuchtet, wenn zwei Bedingungen zutreffen.

<BlocklyFrame
  height={56}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU">
  <block type="logic_operation">
    <field name="OP">AND</field>
  </block>
</xml>`}
/>


Der Block bietet eine Auswahl zwischen den Operatoren `und` und `oder`.

`Und` verknüpft zwei Bedingungen miteinander, sodass beide erfüllt werden müssen, damit der gesamte Ausdruck als wahr gewertet wird.

`Oder` verknüpft zwei Bedingungen miteinander, sodass nur eine der beiden wahr sein muss, damit der gesamte Ausdruck als wahr gewertet wird.

### nicht-Block
Mit dem `nicht`-Block lassen sich Ausdrücke verneinen. Eine Bedingung ist wahr wenn der Eingabewert falsch ist und falsch wenn sie wahr ist.

<BlocklyFrame
  height={46}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU">
  <block type="logic_negate"></block>
</xml>`}
/>


### teste-Block
Mit dem `teste`-Block lässt sich eine Bedingung überprüfen und Aktionen festlegen, die je nach Ergebnis ausgeführt werden.

<BlocklyFrame
  height={98}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU">
  <block type="logic_ternary"></block>
</xml>`}
/>


- [Blockly.senseBox.de](https://blockly.sensebox.de/)

