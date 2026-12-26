import {
  type Base,
  type File,
  type Pair,
  type Move,
  type Side,
  type Rng,
  base,
  checked,
  clonePair,
  id,
  move,
  other,
  pairs,
  pass,
  payoff,
  random,
  shuffled,
  sides,
  sorted,
} from './common.ts'
export const game = 'Wake',
  rival = 'Kit',
  unit = 'Round',
  resource = 'oil',
  goal = 30,
  cap = 12
export const factions = ['Keepers', 'Wreckers', 'Salvors', 'Drowned']
export const lanes = ['West', 'Reef', 'Bay', 'East']
export const pieces = (
  [
    ['Lantern', 1, 'Clear two fog. Claim the nearest ship.'],
    ['Lamp', 2, 'Raise a lamp. Claim the nearest ship.'],
    ['Lifeboat', 1, 'Add two crew.'],
    ['Pilot', 3, 'Advance one step. Resolve arrivals immediately.'],
    ['Muster', 2, 'Add one crew to each ship here. Claim them all. Draw one.'],
    ['Harbour Day', 3, 'Claim all ships one step out.'],
    ['Murk', 1, 'Add two fog. Claim the nearest ship.'],
    ['False Light', 2, 'Move one lane right, wrapping to West.'],
    ['Douse', 1, 'Remove a lamp. Add one fog and draw one.'],
    ['Press Gang', 1, 'Lose one crew to the drowned.'],
    ['Storm', 2, 'Add two fog to every lane.'],
    ['Mutiny', 2, 'Lose up to two crew. Draw one.'],
    ['Grapple', 1, 'Take up to four salvage as coins.'],
    ['Overload', 2, 'Add two cargo. Lose one crew.'],
    ['Skim', 1, 'Take up to two cargo as coins. Leave the flag alone.'],
    ['Tow', 1, 'Load all local salvage as cargo.'],
    ['Auction', 2, 'Take one coin per lane with salvage. Draw one.'],
    ['Anchor', 1, 'Move back one step.'],
    ['Toll', 1, 'Add one fog plus one per two drowned, up to four total.'],
    ['Haunt', 1, 'Lose one crew plus one per two drowned, up to four total.'],
    ['Tithe', 0, 'Spend two drowned. Draw two and gain one oil.'],
    ['Ferryman', 1, 'Spend two drowned for three coins.'],
    [
      'Ghost Ship',
      2,
      'Launch a claimed crewless ship two steps out. Cargo is one plus half the drowned, rounded down.',
    ],
    ['Siren', 1, 'Move to another lane tied for most fog.'],
  ] as [string, number, string][]
).map(([name, cost, text]) => ({ name, cost, text }))
export const group = (k: number) => Math.floor(k / 6)
export const fileSize = 20,
  maxCopies = 2
export function makeFile(index: number, lead?: number): File {
  const [a, b] = pairs[index]!
  return {
    lead: lead ?? a,
    ally: lead === b ? a : b,
    cards: [a, b].flatMap((f) => [0, 1, 2, 3, 4, 5, 0, 1, 2, 3].map((i) => 6 * f + i)),
  }
}
export const hail = -2,
  burn = -3
