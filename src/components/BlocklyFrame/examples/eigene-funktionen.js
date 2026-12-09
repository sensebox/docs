import { xml, program, delay } from './xml'

const led = (state, next = '') =>
  `<block type="io_builtin_led"><field name="BUILT_IN_LED">7</field>` +
  `<value name="STATE"><block type="io_highlow"><field name="STATE">${state}</field></block></value>` +
  (next ? `<next>${next}</next>` : '') +
  `</block>`

const blinkDefinition = (x, y) =>
  `<block type="custom_function_define" x="${x}" y="${y}">` +
  `<field name="FUNC_NAME">blinken</field><field name="RETURN_TYPE">void</field>` +
  `<field name="PARAM1_NAME"></field><field name="PARAM1_TYPE">none</field>` +
  `<field name="PARAM2_NAME"></field><field name="PARAM2_TYPE">none</field>` +
  `<field name="PARAM3_NAME"></field><field name="PARAM3_TYPE">none</field>` +
  `<statement name="FUNC_BODY">${led('HIGH', delay(500, led('LOW', delay(500))))}</statement>` +
  `</block>`

export const define = xml(
  `<block type="custom_function_define"><field name="FUNC_NAME">meineFunktion</field><field name="RETURN_TYPE">void</field></block>`,
)

export const call = xml(
  `<block type="custom_function_call"><field name="FUNC_NAME">meineFunktion</field></block>`,
)

export const callExpression = xml(
  `<block type="custom_function_call_expression"><field name="FUNC_NAME">meineFunktion</field></block>`,
)

/** Defines "blinken" once and calls it in the loop */
export const example = program(
  '',
  `<block type="custom_function_call"><field name="FUNC_NAME">blinken</field></block>`,
  blinkDefinition(420, 0),
)
