import { test } from 'node:test'
import assert from 'node:assert/strict'
import { legal, start, apply, makeFile, pieces, active, variants, sample, step } from './rules.ts'
import { pick } from './bot.ts'
import { other, random, pass, move } from './common.ts'

test('every variant terminates, preserves previous states and exposes all pieces', () => {
  const seen = new Set<number>()
  for (const variant of variants) {
    for (let seed = 0; seed < 30; seed++) {
      const r = random(seed * 551)
      let s = start(seed, [makeFile(seed % 6), makeFile((seed + 2) % 6)], variant)
      let n = 0
      while (!s.end) {
        assert.ok(++n < 600)
        const a = legal(s)
        assert.ok(a.length)
        const m = a[Math.floor(r() * a.length)]!
        if (m.k >= 0) seen.add(m.k)
        const previous = JSON.stringify(s)
        const next = apply(s, m)
        assert.equal(JSON.stringify(s), previous)
        assert.ok(next.score.every((x, i) => x >= s.score[i as 0 | 1]))
        assert.ok(next.energy.every((x) => x >= 0))
        assert.deepEqual(next, step(s, m))
        s = next
      }
      assert.deepEqual(legal(s), [])
    }
  }
  assert.equal(seen.size, pieces.length)
})
test('malformed plays are rejected', () => {
  const s = start(21, [makeFile(2), makeFile(3)])
  assert.throws(() => apply(s, move(88, 493)))
  assert.throws(() => apply(s, move(pass, 2)))
})
test('changing an unseen deal and seed cannot change the chosen action', () => {
  for (let n = 1; n <= 14; n++) {
    const s = start(n, [makeFile(n % 6), makeFile((n + 1) % 6)], active)
    const q = other(s.turn)
    const t = sample(s, random(5555 + n))
    t.seed = 45123
    t.stock[s.turn].reverse()
    assert.equal(t.hand[q].length, s.hand[q].length)
    for (const level of [1, 2, 3]) assert.deepEqual(pick(t, level, random(11)), pick(s, level, random(11)))
  }
})
test('a fresh deal replays after a save round trip and swaps the seats of the same files', () => {
  const files = [makeFile(1), makeFile(4)] as const
  const s = start(95, [...files], active)
  const t = start(95, [files[1], files[0]], active, true)
  assert.deepEqual(s.stock[0], t.stock[1])
  assert.deepEqual(s.hand[1], t.hand[0])
  const m = pick(s, 2, random(75))
  assert.deepEqual(apply(s, m), apply(JSON.parse(JSON.stringify(s)), m))
})