export type Ship = { lane: number; dist: number; crew: number; cargo: number; flag: number; num: number }
export type State = Base & {
  ships: Ship[]
  fog: number[]
  lamps: number[]
  loot: number[]
  dead: number
  nextId: number
  arrivals: number
  call: Pair<boolean>
  fuel: Pair<boolean>
  used: Pair<boolean>
  cycles: Pair<number>
  variant: string
  keep: false
}
export const variants = [
  'claim',
  'owned',
  'bridge',
  'mix',
  'storm',
  'pilot',
  'treaty',
  'bounty',
  'rescue',
  'coast',
  'signal',
  'haze',
  'muster',
  'plain',
]
export const active = 'coast'
export function start(seed: number, files: Pair<File>, variant: string = active, flip = false): State {
  const s: State = {
    ...base(seed, files, flip),
    variant,
    ships: [],
    fog: [0, 0, 0, 0],
    lamps: [0, 0, 0, 0],
    loot: [0, 0, 0, 0],
    dead: 4,
    nextId: 1,
    arrivals: 0,
    call: [true, true],
    fuel: [true, true],
    used: [false, false],
    cycles: [0, 0],
    keep: false,
  }
  open(s)
  return s
}
function draw(s: State, p: Side, count: number) {
  while (count--) {
    if (!s.stock[p].length) {
      if (!s.spent[p].length) return
      s.cycles[p]++
      s.stock[p] = shuffled(s.spent[p], random(s.seed + 10007 * s.cycles[p] + s.keys[p] * 127))
      s.spent[p] = []
    }
    s.hand[p].push(s.stock[p].pop()!)
  }
}
function open(s: State) {
  const r = random(s.seed + s.round * 4099)
  const count = r() < 0.4 ? 2 : 1
  for (let i = 0; i < count; i++) {
    const flag = s.variant === 'owned' ? s.arrivals % 2 : -1
    s.arrivals++
    s.ships.push({
      lane: Math.floor(4 * r()),
      dist: 3,
      crew: 1 + Math.floor(3 * r()),
      cargo: 1 + Math.floor(5 * r()),
      flag,
      num: s.nextId++,
    })
  }
  s.fog[Math.floor(4 * r())]!++
  s.fog = s.fog.map((f, i) => Math.max(0, f - s.lamps[i]!))
  for (const p of sides) {
    s.energy[p] = Math.min(2, s.energy[p]) + Math.min(7, s.round + 1)
    draw(s, p, 2)
  }
  s.turn = s.round % 2 === 1 ? 0 : 1
  s.passed = false
  s.call = [true, true]
  s.fuel = [true, true]
  s.used = [false, false]
}
export const wreck = (s: State, h: Ship) => s.fog[h.lane]! > h.crew
export function bonus(s: State, h: Ship) {
  const f = s.files[h.flag as Side]
  if (!f || ![1, 3].every((g) => f.lead === g || f.ally === g)) return 0
  if (['bridge', 'treaty', 'coast', 'signal', 'haze'].includes(s.variant)) return 1
  return ['bounty', 'rescue'].includes(s.variant) ? 2 : 0
}
export const fee = (s: State, h: Ship) => (wreck(s, h) ? 3 + bonus(s, h) : h.cargo)
function settle(s: State, h: Ship) {
  if (h.flag >= 0) s.score[h.flag as Side] += fee(s, h)
  if (wreck(s, h)) {
    s.dead += h.crew
    s.loot[h.lane]! += h.cargo
  }
}
export const cost = (s: State, k: number) =>
  pieces[k]!.cost + Number(s.variant === 'mix' && !s.used[s.turn] && group(k) !== s.files[s.turn].lead)
export const kind = (k: number) =>
  k === burn
    ? 'burn'
    : k === pass
      ? 'pass'
      : [5, 10, 16, 20, 21].includes(k)
        ? 'all'
        : [0, 1, 4, 6, 8, 12, 18, 22].includes(k)
          ? 'lane'
          : 'ship'
