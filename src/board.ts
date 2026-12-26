import {
  type State,
  type Scenario,
  type Action,
  apply,
  legal,
  initial,
  limit,
  dock,
  seats,
  weight,
  passengers,
  pairs,
  jobs,
  type Party,
} from './rules.ts'
import { box, stat, small, cap, option, between } from './ui.ts'

export const labels = { unitSuffix: '', journal: 'Voyages', reference: 'Tide log', win: 'Safe passage' }
export const extraRules = ''
const islands = ['Bell Quay', 'Rook Island', 'West Spit', 'Old Narrows', 'Pine Reach', 'Last Light']
export const progress = (s: State) => 'Crossing ' + s.t + ' / ' + limit
const actionName = (_: State, a: number) => pairs[a]!.map((i) => 'ABCD'[i]).join(' + ')
const colors = ['#a03d37', '#81541c', '#006875']
const party = (p: Party) =>
  p.size + ' ' + (p.size === 1 ? jobs[p.job]!.slice(0, -1) : jobs[p.job]!).toLowerCase()
const left = (s: State, a: number) => dock(s).parties.filter((_, i) => !pairs[a]!.includes(i))
const summary = (s: State, a: number, u: State) =>
  passengers(s, a).map(party).join(' and ') +
  ' · ' +
  u.crew.join(' / ') +
  ' safe · Left at ' +
  islands[s.t - 1] +
  ' · ' +
  left(s, a).map(party).join(' and ')
const stats = (s: State) =>
  box(
    box(
      jobs
        .map((n, i) =>
          stat(
            '<i class="token t' + i + '" aria-hidden="true"></i>' + n,
            s.crew[i]!,
            Math.max(s.crew[i]!, s.c.needs[i]!),
            s.c.needs[i],
            colors[i],
          ),
        )
        .join(''),
      'stats',
    ) + small('People ashore / needed at the refuge'),
  )
export function board(s: State, target?: Action) {
  const d = dock(s),
    next = s.c.docks[s.t]
  const tide = s.tow ? d.capacity + ' + 1 tow' : d.capacity + ' seats'
  const list = d.parties.map((p, i) => box('<b>' + 'ABCD'[i] + '</b> ' + party(p), 'party')).join('')
  const bonus = next
    ? pairs.flatMap(([x, y]) =>
        next.parties[x!]!.size + next.parties[y!]!.size === next.capacity + 1
          ? ['ABCD'[x!]! + '+' + 'ABCD'[y!]!]
          : [],
      )
    : []
  const outlook = next
    ? box(
        between(cap('Next · ' + islands[s.t]), cap(next.capacity + ' seats')) +
          box(
            next.parties.map((p, i) => '<span>' + 'ABCD'[i] + ' ' + party(p) + '</span>').join(''),
            'nextParties',
          ) +
          small(
            bonus.length
              ? 'Pilots now unlock ' + bonus.join(', ') + ' next.'
              : 'No extra pair needs a skiff next.',
          ),
        'outlook',
      )
    : box('<b>Last crossing</b>' + small('Check all three crews before you sail.'), 'outlook')
  return (
    stats(s) +
    box(between('<h3>' + islands[s.t - 1] + '</h3>', cap(tide)) + box(list, 'manifest'), 'callout') +
    cap('Take two · The others stay here') +
    box(
      pairs
        .map((_, a) => {
          const off = !legal(s).includes(a),
            load = weight(s, a)
          return option(
            a,
            between('<strong>' + actionName(s, a) + '</strong>', cap(load + '/' + seats(s))) +
              small(off ? 'Over capacity' : passengers(s, a).map(party).join(' + ')),
            target,
            off,
            off ? 'pick over' : 'pick',
          )
        })
        .join(''),
      'grid',
    ) +
    outlook
  )
}
export function reference(s: State) {
  return (
    '<p>Each tide shows base seats. Bring pilots to add one seat on the following crossing.</p>' +
    s.c.docks
      .map((d, i) =>
        box(
          between(cap(i + 1 + ' · ' + islands[i]), small(d.capacity + ' seats')) +
            box(
              d.parties.map((p, j) => box('<b>' + 'ABCD'[j] + '</b> ' + party(p), 'party')).join(''),
              'manifest',
            ),
          s.t === i + 1 ? 'callout' : 'card',
        ),
      )
      .join('')
  )
}
export function result(s: State) {
  const saved = s.crew.reduce((n, x) => n + x, 0)
  const stranded =
    s.c.docks
      .slice(0, s.t)
      .flatMap((d) => d.parties)
      .reduce((n, p) => n + p.size, 0) - saved
  const lack = s.crew.flatMap((v, i) =>
    v < s.c.needs[i]! ? [party({ size: s.c.needs[i]! - v, job: i })] : [],
  )
  return {
    reason:
      s.status === 'won'
        ? 'All three crews are ashore. The refuge can open as the tide draws in.'
        : 'The last boat has docked. The refuge still needs ' + lack.join(', ') + '.',
    details:
      stats(s) +
      box(
        '<b>' +
          saved +
          ' ashore · ' +
          stranded +
          ' left behind</b>' +
          small('Open Voyages to see each island’s farewells.'),
        'card',
      ),
  }
}

export function history(c: Scenario, path: Action[]) {
  let s = initial(c)
  const rows = path.map((a) => {
    const next = apply(s, a)
    const entry = box(
      between(cap(progress(s)), '<b>' + actionName(s, a) + '</b>') + small(summary(s, a, next)),
    )
    s = next
    return entry
  })
  return rows.reverse().join('')
}
