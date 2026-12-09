import { xml, program, delay } from './xml'

export const init = xml(
  `<block type="init_serial_monitor"><field name="SERIAL_ID">Serial</field><field name="SPEED">9600</field></block>`,
)

export const print = xml(
  `<block type="print_serial_monitor"><field name="SERIAL_ID">Serial</field><field name="NEW_LINE">TRUE</field></block>`,
)

/** Prints the temperature to the serial monitor once per second */
export const example = program(
  `<block type="init_serial_monitor"><field name="SERIAL_ID">Serial</field><field name="SPEED">9600</field></block>`,
  `<block type="print_serial_monitor"><field name="SERIAL_ID">Serial</field><field name="NEW_LINE">TRUE</field>` +
    `<value name="CONTENT"><block type="sensebox_sensor_temp_hum"></block></value>` +
    `<next>${delay(1000)}</next></block>`,
)
