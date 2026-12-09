---
sidebar_position: 6
title: Audio
hide_title: false
---

import BlocklyFrame from '@site/src/components/BlocklyFrame'

# Audio


## Spiele Ton
Mit dem `Spiele Ton`-Block kannst du Töne abspielen lassen. Unter __Pin__ wird der verwendete Pin ausgewählt und im Blockabschnitt __Frequenz__ die gewünschte Frequenz des Tons angegeben.

<BlocklyFrame
  height={60}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="io_tone">
    <value name="FREQUENCY">
      <shadow type="math_number">
        <field name="NUM">220</field>
      </shadow>
    </value>
  </block>
</xml>`}
/>

> Je größer die Frequenz eines Tones, desto höher höhrt er sich an.

## Schalte Ton aus
Mit dem `Schalte Ton aus`-Block kannst du einen Ton wieder ausschalten.

<BlocklyFrame
  height={50}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="io_notone"></block>
</xml>`}
/>


> - [Blockly.senseBox.de](https://blockly.sensebox.de/)