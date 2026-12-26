// Node 24. No dependencies. This file does not enter the production bundle.
import * as r from '../src/rules.ts'
import { cases, guide, practice } from '../src/content.ts'
import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
const { apply, initial, legal, limit } = r
const all = (n, f = (i) => i) => Array.from({ length: n }, (_, i) => f(i))
let seed = Number(process.argv[2]) >>> 0
assert(seed, 'Supply a positive nonzero seed')
function rand(n) {
  seed ^= seed << 13
  seed ^= seed >>> 17
  seed ^= seed << 5
  return (seed >>> 0) % n
}
function sample(n, k) {
  const bag = all(n)
  return all(k, () => bag.splice(rand(bag.length), 1)[0])
}
const choose = (arr) => arr[rand(arr.length)]
const sum = (xs) => xs.reduce((x, y) => x + y, 0)
// Find the shortest opening for a particular suffix policy. Retain one
// representative for each future-equivalent state at the same depth.
function handoff(c, policy = greedy) {
  const cache = new Map()
  function succeeds(s) {
    if (s.status !== 'live') return s.status === 'won'
    const key = s.t + '|' + signature(s)
    if (!cache.has(key)) cache.set(key, succeeds(apply(s, policy(s))))
    return cache.get(key)
  }
  let frontier = [initial(c)]
  for (let t = 0; t < limit; t++) {
    const next = new Map()
    let finish = false
    for (const s of frontier) {
      if (succeeds(s)) return t
      for (const a of legal(s)) {
        const u = apply(s, a)
        if (u.status === 'won') finish = true
        if (u.status === 'live') next.set(signature(u), u)
      }
    }
    if (finish) return t + 1
    frontier = [...next.values()]
  }
  throw Error('Unsolvable')
}
function best(s, score) {
  let top = -Infinity,
    action
  for (const a of legal(s)) {
    const v = score(s, a)
    if (v > top) {
      action = a
      top = v
    }
  }
  return action
}
const greedy = (s) => best(s, value)
function ahead(s, a) {
  const u = apply(s, a)
  if (u.status !== 'live') return u.status === 'won' ? 1e5 : -1e5
  return (
    value(s, a) +
    Math.max(
      ...legal(u).map((b) => {
        const end = apply(u, b).status
        return end === 'won' ? 1e4 : end === 'lost' ? -1e4 : value(u, b)
      }),
    )
  )
}
function route(c, policy) {
  let s = initial(c)
  while (s.status === 'live') s = apply(s, policy(s))
  return +(s.status === 'won')
}
const signature = (s) => s.crew + ':' + s.tow
const keyOf = (c) => JSON.stringify(c.docks)
const floor = 4
const value = r.weight
const tactical = (s) =>
  best(s, (s, a) => {
    const u = apply(s, a)
    return sum(u.crew.map((n, i) => Math.min(s.c.needs[i], n))) + 0.8 * (s.t < 6 ? u.tow : 0)
  })
function generate() {
  const c = {
    needs: [0, 0, 0],
    docks: all(6, () => {
      const capacity = 4 + rand(3)
      const parties = sample(12, 4).map((n) => ({ job: n % 3, size: 1 + Math.floor(n / 3) }))
      return { capacity, parties }
    }),
  }
  const plans = []
  function visit(s, path, tows, first) {
    if (s.status === 'lost') return
    if (s.status === 'won') {
      if (Math.min(...s.crew) >= 4) plans.push({ path, crew: s.crew, tows, first })
      return
    }
    for (const a of legal(s)) {
      const u = apply(s, a)
      visit(u, [...path, a], tows + Number(r.weight(s, a) > r.dock(s).capacity), first ?? u.crew.join())
    }
  }
  visit(initial(c), [], 0)
  if (!plans.length) return
  const peak = Math.max(...plans.map((x) => sum(x.crew)))
  const targets = plans.filter((x) => Math.min(...x.crew) >= 5 && x.tows > 0 && sum(x.crew) >= peak - 2)
  if (!targets.length) return
  c.needs = choose(targets).crew.slice()
  c.needs[rand(3)]--
  const good = plans.filter((x) => x.crew.every((n, i) => n >= c.needs[i]))
  const openings = new Set(good.map((x) => x.first)).size
  if (openings < 2 || good.length > 18 || good.some((x) => !x.tows)) return
  if (new Set(good.map((x) => x.first.split(',')[2] === '0')).size < 2) return
  // Every winning evacuation must turn down a fuller boat during the first
  // four crossings, even when we count only passengers still needed.
  const necessary = (s) => sum(s.crew.map((n, i) => Math.min(n, c.needs[i])))
  function sacrifice(plan) {
    let s = initial(c)
    for (const a of plan.path.slice(0, 4)) {
      const next = apply(s, a)
      if (legal(s).some((b) => necessary(apply(s, b)) > necessary(next))) return true
      s = next
    }
    return false
  }
  if (!good.every(sacrifice)) return
  return { c, path: choose(good).path, openings, plans: good.length }
}
const mode = process.argv[3] ?? 'blind'
assert(['blind', 'build'].includes(mode))
const rows = []
const seen = new Set(
  [...(mode === 'build' ? cases.slice(0, 24) : cases), guide, ...practice.map((x) => x.scenario)].map(keyOf),
)
if (mode === 'blind') {
  for (const key of ['blind', 'build']) {
    const prior = JSON.parse(readFileSync(new URL('./first/' + key + '.json', import.meta.url), 'utf8'))
    for (const x of prior.rows) seen.add(keyOf(x.c))
  }
}
const wanted = mode === 'blind' ? 24 : 12
let attempts = 0
while (rows.length < wanted) {
  if (++attempts > 700000) throw Error('Generation stalled')
  const x = generate(rows.length)
  if (!x || seen.has(keyOf(x.c))) continue
  const { c, path } = x
  assert.equal(path.reduce(apply, initial(c)).status, 'won')
  const cutoff = handoff(c)
  if (
    mode === 'build' &&
    (cutoff < floor ||
      route(c, tactical) ||
      route(c, (s) => best(s, ahead)) ||
      rows.some((y) => String(y.path) === String(path)))
  )
    continue
  seen.add(keyOf(c))
  rows.push({ ...x, cutoff })
}
// Selection is complete. All policies and suffix probes use identical cases.
for (const x of rows) {
  const { c, path } = x
  x.greedy = route(c, greedy)
  x.two = route(c, (s) => best(s, ahead))
  x.tactical = route(c, tactical)
  x.first = route(c, (s) => legal(s)[0])
  x.random = 0
  for (let i = 0; i < 100; i++) {
    const s = path.slice(0, -3).reduce(apply, initial(c))
    let u = s
    while (u.status === 'live') u = apply(u, choose(legal(u)))
    if (u.status === 'won') x.random++
  }
}
console.log({
  attempts,
  count: rows.length,
  hand: rows.map((x) => x.cutoff),
  wins: ['greedy', 'two', 'tactical', 'first', 'random'].map((k) => sum(rows.map((row) => row[k]))),
})
writeFileSync(
  new URL('./' + mode + '.json', import.meta.url),
  JSON.stringify({ seed: Number(process.argv[2]), attempts, rows }, null, 2) + '\n',
)
