---
sidebar_position: 9
title: Mathematics
hide_title: false
---

import BlocklyFrame from '@site/src/components/BlocklyFrame'

# Mathematics

## General
In Blockly, you have the ability to perform various mathematical operations. You can calculate with numbers, generate random numbers, and map values to a different range.

## Calculating Numbers
In Blockly, you can perform various mathematical calculations. The following blocks are available for this purpose:

**Number**: A number.

<BlocklyFrame
  height={46}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="math_number">
    <field name="NUM">0</field>
  </block>
</xml>`}
/>

**Arithmetic**: Simple mathematical operations.

<BlocklyFrame
  height={56}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="math_arithmetic">
    <field name="OP">ADD</field>
  </block>
</xml>`}
/>

**Mathematical functions**: For example the square root or the absolute value of a number.

<BlocklyFrame
  height={46}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="math_single">
    <field name="OP">ROOT</field>
  </block>
</xml>`}
/>

**Trigonometry**: Trigonometric functions.

<BlocklyFrame
  height={46}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="math_trig">
    <field name="OP">SIN</field>
  </block>
</xml>`}
/>

**Constants**: Mathematical constants.

<BlocklyFrame
  height={46}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="math_constant">
    <field name="CONSTANT">PI</field>
  </block>
</xml>`}
/>

**Number property**: Check numbers.

<BlocklyFrame
  height={56}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="math_number_property">
    <field name="PROPERTY">EVEN</field>
  </block>
</xml>`}
/>

**Increase**: Add a specific value to a number.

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

**Round**: Round a number.

<BlocklyFrame
  height={46}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="math_round">
    <field name="OP">ROUND</field>
  </block>
</xml>`}
/>

**Remainder**: Get the remainder of a division.

<BlocklyFrame
  height={56}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="math_modulo"></block>
</xml>`}
/>

**Constrain**: Limit the range of a number.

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

## Random Numbers
In Blockly, you can generate random numbers. There are two different blocks available for this purpose.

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

With the `integer random value` block, you can generate an integer random value within a defined range.

<BlocklyFrame
  height={46}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="math_random_float"></block>
</xml>`}
/>

With the `random number (0.0-1.0)` block, you can generate a random decimal number between 0.0 and 1.0.

## Mapping Values
With the `Map Value` block, you can map numbers, such as measurement values, to a new range. This is useful when you want to convert your measurement values directly into a percentage between 0 and 100, for example.

<BlocklyFrame
  height={150}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="base_map"></block>
</xml>`}
/>

In the block sections, you need to set the boundaries of the original range and the boundaries of the new range using the `number` blocks.

In the following example, the entire range of the light sensor (from 3 to 200,000 lux) is mapped to a new range from 0 to 100.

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