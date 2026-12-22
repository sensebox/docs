---
sidebar_position: 6
title: Variables
hide_title: false
---

import BlocklyFrame from '@site/src/components/BlocklyFrame'

# Variables

## General
Variables are placeholders for numbers, letters, and strings. This means that a variable **does not** need to remain the same throughout the entire program. This is especially useful when you want to use specific information in different parts of the program.

Variables can be defined using the `Set Element` block.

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

In the block's dropdown menu, you can rename the variable or create a new one.

## Example
After a soccer game, the number of goals scored should be stored in a variable. This variable will then be displayed on the screen.

<BlocklyFrame
  height={366}
  openInBlockly
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <variables>
    <variable type="int" id="varTore">goals</variable>
  </variables>
  <block type="arduino_functions" x="0" y="0">
    <statement name="SETUP_FUNC">
      <block type="sensebox_display_beginDisplay">
        <next>
          <block type="variables_set_dynamic">
            <field name="VAR" id="varTore" variabletype="int">goals</field>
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
                <field name="VAR" id="varTore" variabletype="int">goals</field>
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

To expand on the simple example, we now want to be able to add points live. For each goal scored, the built-in button on the MCU must be pressed once.

<BlocklyFrame
  height={453}
  openInBlockly
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <variables>
    <variable type="int" id="varTore">goals</variable>
  </variables>
  <block type="arduino_functions" x="0" y="0">
    <statement name="SETUP_FUNC">
      <block type="sensebox_display_beginDisplay">
        <next>
          <block type="variables_set_dynamic">
            <field name="VAR" id="varTore" variabletype="int">goals</field>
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
            <field name="VAR" id="varTore" variabletype="int">goals</field>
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
                    <field name="VAR" id="varTore" variabletype="int">goals</field>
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

## Data Types
Depending on what is stored in a variable, you should set the correct data type. You set the data type using the `as Character` block. This block is attached to a `Set Element` block. Then, the value to be stored is inserted in the free block section, and the data type is selected from the dropdown menu.

![](/img/blockly-bilder/variablen/blockly-variablen-4.svg)

In Blockly, the following data types are available:

**Character:** For single text characters

**Text:** For whole words or sentences

**Boolean:** For values that are either true or false (or 1 or 0)

**Number:** For whole numbers from -32,768 to 32,767

**Big Number:** For large numbers from -2,147,483,648 to 2,147,483,647

**Decimal:** For decimal numbers

> - [Blockly.senseBox.de](https://blockly.sensebox.de/)
