import { writeFileSync } from 'node:fs'
import { performance } from 'node:perf_hooks'
import {
  start,
  makeFile,
  step,
  describe,
  line,
  game,
  pieces,
  active,
  legal,
  use,
  value,
  cap,
  factions,
} from '../src/rules.ts'
import { pairs, random, id, publicCard } from '../src/common.ts'
import { pick } from '../src/bot.ts'
const [tag = 'pilot', variant = active, level = '22', block = '10', n = '10', switchAt = '0', omit = '-1'] =
  process.argv.slice(2)
if (!/^[a-z0-9_-]+$/i.test(tag)) throw Error('Use a simple file name for the trial tag')
const decisionsLog = []
const labels = pairs.map((p) => p.map((i) => factions[i]).join(' + '))
const echo = game === 'Echo'
const inc = (o, k, v = 1) => (o[k] = (o[k] ?? 0) + v)
const rows = [],
  usage = pieces.map((p) => ({ name: p.name, uses: {}, offered: 0, wins: 0, sets: 0 })),
  actions = {},
  stats = {},
  durations = []
let trace = []
function makeDeck(pair, seed) {
  const sides = pairs[pair]
  const f = makeFile(pair, sides[seed % 2])
  const r = random(seed + 9003)
  // Vary copy counts without changing faction size. Use the same setup for each paired run.
  for (const g of sides) {
    const list = pieces.map((_, i) => i).filter((i) => Math.floor(i / (echo ? 5 : 6)) === g)
    const shuffled = list
      .map((k) => [r(), k])
      .sort((a, b) => a[0] - b[0])
      .map((x) => x[1])
    const cards = echo ? [...shuffled.slice(0, 4), shuffled[0]] : [...shuffled, ...shuffled.slice(0, 4)]
    if (list.includes(+omit))
      for (let i = 0; i < cards.length; i++)
        if (cards[i] === +omit) {
          const substitute = shuffled.find((k) => k !== +omit && cards.filter((c) => c === k).length < 2)
          cards[i] = substitute
        }
    f.cards = f.cards.filter((k) => !list.includes(k)).concat(cards)
  }
  return f
}
function play(a, b, seed, flip, reverse) {
  const left = makeDeck(a, seed + 200),
    right = makeDeck(b, seed + 301)
  const f = flip ? [right, left] : [left, right]
  const ord = Number(flip) !== Number(reverse) ? [1, 0] : [0, 1]
  const rng = ord.map((i) => random(seed + 70079 + 3 * i))
  let s = start(seed, f, variant, flip)
  let prev = 0,
    changes = 0,
    mid = 0,
    closing = 0,
    turn = 0,
    decisions = 0,
    old = null
  const leads = [],
    log = [],
    full = rows.length === 0
  let replyCount = 0,
    immediate = 0,
    late = 0,
    dry = 0
  function note() {
    log.push(
      '   ' +
        line(s) +
        ' | ' +
        s.score.join('–') +
        ' | ' +
        s.hand
          .map((h) => h.map((c) => pieces[id(c)].name + (publicCard(c) ? '*' : '')).join(', '))
          .join('  /  '),
    )
  }
  if (full) note()
  while (!s.end) {
    if (++turn > 600) throw Error('unbounded')
    const p = s.turn,
      who = ord[p],
      bot = Number(level[who]),
      opening = s.round
    const choices = legal(s)
    if (choices.length > 1 && !s.keep) decisions++
    const time = performance.now()
    const m = pick(
      s,
      +switchAt && s.round >= +switchAt && who === 0 ? 0 : bot,
      rng[p],
      tag.includes('habit') && who === 0,
    )
    if (durations.length < 20000) durations.push(performance.now() - time)
    if (!s.keep && s.round > cap / 2) {
      late++
      if (!s.hand[p].length) dry++
    }
    if (!s.keep) for (const k of new Set(choices.filter((x) => x.k >= 0).map((x) => x.k))) usage[k].offered++
    const mode = use(s, m),
      card = m.k >= 0 ? m.k : mode === 'burn' ? m.t : -1
    // Audit after choosing. Keep actual outcomes and the hidden deal out of the bot.
    if (tag === 'blind') {
      const code = ({ k, t, d }) => [k, t, d]
      const alternatives = choices.filter((x) => x.k !== m.k || x.t !== m.t || x.d !== m.d)
      const now = (x) => value(step(s, x, true), p, true)
      let alt = null,
        gap = null
      if (!s.keep && alternatives.length) {
        let best = -Infinity
        for (const x of alternatives) {
          const score = now(x)
          if (score > best) {
            best = score
            alt = code(x)
          }
        }
        gap = +(best - now(m)).toFixed(3)
      }
      decisionsLog.push(
        JSON.stringify({
          seed,
          flip,
          turn,
          p,
          round: opening,
          mode,
          files: turn === 1 ? f : undefined,
          held: s.hand[p],
          options: choices.map(code),
          chosen: code(m),
          alt,
          gap,
        }),
      )
    }
    if (card >= 0) inc(usage[card].uses, mode)
    inc(
      actions,
      m.k >= 0
        ? 'piece'
        : mode.startsWith('rival') || mode.startsWith('neutral') || mode.startsWith('own')
          ? 'hail'
          : mode,
    )
    if (echo && m.k >= 0) {
      if (publicCard(s.hand[p][m.d])) {
        replyCount++
        if (old === m.k) immediate++
      }
    }
    if (echo && old !== null && old >= 0 && !s.keep) {
      inc(stats, 'offers')
      if (!choices.some((x) => x.k === old && publicCard(s.hand[p][x.d]))) inc(stats, 'noImmediateReturn')
    }
    if (!echo && m.k >= 0 && m.k !== 14 && mode.startsWith('rival')) inc(stats, 'enemyTargets')
    if (full) log.push('R' + s.round + '  ' + 'AB'[p] + ' [' + s.energy[p] + '] ' + describe(s, m))
    old = m.k
    s = step(s, m)
    if (full && (!s.keep || m.k !== -3)) note()
    const lead = Math.sign(s.score[0] - s.score[1])
    if (lead && prev && lead !== prev) changes++
    if (lead) prev = lead
    if (opening !== s.round || s.end || (s.keep && closing !== opening)) {
      if (closing !== opening) {
        leads.push(lead)
        closing = opening
      }
    }
  }
  mid = leads[Math.floor((leads.length - 1) / 2)] || 0
  const result = Math.sign(s.score[0] - s.score[1])
  for (let p = 0; p < 2; p++)
    for (const k of new Set(f[p].cards)) {
      usage[k].sets++
      if ((p ? -result : result) > 0) usage[k].wins++
    }
  rows.push({
    seed,
    flip,
    pairs: flip ? [b, a] : [a, b],
    seat: ord[0],
    result,
    score: s.score,
    mid,
    changes,
    rounds: s.round,
    turn,
    decisions,
    replyCount,
    immediate,
    late,
    dry,
  })
  if (full)
    trace = [
      'Seed ' + seed + ' · ' + f.map((z) => factions[z.lead] + ' / ' + factions[z.ally]).join(' vs '),
      'A / B hands are shown for audit. * means public.',
      ...log,
    ]
}
let set = 0
for (let a = 0; a < 6; a++)
  for (let b = a; b < 6; b++) {
    for (let j = 0; j < +n; j++) {
      const seed = Number(block) * 100000 + set * 100 + j
      for (const flip of [false, true]) play(a, b, seed, flip, j % 2)
    }
    set++
  }