export function nearest(s: State, lane: number) {
  let best = -1
  for (const [i, h] of s.ships.entries())
    if (h.lane === lane && (best < 0 || h.dist < s.ships[best]!.dist)) best = i
  return best
}
export function legal(s: State) {
  const opts: Move[] = []
  if (s.end || s.closed) return opts
  opts.push(move(pass))
  const p = s.turn,
    H = s.hand[p],
    fog = Math.max(...s.fog)
  if (s.call[p] && s.energy[p] && s.variant !== 'owned')
    s.ships.forEach((h, i) => {
      if (h.flag !== p) opts.push(move(hail, i))
    })
  for (let i = 0; i < H.length; i++) {
    const k = H[i]!
    if (H.indexOf(k) !== i) continue
    if (s.fuel[p]) opts.push(move(burn, k))
    if (cost(s, k) > s.energy[p]) continue
    switch (kind(k)) {
      case 'lane':
        for (let l = 0; l < 4; l++) {
          if (
            (k === 0 && !s.fog[l] && nearest(s, l) < 0) ||
            (k === 4 && nearest(s, l) < 0) ||
            (k === 8 && !s.lamps[l]) ||
            (k === 12 && !s.loot[l])
          )
            continue
          opts.push(move(k, l))
        }
        break
      case 'ship':
        for (let j = 0; j < s.ships.length; j++) {
          const h = s.ships[j]!
          if (
            ([9, 11, 13, 19].includes(k) && !h.crew) ||
            (k === 14 && !h.cargo) ||
            (k === 15 && !s.loot[h.lane])
          )
            continue
          if (k === 23) {
            for (let l = 0; l < 4; l++) if (l !== h.lane && s.fog[l] === fog) opts.push(move(k, j, l))
          } else opts.push(move(k, j))
        }
        break
      case 'all':
        if (
          (k === 5 && (s.variant === 'owned' || !s.ships.some((h) => h.dist === 1 && h.flag !== p))) ||
          ([20, 21].includes(k) && s.dead < 2)
        )
          continue
        opts.push(move(k))
    }
  }
  return opts
}
export function step(prev: State, m: Move, search = false): State {
  const p = prev.turn,
    { k, t, d } = m
  if (k === pass && !prev.passed) return { ...prev, passed: true, turn: other(p) }
  const s: State = {
    ...prev,
    hand: clonePair(prev.hand),
    energy: [...prev.energy],
    score: [...prev.score],
    ships: prev.ships.map((h) => ({ ...h })),
    fog: prev.fog.slice(),
    lamps: prev.lamps.slice(),
    loot: prev.loot.slice(),
    turn: other(p),
    passed: false,
    used: [...prev.used],
    call: [...prev.call],
    fuel: [...prev.fuel],
  }
  function copySupply() {
    s.stock = clonePair(prev.stock)
    s.spent = clonePair(prev.spent)
    s.cycles = [...prev.cycles]
  }
  if (k === pass) {
    s.ships = s.ships.filter((h) => {
      if (--h.dist) return true
      settle(s, h)
      return false
    })
    s.end = s.round === cap || Math.max(...s.score) >= goal
    if (s.end || search) {
      s.closed = true
      return s
    }
    copySupply()
    s.round++
    open(s)
    return s
  }
  if (k === burn) {
    s.fuel[p] = false
    s.energy[p]++
    s.hand[p].splice(s.hand[p].indexOf(t), 1)
    s.spent = clonePair(prev.spent)
    s.spent[p].push(t)
    return s
  }
  if (k === hail) {
    s.call[p] = false
    s.energy[p]--
  } else {
    s.energy[p] -= cost(prev, k)
    if (group(k) !== s.files[p].lead) s.used[p] = true
    s.hand[p].splice(s.hand[p].indexOf(k), 1)
  }
  const claim = (h?: Ship) => {
    if (h && s.variant !== 'owned') h.flag = p
  }
  const h = s.ships[t]!
  if (
    kind(k) === 'ship' &&
    k !== 14 &&
    !(k === 3 && ['pilot', 'treaty', 'rescue', 'coast', 'signal', 'haze', 'plain'].includes(s.variant))
  )
    claim(h)
  if ([0, 1, 6].includes(k) || (k === 18 && ['signal', 'haze'].includes(s.variant)))
    claim(s.ships[nearest(s, t)])
  const souls = Math.min(4, 1 + Math.floor(s.dead / 2))
  switch (k) {
    case 0:
      s.fog[t] = Math.max(0, s.fog[t]! - 2)
      break
    case 1:
      s.lamps[t]!++
      break
    case 2:
      h.crew += 2
      break
    case 3:
      if (!--h.dist) {
        settle(s, h)
        s.ships.splice(t, 1)
      }
      break
    case 4:
      for (const v of s.ships)
        if (v.lane === t) {
          v.crew++
          if (!['coast', 'haze', 'rescue', 'plain', 'muster'].includes(s.variant)) claim(v)
        }
      break
    case 5:
      for (const v of s.ships) if (v.dist === 1) claim(v)
      break
    case 6:
      s.fog[t]! += 2
      break
    case 7:
      h.lane = (h.lane + 1) % 4
      break
    case 8:
      s.lamps[t]!--
      s.fog[t]!++
      break
    case 9:
      h.crew--
      s.dead++
      break
    case 10:
      s.fog = s.fog.map((f) => f + 2)
      break
    case 11:
      h.crew = Math.max(0, h.crew - 2)
      break
    case 12: {
      const n = Math.min(4, s.loot[t]!)
      s.loot[t]! -= n
      s.score[p] += n
      break
    }
    case 13:
      h.cargo += 2
      h.crew--
      break
    case 14: {
      const n = Math.min(2, h.cargo)
      h.cargo -= n
      s.score[p] += n
      break
    }
    case 15:
      h.cargo += s.loot[h.lane]!
      s.loot[h.lane] = 0
      break
    case 16:
      s.score[p] += s.loot.filter(Boolean).length
      break
    case 17:
      h.dist++
      break
    case 18:
      s.fog[t]! += souls
      break
    case 19:
      h.crew = Math.max(0, h.crew - souls)
      break
    case 20:
      s.dead -= 2
      s.energy[p]++
      break
    case 21:
      s.dead -= 2
      s.score[p] += 3
      break
    case 22:
      s.ships.push({ lane: t, flag: p, dist: 2, crew: 0, cargo: 1 + Math.floor(s.dead / 2), num: s.nextId++ })
      break
    case 23:
      h.lane = d
      break
  }
  if (k >= 0) {
    if ([4, 8, 11, 16, 20].includes(k) || (k === 10 && s.variant === 'storm')) {
      copySupply()
      draw(s, p, k === 20 ? 2 : 1)
    } else s.spent = clonePair(prev.spent)
    s.spent[p].push(k)
  }
  s.end = Math.max(...s.score) >= goal
  return s
}
export const apply = (s: State, m: Move) => checked(s, m, legal, step)
export function sample(s: State, r: Rng): State {
  const p = s.turn,
    q = other(p),
    hand = clonePair(s.hand),
    stock = clonePair(s.stock)
  const pool = shuffled(sorted(hand[q].concat(stock[q])), r)
  hand[q] = pool.splice(0, hand[q].length)
  stock[q] = pool
  stock[p] = shuffled(sorted(stock[p]), r)
  return { ...s, seed: Math.floor(r() * 1e9), hand, stock }
}
export function value(s: State, p: Side, greedy = false) {
  let v = payoff(s, p)
  if (s.end) return Math.sign(v) * 200 + v
  for (const h of s.ships)
    if (h.flag >= 0)
      v += (h.flag === p ? 1 : -1) * fee(s, h) * (h.dist === 1 ? 1 : h.dist === 2 ? 0.43 : 0.19)
  if (!greedy && !s.closed) {
    const q = other(p)
    v +=
      0.13 * (s.energy[p] - s.energy[q]) +
      0.23 * (s.hand[p].length - s.hand[q].length) +
      0.37 * (Number(s.call[p]) - Number(s.call[q]))
  }
  return v
}
export function bias(s: State, m: Move) {
  if (kind(m.k) !== 'ship') return 0
  return s.ships[m.t]!.cargo === Math.max(...s.ships.map((h) => h.cargo)) ? 0.65 : 0
}
export function keepValue(_s: State, _m: Move) {
  return 0
}
export function describe(s: State, m: Move) {
  const { k, t, d } = m
  if (k === pass) return 'Pass'
  if (k === burn) return 'Burn ' + pieces[t]!.name
  const target = kind(k) === 'ship' ? ' #' + s.ships[t]!.num : kind(k) === 'lane' ? ' · ' + lanes[t] : ''
  return (k === hail ? 'Hail' : pieces[k]!.name) + target + (d >= 0 ? ' → ' + lanes[d] : '')
}
export function use(s: State, m: Move) {
  if (m.k === burn) return 'burn'
  if (kind(m.k) === 'ship') {
    const h = s.ships[m.t]!
    return (
      (h.flag === -1 ? 'neutral' : h.flag === s.turn ? 'own' : 'rival') + (h.dist === 1 ? ' near' : ' far')
    )
  }
  if (kind(m.k) === 'lane') return nearest(s, m.t) < 0 ? 'empty lane' : 'traffic'
  return m.k === pass ? 'pass' : 'coast'
}
export const line = (s: State) =>
  'fog ' +
  s.fog.join('/') +
  ' · salvage ' +
  s.loot.join('/') +
  ' · drowned ' +
  s.dead +
  ' · ' +
  s.ships
    .map(
      (h) =>
        '#' +
        h.num +
        ' ' +
        lanes[h.lane] +
        ' d' +
        h.dist +
        ' ' +
        (h.flag < 0 ? '–' : h.flag ? 'B' : 'A') +
        ' ' +
        h.crew +
        ' crew/' +
        h.cargo +
        ' cargo',
    )
    .join(', ')
