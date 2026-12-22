---
sidebar_position: 13
title: Zeit
hide_title: false
---

import BlocklyFrame from '@site/src/components/BlocklyFrame'

# Zeit

## Programmcode unterbrechen


<BlocklyFrame
  height={60}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="time_delay">
    <value name="DELAY_TIME_MILI">
      <block type="math_number">
        <field name="NUM">1000</field>
      </block>
    </value>
  </block>
</xml>`}
/>

<BlocklyFrame
  height={60}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="time_delaymicros">
    <value name="DELAY_TIME_MICRO">
      <block type="math_number">
        <field name="NUM">100</field>
      </block>
    </value>
  </block>
</xml>`}
/>


## Bereits vergangene Zeit
Mit den `Bereits vergangene Zeit`-Blöcken kannst du dir die Zeit, die dein Programmcode bereits läuft, ausgeben lassen. Die Laufzeit wird in Millisekunden oder Microsekunden angegeben.

<BlocklyFrame
  height={46}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="time_millis"></block>
</xml>`}
/>

<BlocklyFrame
  height={46}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="time_micros"></block>
</xml>`}
/>


## Warte für immer
Mit dem `Warte für immer`-Block kannst du dein Programm beenden.

<BlocklyFrame
  height={46}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="infinite_loop"></block>
</xml>`}
/>


## Messintervall
Mit dem Block `Messintervall` kannst du festlegen, wie häufig deine Messwerte übertragen werden. Standardmäßig (also ohne Messintervall-Block) werden die Messwerte sekündlich übertragen.

<BlocklyFrame
  height={83}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="sensebox_interval_timer">
    <field name="name">Interval</field>
    <field name="interval">10000</field>
  </block>
</xml>`}
/>


- [Blockly.senseBox.de](https://blockly.sensebox.de/)