let sum = (k) => rows.reduce((n, r) => n + r[k], 0),
  avg = (k) => +(sum(k) / rows.length).toFixed(2)
const results = (data) => [
  data.filter((x) => x > 0).length,
  data.filter((x) => x === 0).length,
  data.filter((x) => x < 0).length,
]
const byPair = labels.map((name, i) => ({
  name,
  wdl: results(rows.flatMap((r) => r.pairs.flatMap((p, j) => (p === i ? [r.result * (j ? -1 : 1)] : [])))),
}))
const gaps = rows.map((r) => r.result * (r.seat ? -1 : 1))
const gamePoints = gaps.map((x) => (x + 1) / 2)
const blocks = gamePoints.flatMap((x, i) => (i % 2 ? [(x + gamePoints[i - 1]) / 2] : []))
const mean = blocks.reduce((a, b) => a + b, 0) / blocks.length
const ci =
  1.96 * Math.sqrt(blocks.reduce((a, b) => a + (b - mean) ** 2, 0) / (blocks.length * (blocks.length - 1)))
const summary = {
  tag,
  variant,
  level,
  block: +block,
  n: +n,
  switchAt: +switchAt,
  omit: +omit,
  games: rows.length,
  wdl: results(gaps),
  points: +(mean * 100).toFixed(1),
  ci: +(ci * 100).toFixed(1),
  first: results(rows.map((r) => r.result)),
  byPair,
  rounds: avg('rounds'),
  actionsPerGame: avg('turn'),
  decisions: avg('decisions'),
  changes: avg('changes'),
  trailing: rows.filter((r) => r.mid).length,
  comebacks: rows.filter((r) => r.mid * r.result < 0).length,
  dry: sum('dry'),
  late: sum('late'),
  returns: sum('replyCount'),
  immediate: sum('immediate'),
  actions,
  stats,
  usage,
}
writeFileSync('lab/' + tag + '.json', JSON.stringify(summary, null, 2) + '\n')
writeFileSync('lab/' + tag + '.ndjson', rows.map((r) => JSON.stringify(r)).join('\n') + '\n')
writeFileSync('lab/' + tag + '.txt', trace.map((row) => row.trimEnd()).join('\n') + '\n')
if (decisionsLog.length) writeFileSync('lab/' + tag + '.moves.ndjson', decisionsLog.join('\n') + '\n')
durations.sort((a, b) => a - b)
console.log(
  game,
  tag,
  summary.games,
  summary.wdl,
  summary.points,
  summary.byPair.map((p) => Math.round((100 * (p.wdl[0] + p.wdl[1] / 2)) / p.wdl.reduce((a, b) => a + b))),
  summary.actions,
  'p95 ms',
  durations[Math.floor(0.95 * durations.length)].toFixed(2),
)
