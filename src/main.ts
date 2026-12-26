import { start as frame } from './frame/start.ts'
import './style.css'
import { type Move, type File, type Pair, type Side, pass, id, move, pairs, random, same } from './common.ts'
import {
  type State,
  legal,
  apply,
  start,
  makeFile,
  game,
  unit,
  rival,
  resource,
  cap,
  goal,
  group,
  factions,
  pieces,
  describe,
  maxCopies,
  use,
} from './rules.ts'
import { pick } from './bot.ts'
import * as view from './view.ts'
frame()
const main = document.querySelector('main')!,
  top = document.querySelector('header')!,
  foot = document.querySelector('footer')!
const dialog = document.querySelector('dialog')!
const notice = document.querySelector('#notice')!
const key = game.toLowerCase() + ':table:1'
type Deal = { seed: number; files: Pair<File>; level: number; steps: Move[] }
type EventLine = {
  text: string
  net: number
  bank: number
  side: Side
  k: number
  mode: string
  round: number
  offers: number[]
  held: number[]
}
const btn = (op: string, text: string, v = 0, cls = '', off = false) =>
  `<button data-op="${op}" data-v="${v}" class="${cls}" ${['pair', 'level', 'card'].includes(op) ? 'aria-pressed="' + cls.includes('chosen') + '"' : ''} ${off ? 'disabled' : ''}>${text}</button>`
const choices = ['', 'Quick', 'Tactical', 'Deep']
const pairName = (f: File) => factions[f.lead] + ' + ' + factions[f.ally]
const empty = () => ({
  seed: 0,
  files: [makeFile(view.startPair), makeFile(4)] as Pair<File>,
  level: 2,
  steps: [] as Move[],
})
let deal: Deal = empty(),
  s: State,
  log: EventLine[] = [],
  home = true,
  focus: number | null = null,
  fail = false
let setup = makeFile(view.startPair),
  level = 2,
  token = 0
