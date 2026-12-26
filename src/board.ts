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
const summary = (s: State, a: number, u: State) =>
  passengers(s, a).map(party).join(' and ') + ' · ' + u.crew.join(' / ') + ' safe'
const stats = (s: State) =>
  box(
    box(
      jobs
        .map((n, i) => stat(n, s.crew[i]!, Math.max(s.crew[i]!, s.c.needs[i]!), s.c.needs[i], colors[i]))
        .join(''),
      'stats',
    ) + small('People ashore / needed at the refuge'),
  )
export function board(s: State, target?: Action) {
  const d = dock(s),
    next = s.c.docks[s.t]
  const tide = s.tow ? d.capacity + ' + 1 tow' : d.capacity + ' seats'
  const list = d.parties.map((p, i) => box('<b>' + 'ABCD'[i] + '</b> ' + party(p), 'party')).join('')
  return (
    stats(s) +
    box(
      between('<h3>' + islands[s.t - 1] + '</h3>', cap(tide)) +
        box(list, 'manifest') +
        (next
          ? small('Next tide · ' + next.capacity + ' seats, plus one if you take pilots.')
          : small('Last sailing · Check all three crews.')),
      'callout',
    ) +
    cap('Choose a pair to sail · ' + seats(s) + ' seats') +
    box(
      pairs
        .map((_, a) => {
          const off = !legal(s).includes(a),
            load = weight(s, a)
          return option(
            a,
            between('<strong>' + actionName(s, a) + '</strong>', cap(load + '/' + seats(s))) +
              small(passengers(s, a).map(party).join(' + ')) +
              (off ? '<span class="danger">Over capacity</span>' : ''),
            target,
            off,
            'pick',
          )
        })
        .join(''),
      'grid',
    )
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
  const lack = s.crew.flatMap((v, i) =>
    v < s.c.needs[i]! ? [party({ size: s.c.needs[i]! - v, job: i })] : [],
  )
  return {
    reason:
      s.status === 'won'
        ? 'All three crews are ashore. The refuge can open as the tide draws in.'
        : 'The last boat has docked. The refuge still needs ' + lack.join(', ') + '.',
    details: stats(s),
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
