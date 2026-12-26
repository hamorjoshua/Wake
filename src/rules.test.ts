import assert from 'node:assert/strict'
import { test } from 'node:test'
import { guide, line, cases } from './content.ts'
import { initial, apply, legal, seats, weight } from './rules.ts'
test('a tow is available for just one trip', () => {
  const s = apply(initial(guide), 4)
  assert.deepEqual(s.crew, [0, 4, 1])
  assert.equal(seats(s), 6)
  assert.equal(weight(s, 1), 6)
  assert.throws(() => apply({ ...s, tow: 0 }, 1))
  assert.equal(apply(s, 1).tow, 0)
})
test('two pilot parties tow a single skiff', () => {
  const s = initial(cases[0]!)
  const a = legal(s).find((i) => apply(s, i).crew[2] === 5)!
  assert.equal(apply(s, a).tow, 1)
})
test('surplus builders cannot fill a missing medic seat', () => {
  const s = line.reduce(apply, initial({ ...guide, needs: [12, 9, 10] }))
  assert.deepEqual(s.crew, [11, 11, 12])
  assert.equal(s.status, 'lost')
})
