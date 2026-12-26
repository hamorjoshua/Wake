import { type Move, move, type Side } from './common.ts'
import { type State, lanes, hail, burn, kind, fee, pieces, cost, wreck, nearest } from './rules.ts'
export const title = 'Lee Shore',
  action = 'Hail',
  startPair = 1,
  groupLabel = 'crew',
  handLabel = 'Your hand',
  passLabel = 'Pass'
export const pitch = 'Your flag means nothing until the ship arrives. Make the last claim count.'
export const help = `<h3>The coast</h3><p>Each round brings one ship with a 40% chance of a second. Ships enter three steps out. Each round one lane gains fog, then each lamp clears one fog. Draw two pieces and collect oil, from two in round one up to seven, plus up to two saved oil. When your deck runs out, shuffle the discards.</p>
<h3>Take the flag</h3><p>Play a piece, hail for one oil, burn a piece for one oil or pass. Hail and burn each work once per round. Select even a dashed piece to burn it. A ship piece takes the flag unless marked otherwise. Lane and coast effects only claim where stated. Tap a piece, then an outlined target. Tap a ship without a piece selected for details.</p>
<h3>Two passes end a round</h3><p>Any other action reopens play. Ships advance one step. At shore, fog above crew wrecks a ship. The flag holder gets its cargo in coins if it lands or three coins if wrecked. Wreckers with Drowned earn one extra per wreck. An unflagged ship pays neither side. Wrecks leave cargo as shared salvage and crew join the drowned. Pilot advances a ship immediately without changing the flag.</p>
<h3>Race to 30</h3><p>First to 30 coins wins. Finish all arrivals together. If both cross 30, or after round 12, higher total wins. Equal scores draw. The starting side alternates. Kit likes rich ships.</p>`
export const gists = [
  'Control fog and speed arrivals.',
  'Break up crews and create wrecks.',
  'Take cargo and salvage for coins.',
  'Use the drowned for income. Pair with Wreckers for +1 per wreck.',
]
export function rule(k: number) {
  if (k === 3) return 'Advance one step without claiming. Resolve arrivals now.'
  if (k === 4) return 'Add one crew to every ship here. Draw one. Flags stay.'
  if (k === 23) return 'Take the flag. Move to another lane tied for most fog.'
  return pieces[k]!.text + (kind(k) === 'ship' && k !== 14 ? ' Take the flag.' : '')
}
export const special: number = hail
export const instructions = (_s: State) => 'Choose a target'
export const fuel = (k: number) => move(burn, k)
export const price = cost
export const aim = (m: Move) => kind(m.k)
export const blocked = (_s: State, _c: number) => 'No valid target this round.'
export const info = (s: State) => s.dead + ' drowned · ' + s.loot.reduce((n, x) => n + x, 0) + ' salvage'
export function destinations(moves: Move[], selected: Move) {
  if (selected.d < 0) return []
  return moves.flatMap((m, index) =>
    m.t === selected.t && m.d >= 0 ? [{ lane: lanes[m.d]!, index }] : [],
  )
}
const who = (p: number) => (p < 0 ? 'Free' : p ? 'Kit' : 'You')
export function board(s: State, moves: Move[], selecting: boolean, enabled: boolean) {
  const target = (type: string, t: number) => {
    if (!selecting) return type === 'lane' ? `data-op="lane" data-v="${t}"` : `data-op="detail" data-v="${t}"`
    const idx = moves.findIndex((m) => kind(m.k) === type && m.t === t)
    return idx >= 0 && enabled ? `data-op="target" data-v="${idx}"` : 'disabled'
  }
  const columns = lanes
    .map((lane, l) => {
      const ships = s.ships
        .map((h, i) => ({ h, i }))
        .filter(({ h }) => h.lane === l)
        .sort((a, b) => a.h.dist - b.h.dist)
        .map(
          ({
            h,
            i,
          }) => `<button class="ship ${h.flag === 0 ? 'yours' : h.flag === 1 ? 'theirs' : ''}" ${target('ship', i)}>
 <b>#${h.num} · ${who(h.flag)}</b><small>${h.dist} out</small><span>${h.crew} crew</span><span>${h.cargo} cargo</span><strong class="${wreck(s, h) ? 'danger' : ''}">${wreck(s, h) ? 'Wreck' : 'Land'} ${fee(s, h)}</strong></button>`,
        )
        .join('')
      return `<div class="lane"><button class="sea" ${target('lane', l)}><b>${lane}</b><span>Fog ${s.fog[l]}</span><small>${s.lamps[l]} lamp</small><small>${s.loot[l]} loot</small></button>${ships || '<span class="empty">—</span>'}</div>`
    })
    .join('')
  return `<div class="split caption"><b>Coast</b><span>${info(s)}</span></div><div class="lanes">${columns}</div>`
}
export function detail(s: State, i: number) {
  const h = s.ships[i]!
  const distant = h.dist === 1 ? 'Arrives after two passes.' : h.dist + ' steps to shore.'
  return [
    'Ship #' + h.num,
    `<p>${lanes[h.lane]} · ${distant} ${nearest(s, h.lane) === i ? 'Nearest in its lane.' : ''}</p><p>${s.fog[h.lane]} fog ${wreck(s, h) ? 'exceeds' : 'does not exceed'} ${h.crew} crew. At present it would ${wreck(s, h) ? 'wreck' : 'land'}. ${h.flag < 0 ? 'Nobody gets paid without a flag.' : who(h.flag) + ' · ' + fee(s, h) + ' coins.'} ${wreck(s, h) ? h.cargo + ' would be left on the rocks.' : ''}</p>`,
  ]
}
export const advice = 'Wait until Kit spends her hail, then claim a ship one step from shore.'
export const bottom = (s: State, p: Side) =>
  [s.call[p] ? 'hail' : '', s.fuel[p] ? 'burn' : ''].filter(Boolean).join(' · ') || 'both spent'
export const delta = (s: State) =>
  s.ships.reduce((n, h) => n + (h.flag < 0 || h.dist !== 1 ? 0 : (h.flag === 0 ? 1 : -1) * fee(s, h)), 0)

export function outcome(before: State, after: State) {
  const left = before.ships.filter((h) => !after.ships.some((v) => v.num === h.num))
  return left
    .map(
      (h) =>
        ' · #' +
        h.num +
        (wreck(before, h) ? ' wrecked' : ' landed') +
        ' (' +
        (h.flag < 0 ? 'unclaimed' : who(h.flag) + ' +' + fee(before, h)) +
        ')',
    )
    .join('')
}
