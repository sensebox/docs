---
sidebar_position: 13
title: Time
hide_title: false
---

import BlocklyFrame from '@site/src/components/BlocklyFrame'

# Time

## Interrupt Program Code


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


## Elapsed Time
With the `Elapsed Time` blocks, you can display the time your program has been running. The runtime is given in milliseconds or microseconds.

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


## Wait Forever
With the `Wait Forever` block, you can stop your program.

<BlocklyFrame
  height={46}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="infinite_loop"></block>
</xml>`}
/>


## Interval
With the `Interval` block, you can set how often your measurements are transmitted. By default (without the Measurement Interval block), the measurements are transmitted every second.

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

