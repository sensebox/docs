---
sidebar_position: 5
title: Loops
hide_title: false
---

import BlocklyFrame from '@site/src/components/BlocklyFrame'

# Loops

## General
Loops are one of the most important control structures in programming. They help you whenever you want to repeat one or more instructions a certain number of times. In Blockly, there are different types of loops, but their functionalities are always very similar. You can find all loops in the corresponding category in the toolbox.

## Repeat X Times Loop
The simplest loop is the `Repeat X Times` loop. In it, all commands within the loop are repeated X times.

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

## Repeat While Loop
The second loop is the `Repeat While/Until` loop. The commands inserted in the loop are only executed if a condition attached to the free block section is met/true. In the block's dropdown menu, you can select whether the commands should be executed **until** a condition is met, or **while** a condition is met.

<BlocklyFrame
  height={83}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="controls_whileUntil"></block>
</xml>`}
/>

## Loop with Counter Variable
The third loop is implemented using a counter variable, which can also be used within the program. First, a variable is initialized with a start value and a maximum value is set for it. Then, the counter variable is increased by the specified number after each iteration. This way, an instruction can be set for each state of the counter variable.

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
