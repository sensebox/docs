---
sidebar_position: 5
title: Schleifen
hide_title: false
---

import BlocklyFrame from '@site/src/components/BlocklyFrame'

# Schleifen

## Allgemeines
Schleifen gehören zu den wichtigsten Kontrollstrukturen beim Programmieren. Sie helfen dir immer dann, wenn du eine oder mehrere Anweisungen eine gewisse Anzahl von Wiederholungen oft ausführen lassen willst. In Blockly gibt es verschiedene Arten von Schleifen, deren Funktionsweisen allerdings immer sehr ähnlich sind. Du findest alle Schleifen in der gleichnamigen Kategorie in der Toolbox.

## Wiederhole X mal Schleife
Die einfachste Schleife ist die `Wiederhole X mal`-Schleife. In ihr werden alle Befehle innerhalb der Schleife X-mal wiederholt.

<BlocklyFrame
  height={93}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="controls_repeat_ext">
    <value name="TIMES">
      <block type="math_number">
        <field name="NUM">10</field>
      </block>
    </value>
  </block>
</xml>`}
/>

## Wiederhole solange Schleife
Die zweite  Schleife ist die `Wiederhole solange/bis`-Schleife. Die in der Schleife eingefügten Befehle werden nur dann ausgeführt, wenn eine im freien Blockabschnitt angeknüpfte Bedingung zutrifft/wahr ist. Im Dropdown-Menü des Blockst lässt sich auswählen, ob die Befehle ausgeführt werden sollen **bis** eine Bedingung zutrifft, oder **solange** eine Bedindung zutrifft.

<BlocklyFrame
  height={83}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="controls_whileUntil"></block>
</xml>`}
/>

## Schleife mit Laufvariable
Die dritte Schleife wird mithilfe einer Laufvariable umgesetzt, die auch innerhalb des Programms eingesetzt werden kann. Zuerst wird eine Variable mit einem Startwert initialisiert und ein Maximalwert für sie festgelegt. Dann wird die Laufvariable nach jedem Durchgang um die angegebene Zahl erhöht. So kann für jeden Zustand der Laufvariable eine Anweisung festgelegt werden.

<BlocklyFrame
  height={93}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <variables>
    <variable type="int" id="varI">i</variable>
  </variables>
  <block type="controls_for">
    <field name="VAR" id="varI" variabletype="int">i</field>
    <value name="FROM">
      <block type="math_number">
        <field name="NUM">1</field>
      </block>
    </value>
    <value name="TO">
      <block type="math_number">
        <field name="NUM">10</field>
      </block>
    </value>
    <value name="BY">
      <block type="math_number">
        <field name="NUM">1</field>
      </block>
    </value>
  </block>
</xml>`}
/>


> - [Blockly.senseBox.de](https://blockly.sensebox.de/)