function save() {
  try {
    localStorage.setItem(key, JSON.stringify({ deal, home, setup, level }))
  } catch {
    fail = true
  }
}
function record(m: Move) {
  const before = s
  const side = s.turn,
    k = m.k
  const mode = use(s, m)
  const held = s.hand[side].map(id)
  const offers = Array.from(
    new Set(
      legal(s)
        .filter((m) => m.k >= 0)
        .map((m) => m.k),
    ),
  )
  const text = (side ? rival : 'You') + ' · ' + describe(s, m)
  s = apply(s, m)
  const a = s.score[0] - before.score[0],
    b = s.score[1] - before.score[1]
  log.push({
    text: text + view.outcome(before, s) + (a || b ? ' · You +' + a + ' / ' + rival + ' +' + b : ''),
    side,
    round: before.round,
    k: k >= 0 ? k : mode === 'burn' ? m.t : -1,
    mode,
    net: view.delta(s) - view.delta(before) + a - b,
    bank: a - b,
    offers,
    held,
  })
}
function restore() {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return
    const stored = JSON.parse(raw)
    const valid = (f: File) =>
      f.cards.filter((k) => group(k) === f.lead).length === setup.cards.length / 2 &&
      f.cards.every((k) => f.cards.filter((i) => i === k).length <= maxCopies) &&
      Number.isInteger(f.lead) &&
      Number.isInteger(f.ally) &&
      f.lead !== f.ally &&
      !!factions[f.lead] &&
      !!factions[f.ally] &&
      f.cards.length === setup.cards.length &&
      f.cards.every((k) => Number.isInteger(k) && !!pieces[k] && [f.lead, f.ally].includes(group(k)))
    if (
      stored.deal.files.length !== 2 ||
      !valid(stored.setup) ||
      ![1, 2, 3].includes(stored.level) ||
      !Number.isSafeInteger(stored.deal.seed) ||
      !stored.deal.files.every(valid) ||
      ![1, 2, 3].includes(stored.deal.level)
    )
      throw Error('Bad setup')
    deal = stored.deal
    setup = stored.setup
    level = stored.level
    home = !!stored.home || !deal.seed
    if (deal.seed) {
      s = start(deal.seed, deal.files)
      for (const m of deal.steps) record(m)
    }
  } catch {
    deal = empty()
    level = 2
    setup = makeFile(view.startPair)
    home = true
    log = []
    fail = true
  }
}
function begin(repeat: boolean) {
  const seed = repeat ? deal.seed : 1 + Math.floor(Math.random() * 2 ** 30)
  const opponent = repeat ? deal.files[1] : makeFile(Math.floor(random(seed + 779359)() * 6))
  deal = { seed, files: [structuredClone(setup), opponent], level, steps: [] }
  s = start(seed, deal.files)
  log = []
  home = false
  focus = null
  save()
  draw()
}
function modal(title: string, content: string) {
  dialog.innerHTML = `<div class="dialog-top"><h2 id="modal-title">${title}</h2>${btn('close', 'Close')}</div><div class="modal-body">${content}</div>`
  if (!dialog.open) dialog.showModal()
  dialog.querySelector<HTMLElement>('button')?.focus({ preventScroll: true })
  dialog.scrollTop = 0
}
const warning = () => (fail ? '<p class="warning">Progress may be available only in this tab.</p>' : '')
const tag = (str: string) => '<div class="caption">' + str + '</div>'
function lobby() {
  top.innerHTML = '<div class="bar"><b>Small Hours</b>' + btn('rules', 'How to play') + '</div>'
  foot.innerHTML =
    '<div class="note">Solo playtest · ' + (fail ? 'Session only' : 'Saved on this device') + '</div>'
  const index = pairs.findIndex((p) => p.includes(setup.lead) && p.includes(setup.ally))
  main.innerHTML = `<div class="lobby">${tag(game + '　/　Solo versus ' + rival)}<h1>${view.title}</h1><p class="pitch">${view.pitch}</p>
 ${warning()}${deal.seed ? btn('resume', s.end ? 'Review last match' : 'Resume · ' + unit + ' ' + s.round + ' · ' + s.score.join('–'), 0, 'full primary') : ''}
 <div class="split">${tag('Your ' + view.groupLabel + ' pair')}${btn('deck', 'Edit ' + setup.cards.length + ' pieces', 0, 'link')}</div>
 <div class="pair-grid">${pairs.map(([a, b], v) => btn('pair', factions[a] + '<br>+ ' + factions[b], v, index === v ? 'chosen' : '')).join('')}</div>
 <div class="pair-info">${[setup.lead, setup.ally].map((k) => '<p><b>' + factions[k] + '</b> · ' + view.gists[k] + '</p>').join('')}</div>
 ${tag(rival + '’s play')}<div class="levels">${[1, 2, 3].map((i) => btn('level', choices[i]!, i, level === i ? 'chosen' : '')).join('')}</div>
 ${btn('new', 'New match →', 0, 'full primary')}${deal.seed ? btn('again', 'Replay deal with this set', 0, 'full') : ''}
 <small>${view.advice}</small></div>`
}
function edit(from = -1) {
  const f = setup
  const rows = pieces
    .map((c, k) => {
      const count = f.cards.filter((i) => i === k).length
      if (![f.lead, f.ally].includes(group(k))) return ''
      const off = from < 0 ? !count : from === k || count >= maxCopies || group(k) !== group(from)
      return btn(
        from < 0 ? 'remove' : 'swap',
        `<span class="split"><b>${c.name} · ${c.cost}</b><b>×${count}</b></span><small>${view.rule(k)}</small>`,
        from < 0 ? k : from * 100 + k,
        'full card',
        off,
      )
    })
    .join('')
  modal(
    'Edit your set',
    `<p>${from < 0 ? 'Choose a piece to remove, then another in the same group to add. Two copies maximum.' : 'Replace ' + pieces[from]!.name + ' with another from ' + factions[group(from)] + '.'}</p>${from >= 0 ? btn('deck', 'Cancel swap', 0, 'full') : ''}${rows}`,
  )
}
const human = (p: Side) => (p ? rival : 'You')
function hud() {
  top.innerHTML = `<div class="bar">${btn('home', '‹ Sets')}<b>${unit} ${s.round} / ${cap}</b>${btn('rules', 'Rules')}</div>`
}
function score() {
  return (
    '<div class="scores">' +
    ([0, 1] as const)
      .map(
        (p) =>
          `<div><div class="split"><b>${human(p)}　${s.score[p]}<small> / ${goal}</small></b><b>${s.energy[p]} ${resource}</b></div><small>${s.hand[p].length} held　${view.bottom(s, p)}</small></div>`,
      )
      .join('') +
    '</div>'
  )
}
const movesFor = (moves: Move[]) =>
  focus === null ? [] : moves.filter((m) => (focus === -1 ? m.k === view.special : m.k === s.hand[0][focus!]))
