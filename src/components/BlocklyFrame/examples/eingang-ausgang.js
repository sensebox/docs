import { xml, program, num } from './xml'

const highLow = state =>
  `<block type="io_highlow"><field name="STATE">${state}</field></block>`

export const digitalWrite = xml(
  `<block type="io_digitalwrite"><field name="PIN">2</field><value name="STATE">${highLow('HIGH')}</value></block>`,
)

export const digitalRead = xml(
  `<block type="io_digitalread"><field name="PIN">2</field></block>`,
)

export const builtinLed = xml(
  `<block type="io_builtin_led"><field name="BUILT_IN_LED">7</field><value name="STATE">${highLow('HIGH')}</value></block>`,
)

export const analogWrite = xml(
  `<block type="io_analogwrite"><field name="PIN">2</field><value name="NUM">${num(128)}</value></block>`,
)

export const analogRead = xml(
  `<block type="io_analogread"><field name="PIN">2</field></block>`,
)

export const analogReadMillivolt = xml(
  `<block type="io_analogreadmillivolt"><field name="PIN">IO3_2</field></block>`,
)

export const highLowBlock = xml(highLow('HIGH'))

export const pulseIn = xml(
  `<block type="io_pulsein"><field name="PULSETYPE">HIGH</field><field name="PULSEPIN">2</field></block>`,
)

/** The built-in LED lights up while a button on IO2 is pressed */
export const example = program(
  '',
  `<block type="io_builtin_led"><field name="BUILT_IN_LED">7</field>` +
    `<value name="STATE"><block type="io_digitalread"><field name="PIN">2</field></block></value></block>`,
)
