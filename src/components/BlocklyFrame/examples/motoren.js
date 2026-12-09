import { xml, program, num, delay } from './xml'

const move = (degrees, next = '') =>
  `<block type="sensebox_motors_moveServoMotor"><field name="pin">2</field>` +
  `<value name="degrees">${num(degrees)}</value>` +
  (next ? `<next>${next}</next>` : '') +
  `</block>`

export const begin = xml(
  `<block type="sensebox_motors_beginServoMotor"><field name="pin">2</field></block>`,
)

export const moveServo = xml(move(90))

/** Turns a servo on IO2 back and forth between 0 and 180 degrees */
export const example = program(
  `<block type="sensebox_motors_beginServoMotor"><field name="pin">2</field></block>`,
  move(0, delay(1000, move(180, delay(1000)))),
)
