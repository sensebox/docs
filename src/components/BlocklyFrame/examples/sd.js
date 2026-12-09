import { xml, program, text, delay } from './xml'

export const createFile = xml(
  `<block type="sensebox_sd_create_file"><field name="extension">csv</field><value name="FILENAME">${text('daten')}</value></block>`,
)

export const openFile = xml(
  `<block type="sensebox_sd_open_file"><field name="extension">csv</field><value name="FILENAME">${text('daten')}</value></block>`,
)

export const writeFile = xml(
  `<block type="sensebox_sd_write_file"><field name="linebreak">TRUE</field></block>`,
)

export const exists = xml(
  `<block type="sensebox_sd_exists"><field name="extension">csv</field><value name="FILENAME">${text('daten')}</value></block>`,
)

export const osem = xml(
  `<block type="sensebox_sd_osem"><field name="type">Stationary</field>` +
    `<statement name="DO"><block type="sensebox_sd_save_for_osem"><field name="SensorID">sensorID</field></block></statement></block>`,
)

/** Writes the temperature to daten.csv once per second */
export const example = program(
  `<block type="sensebox_sd_create_file"><field name="extension">csv</field><value name="FILENAME">${text('daten')}</value></block>`,
  `<block type="sensebox_sd_open_file"><field name="extension">csv</field><value name="FILENAME">${text('daten')}</value>` +
    `<statement name="SD"><block type="sensebox_sd_write_file"><field name="linebreak">TRUE</field>` +
    `<value name="DATA"><block type="sensebox_sensor_temp_hum"></block></value></block></statement>` +
    `<next>${delay(1000)}</next></block>`,
)
