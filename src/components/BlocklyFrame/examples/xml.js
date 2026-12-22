// Helpers for the Blockly XML of the examples in the block docs.
// Block types and field names come from the senseBox Blockly repo
// (src/components/Blockly/blocks, toolbox/ToolboxEsp.jsx).

const NS = 'https://developers.google.com/blockly/xml'

/** Wraps blocks in an <xml> element for the senseBox MCU-S2 */
export const xml = blocks =>
  `<xml xmlns="${NS}" board="MCU-S2">${blocks}</xml>`

/** Setup()/Endlosschleife() block with the given statements */
export const program = (setup, loop, extra = '') =>
  xml(
    `<block type="arduino_functions" x="0" y="0">` +
      (setup ? `<statement name="SETUP_FUNC">${setup}</statement>` : '') +
      (loop ? `<statement name="LOOP_FUNC">${loop}</statement>` : '') +
      `</block>${extra}`,
  )

export const num = n =>
  `<block type="math_number"><field name="NUM">${n}</field></block>`

export const text = t => `<block type="text"><field name="TEXT">${t}</field></block>`

/** "warte … ms" block, optionally followed by more statements */
export const delay = (ms, next = '') =>
  `<block type="time_delay"><value name="DELAY_TIME_MILI">${num(ms)}</value>` +
  (next ? `<next>${next}</next>` : '') +
  `</block>`
