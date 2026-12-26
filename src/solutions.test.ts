import assert from 'node:assert/strict'
import { test } from 'node:test'
import { cases, guide, line, practice, lessons } from './content.ts'
import { initial, apply, legal, type State, weight, type Scenario } from './rules.ts'
import { empty, logRun, restore } from './save.ts'

// These routes are test fixtures only. Keep them out of the browser bundle.
const wins = [
  [4, 3, 4, 2, 2, 2],
  [0, 5, 4, 4, 0, 2],
  [0, 4, 1, 3, 4, 1],
  [2, 3, 4, 3, 5, 2],
  [0, 1, 5, 4, 1, 0],
  [5, 5, 4, 1, 1, 3],
  [1, 2, 4, 1, 5, 2],
  [4, 3, 2, 0, 5, 1],
  [3, 5, 4, 4, 4, 1],
  [2, 1, 2, 4, 4, 2],
  [2, 1, 2, 1, 5, 1],
  [3, 1, 4, 3, 1, 0],
  [3, 2, 1, 4, 3, 3],
  [1, 1, 0, 3, 2, 1],
  [5, 1, 2, 5, 1, 3],
  [4, 2, 4, 1, 1, 1],
  [2, 1, 1, 5, 3, 0],
  [4, 4, 5, 5, 5, 1],
  [0, 1, 4, 4, 3, 0],
  [2, 3, 3, 3, 5, 4],
  [3, 0, 3, 2, 1, 3],
  [1, 1, 3, 4, 5, 5],
  [5, 4, 5, 1, 4, 5],
  [4, 1, 5, 4, 3, 3],
  [5, 3, 1, 4, 2, 0],
  [2, 5, 4, 0, 4, 0],
  [0, 3, 4, 1, 5, 4],
  [2, 1, 0, 0, 2, 1],
  [2, 5, 0, 1, 2, 4],
  [2, 2, 0, 3, 3, 2],
  [4, 5, 4, 0, 4, 2],
  [0, 5, 2, 1, 2, 3],
  [1, 3, 5, 2, 2, 4],
  [5, 0, 4, 4, 3, 0],
  [2, 5, 1, 3, 3, 0],
  [1, 1, 3, 2, 0, 3],
]
// A greedy player takes the highest immediate value, breaking ties in menu order.
function value(s: State, a: number) {
  return weight(s, a)
}
function greedy(c: Scenario) {
  const path: number[] = []
  let s = initial(c)
  while (s.status === 'live') {
    const a = legal(s).reduce((x, y) => (value(s, y) > value(s, x) ? y : x))
    path.push(a)
    s = apply(s, a)
  }
  return path
}

const finishes = [
  [4, 5],
  [1, 0, 1, 2],
]

function verify(c: Scenario, path: number[], outcome: 'won' | 'lost') {
  let s = initial(c)
  for (const a of path) {
    assert.ok(legal(s).includes(a))
    const before = structuredClone(s)
    const next = apply(s, a)
    assert.deepEqual(s, before)
    assert.throws(() => apply(s, -1))
    s = next
  }
  assert.equal(s.status, outcome)
  assert.deepEqual(legal(s), [])
  assert.throws(() => apply(s, 0))
}
test('36 distinct challenges and winning routes', () => {
  assert.equal(cases.length, 36)
  assert.equal(new Set(cases.map((c) => JSON.stringify(c))).size, 36)
  assert.equal(new Set(wins.map((p) => p.join())).size, 36)
  cases.forEach((c, i) => verify(c, wins[i]!, 'won'))
})
test('immediate reward routes fail in each challenge', () => {
  cases.forEach((c) => verify(c, greedy(c), 'lost'))
})
test('the guide and both practice endings can be completed', () => {
  assert.equal(lessons.length, line.length)
  verify(guide, line, 'won')
  practice.forEach((p, i) => {
    assert.equal(p.prefix.reduce(apply, initial(p.scenario)).status, 'live')
    verify(p.scenario, p.prefix.concat(finishes[i]!), 'won')
  })
})
test('a win survives retries and an export history that fills up', () => {
  const data = empty()
  const entry = data.records[0]!
  entry.path = wins[0]!
  logRun(data, 'won')
  entry.path = greedy(cases[0]!)
  for (let i = 0; i < 102; i++) logRun(data, 'lost')
  const copy = restore(JSON.stringify(data))
  assert.equal(copy.log.length, 100)
  assert.equal(copy.records[0]!.first, 'won')
  assert.equal(copy.records[0]!.won, true)
  assert.equal(copy.records[0]!.attempts, 103)
})