function play() {
  hud()
  if (s.end) return finish()
  const mine = s.turn === 0,
    moves = legal(s),
    targets = movesFor(moves),
    choosing = focus !== null
  const card = focus !== null && focus >= 0 ? s.hand[0][focus] : undefined
  const burn = card === undefined ? undefined : view.fuel(id(card))
  const canBurn = burn && moves.some((m) => same(m, burn))
  const direct = targets.length && view.aim(targets[0]!) === 'all'
  const last = log.at(-1)
  const lastMine = log.findLast((x) => !x.side)
  const settled = log.findLast((e) => e.round === s.round - 1 && e.text.includes(' · You +'))
  const msg = choosing
    ? focus === -1
      ? 'Hail a ship · 1 oil'
      : pieces[id(card!)]!.name + ' · ' + view.rule(id(card!))
    : last?.text || 'You open. ' + view.advice
  const ask = choosing
    ? `<div class="tip">${targets.length ? (direct ? 'Affects the whole coast.' : view.instructions(s) + '.') : view.price(s, card!) > s.energy[0] ? 'Not enough ' + resource + '.' : view.blocked(s, card!)}</div>`
    : ''
  const cards = s.hand[0]
    .map((c, i) => {
      const k = id(c),
        piece = pieces[k]!,
        cost = view.price(s, c)
      const valid = moves.some((m) => m.k === k)
      return btn(
        'card',
        `<span class="card-line"><b>${piece.name}</b><strong>${cost}</strong></span><small>${view.rule(k)}</small>`,
        i,
        'card ' + (focus === i ? 'chosen' : !valid ? 'dim' : ''),
        !mine,
      )
    })
    .join('')
  const action = btn(
    'special',
    view.action + ' · 1',
    0,
    '',
    !mine || !moves.some((m) => m.k === view.special),
  )
  const close = btn('pass', s.passed ? 'Close ' + unit.toLowerCase() : view.passLabel, 0, 'primary', !mine)
  main.innerHTML = `<div class="page">${score()}${warning()}<div class="feedback">${msg}${ask}</div>
 ${settled && settled !== last && settled !== lastMine ? '<small>Last ' + unit.toLowerCase() + ' · ' + settled.text + '</small>' : ''}
 ${view.board(s, targets, choosing, mine)}
 <div class="split">${tag(view.handLabel)}${btn('intel', rival + ' · ' + s.hand[1].length + ' held', 0, 'link')}</div>
 <div class="hand">${cards || '<small>Empty hand</small>'}</div>
 ${lastMine && lastMine !== last ? '<small>' + lastMine.text + '</small>' : ''}</div>`
  foot.innerHTML =
    '<div class="tools">' +
    (!mine
      ? '<b>' + rival + ' is thinking…</b>'
      : choosing
        ? btn('cancel', 'Cancel') +
          (canBurn ? btn('burn', 'Burn +1') : '') +
          (direct ? btn('target', 'Play · ' + view.price(s, card!), 0, 'primary') : '')
        : btn('history', 'Log') + action + close) +
    '</div>'
  notice.textContent = msg
}
function history() {
  modal(
    'Match log',
    `<p>${s.end ? 'Deal ' + deal.seed + ' · ' : ''}${choices[deal.level]}<br>You · ${pairName(deal.files[0])}<br>${rival} · ${pairName(deal.files[1])}</p>` +
      log
        .slice()
        .reverse()
        .map((e) => `<p class="event">${e.round} · ${e.text}</p>`)
        .join('') +
      (s.end ? btn('export', 'Save match record', 0, 'full') : ''),
  )
}
function intel() {
  const list = (a: number[]) => a.map((k) => pieces[id(k)]!.name).join(', ') || 'None'
  modal(
    rival + ' · ' + pairName(deal.files[1]),
    `<p>${view.info(s)}</p><p>${s.hand[1].length} held · ${s.stock[1].length} left to draw</p><h3>${rival}’s discards</h3><p>${list(s.spent[1])}</p><h3>Your discards</h3><p>${list(s.spent[0])}</p><h3>Both sets</h3>${deal.files.map((f) => '<p><b>' + pairName(f) + '</b><br>' + list(f.cards) + '</p>').join('')}`,
  )
}
function finish() {
  const outcome = s.score[0] === s.score[1] ? 'Draw' : s.score[0] > s.score[1] ? 'You win' : rival + ' wins'
  const plays = log.filter((e) => !e.side)
  const used = new Set(plays.filter((e) => e.mode !== 'burn').map((e) => e.k))
  const unplayed = [...new Set(plays.flatMap((e) => e.held))].filter((k) => !used.has(k))
  const burnt = plays.filter((e) => e.mode === 'burn').map((e) => pieces[e.k]!.name)
  const swing = log.slice().sort((a, b) => Math.abs(b.net) - Math.abs(a.net))[0]!
  main.innerHTML = `<div class="lobby">${tag(unit + ' ' + s.round + ' · ' + pairName(deal.files[0]))}<h1>${outcome}</h1><p class="pitch">You ${s.score[0]}　/　${rival} ${s.score[1]}</p>${btn('history', 'Read the match log', 0, 'full')}
 <h3>Largest projected swing</h3><p>${unit} ${swing.round} · ${swing.text} (${swing.net > 0 ? '+' : ''}${swing.net} for you)</p>
 <h3>Held but never played</h3><p>${unplayed.map((k) => pieces[k]!.name).join(', ') || 'None'}</p>
 <h3>Burned</h3><p>${burnt.join(', ') || 'None'}</p>
 <div class="feedback">Which reply could still take your richest ship?</div>
 ${btn('again', 'Replay this deal', 0, 'primary full')}${btn('home', 'Revise your set', 0, 'full')}${btn('new', 'Fresh match', 0, 'full')}${btn('export', 'Save match record', 0, 'full')}</div>`
  foot.innerHTML = ''
  notice.textContent = outcome
}
function draw() {
  const stamp = ++token
  if (home) lobby()
  else play()
  main.scrollTop = 0
  if (!home && !s.end && s.turn === 1) {
    setTimeout(() => {
      if (stamp !== token || dialog.open) return
      commit(pick(s, deal.level, random(65537 + deal.steps.length * 499 + deal.seed * 7), true))
    }, 580)
  }
}
function commit(m: Move) {
  if (s.end || home) return
  record(m)
  deal.steps.push(m)
  focus = null
  save()
  draw()
}
function exportRun() {
  if (!s.end) return
  const a = document.createElement('a')
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify({ game, deal, log, score: s.score }, null, 2)], { type: 'application/json' }),
  )
  a.download = game + '-' + deal.seed + '.json'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 2000)
}
dialog.addEventListener('close', () => {
  if (!home && !s.end && s.turn === 1) draw()
})
document.addEventListener('click', (ev) => {
  const button = ev.target instanceof Element ? ev.target.closest<HTMLButtonElement>('button[data-op]') : null
  if (!button || button.disabled) return
  const n = Number(button.dataset.v),
    op = button.dataset.op
  switch (op) {
    case 'close':
      return dialog.close()
    case 'rules':
      return modal(
        view.title,
        view.help +
          '<h3>Match record</h3><p>Progress stays on this device. After the match you can download the deal and every move, including both hands. A new match replaces this one.</p>',
      )
    case 'home':
      home = true
      focus = null
      save()
      return draw()
    case 'resume':
      home = false
      save()
      return draw()
    case 'deck':
      return edit()
    case 'remove':
      return edit(n)
    case 'swap':
      setup.cards[setup.cards.indexOf(Math.floor(n / 100))] = n % 100
      save()
      lobby()
      return edit()
    case 'level':
      level = n
      save()
      return lobby()
    case 'pair': {
      const pair = pairs[n]!
      if (pair.includes(setup.lead) && pair.includes(setup.ally)) return
      setup = makeFile(n)
      save()
      return lobby()
    }
    case 'again':
    case 'new':
      if (deal.seed && !s.end)
        return modal(
          'Replace this match?',
          btn('confirm', 'Start over', Number(op === 'again'), 'primary full') +
            btn('close', 'Keep current match', 0, 'full'),
        )
      if (!home && op === 'again') {
        level = deal.level
        setup = structuredClone(deal.files[0])
      }
      return begin(op === 'again')
    case 'confirm':
      dialog.close()
      return begin(!!n)
    case 'history':
      return history()
    case 'export':
      return exportRun()
    case 'intel':
      return intel()
    case 'detail':
      return modal(...(view.detail(s, n) as [string, string]))
    case 'lane':
      return modal(
        'Reading the coast',
        '<p>Nearest ships appear first. Lamps remove one fog each at dawn. Loot is salvage anyone can collect. Select a piece first, then a highlighted ship or lane.</p>',
      )
  }
  if (home || s.end || s.turn !== 0) return
  const opts = legal(s)
  switch (op) {
    case 'cancel':
      focus = null
      return draw()
    case 'pass':
      return commit(move(pass))
    case 'special':
      focus = -1
      return draw()
    case 'card':
      focus = focus === n ? null : n
      return draw()
    case 'burn':
      return commit(view.fuel(id(s.hand[0][focus!]!))!)
    case 'target': {
      const moves = movesFor(opts),
        m = moves[n]!
      const matches = view.destinations(moves, m).map(({ lane, index }) => btn('land', lane, index, 'full'))
      if (matches.length > 1) return modal('Choose a destination', matches.join(''))
      return commit(m)
    }
    case 'land':
      dialog.close()
      return commit(movesFor(opts)[n]!)
  }
})
restore()
draw()
