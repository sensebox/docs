---
sidebar_position: 12
title: Text
hide_title: false
---

import BlocklyFrame from '@site/src/components/BlocklyFrame'

# Text

## Text Field
With the text field block `" "`, you can create text. Write the desired text inside the quotation marks.

<BlocklyFrame
  height={46}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="text"></block>
</xml>`}
/>

## Create Text with
With the `Create Text with` block, you can both convert measurements into text and create combined texts (from multiple text fields, numbers, measurements, or variables).

<BlocklyFrame
  height={71}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="text_join"></block>
</xml>`}
/>

The regular Create-Text-From block can be expanded by clicking the gear icon. You can add more elements by clicking and dragging to create text from multiple components. After editing, you can close the window by clicking the gear icon again.

![](/img/blockly-bilder/text/blockly-text-6.gif)

## Append Text

With the `Append Text` block, you can append text to an existing variable.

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

## Length

With the `Length` block, you can get the length of a text block.

<BlocklyFrame
  height={46}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="text_length"></block>
</xml>`}
/>

> For example, the text block "senseBox" would be 8 units long.

## is empty

With the `is empty` block, you can check if a given text block is empty (has a length of 0). The result is either true (if the given text block is indeed empty) or false (if there are characters in the text block).

<BlocklyFrame
  height={56}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="text_isEmpty"></block>
</xml>`}
/>

> - [Blockly.senseBox.de](https://blockly.sensebox.de/)
