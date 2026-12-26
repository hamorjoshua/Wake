import { destinations } from './view.ts'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { apply, burn, cost, fee, hail, legal, makeFile, nearest, start, wreck } from './rules.ts'
import { move, pass } from './common.ts'
function coast(variant = 'claim') {
  const s = start(17, [makeFile(4), makeFile(1)], variant)
  s.energy = [5, 4]
  s.hand = [
    [0, 1, 2, 3, 4, 8, 12, 14, 20, 23],
    [1, 6, 12, 14],
  ]
  s.fog = [1, 3, 0, 0]
  s.ships = [{ num: 1, dist: 1, lane: 0, flag: 1, crew: 2, cargo: 4 }]
  return s
}
test('a wrecker can steal a landing and later grapple the cargo', () => {
  let s = apply(coast(), move(23, 0, 1))
  assert.equal(s.ships[0]!.flag, 0)
  assert.equal(wreck(s, s.ships[0]!), true)
  s = apply(apply(s, move(pass)), move(pass))
  assert.deepEqual(s.score, [3, 0])
  assert.equal(s.dead, 6)
  assert.equal(s.loot[1], 4)
  s = apply(s, move(pass))
  s = apply(s, move(12, 1))
  assert.deepEqual(s.score, [7, 0])
  assert.equal(s.loot[1], 0)
})
test('one hail and one burn, and a new action cancels the previous pass', () => {
  let s = apply(coast(), move(hail, 0))
  s = apply(s, move(hail, 0))
  assert.equal(
    legal(s).some((m) => m.k === hail),
    false,
  )
  s = apply(s, move(pass))
  s = apply(s, move(burn, 1))
  assert.equal(s.energy[1], 4)
  assert.equal(s.passed, false)
  s = apply(s, move(pass))
  assert.ok(!legal(s).some((m) => m.k === burn))
})
test('permanent ownership changes neither the crew effect nor its price', () => {
  for (const variant of ['claim', 'owned']) {
    const s = apply(coast(variant), move(2, 0))
    assert.equal(s.ships[0]!.flag, variant === 'owned' ? 1 : 0)
    assert.equal(s.ships[0]!.crew, 4)
    assert.equal(s.energy[0], 4)
  }
})
test('complete the whole tide before comparing victory totals', () => {
  let s = coast()
  s.score = [29, 28]
  s.ships.push({ num: 2, lane: 2, crew: 2, cargo: 3, dist: 1, flag: 0 })
  s = apply(apply(s, move(pass)), move(pass))
  assert.equal(s.end, true)
  assert.deepEqual(s.score, [32, 32])
})
test('nearest breaks distance ties by arrival and lamps clear from next tide', () => {
  let s = coast()
  s.ships.push({ ...s.ships[0]!, num: 2 })
  assert.equal(nearest(s, 0), 0)
  s = apply(s, move(1, 0))
  assert.equal(s.fog[0], 1)
  assert.deepEqual(
    s.ships.map((h) => h.flag),
    [0, 1],
  )
  s = apply(apply(s, move(pass)), move(pass))
  assert.ok(s.fog[0]! <= 1)
})
test('skim never takes a flag and pilot settles before a reply', () => {
  let s = apply(coast(), move(14, 0))
  assert.equal(s.ships[0]!.flag, 1)
  assert.equal(s.score[0], 2)
  s = apply(coast(), move(3, 0))
  assert.deepEqual(s.score, [4, 0])
  assert.equal(s.ships.length, 0)
})
test('Tithe spends the common dead, draws before discarding, and cannot draw itself', () => {
  const s = coast()
  s.stock[0] = []
  s.spent[0] = [6, 15]
  const t = apply(s, move(20))
  assert.equal(t.energy[0], 6)
  assert.equal(t.dead, 2)
  assert.deepEqual(t.spent[0], [20])
  assert.equal(t.hand[0].includes(20), false)
})
test('mixing cost is visible, bridge only for the specified pair', () => {
  let s = coast('mix')
  assert.equal(cost(s, 23), 2)
  s = apply(s, move(23, 0, 1))
  s = apply(s, move(pass))
  assert.equal(cost(s, 20), 0)
  s = coast('bridge')
  s.fog[0] = 4
  assert.equal(fee(s, s.ships[0]!), 3)
  s.ships[0]!.flag = 0
  assert.equal(fee(s, s.ships[0]!), 4)
})
test('in Lee Shore, Pilot and Muster preserve flags, including at settlement', () => {
  let s = coast('coast')
  s.ships[0]!.flag = 1
  s = apply(s, move(4, 0))
  assert.equal(s.ships[0]!.crew, 3)
  assert.equal(s.ships[0]!.flag, 1)
  assert.equal(s.hand[0].length, 10)
  s = apply(apply(s, move(pass)), move(3, 0))
  assert.deepEqual(s.score, [0, 4])
})
test('the extra wreck coin is paid to either ordering of Wreckers and Drowned', () => {
  for (const lead of [1, 3]) {
    let s = coast('coast')
    s.files[0] = makeFile(4, lead)
    s.fog[0] = 5
    s = apply(s, move(hail, 0))
    s = apply(apply(s, move(pass)), move(pass))
    assert.deepEqual(s.score, [4, 0])
    assert.equal(s.loot[0], 4)
  }
})

test('coast plays commit without a ship and Siren offers only the chosen ship’s exits', () => {
  for (const k of [5, 10, 16, 20, 21]) assert.deepEqual(destinations([move(k)], move(k)), [])
  const choices = [move(23, 0, 1), move(23, 1, 0), move(23, 1, 2)]
  assert.deepEqual(destinations(choices, choices[1]!), [
    { lane: 'West', index: 1 },
    { lane: 'Bay', index: 2 },
  ])
})
