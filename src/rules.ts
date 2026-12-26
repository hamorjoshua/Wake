export type Action = number
export type Status = 'live' | 'won' | 'lost'

export const limit = 6
export type Party = { job: number; size: number }
export type Crossing = { capacity: number; parties: Party[] }
export type Scenario = { needs: number[]; docks: Crossing[] }
export type State = { c: Scenario; t: number; crew: number[]; tow: number; status: Status }
export const jobs = ['Medics', 'Builders', 'Pilots']
export const pairs = [
  [0, 1],
  [0, 2],
  [0, 3],
  [1, 2],
  [1, 3],
  [2, 3],
]
export function initial(c: Scenario): State {
  return { c, t: 1, crew: [0, 0, 0], tow: 0, status: 'live' }
}
export const dock = (s: State) => s.c.docks[s.t - 1]!
export const seats = (s: State) => dock(s).capacity + s.tow
export const passengers = (s: State, a: number) => pairs[a]!.map((i) => dock(s).parties[i]!)
export const weight = (s: State, a: number) => passengers(s, a).reduce((n, p) => n + p.size, 0)
export const legal = (s: State) =>
  s.status === 'live' ? pairs.flatMap((_, i) => (weight(s, i) <= seats(s) ? [i] : [])) : []
export function apply(s: State, a: Action): State {
  if (!legal(s).includes(a)) throw Error('Cannot board')
  const crew = s.crew.slice()
  const aboard = passengers(s, a)
  for (const p of aboard) crew[p.job]! += p.size
  // A pilot crew tows a skiff on the following trip only.
  const tow = aboard.some((p) => p.job === 2) ? 1 : 0
  const met = crew.every((n, i) => n >= s.c.needs[i]!)
  const next: State = {
    ...s,
    crew,
    tow,
    t: s.t < limit ? s.t + 1 : s.t,
    status: s.t < limit ? 'live' : met ? 'won' : 'lost',
  }
  if (next.status === 'live' && !legal(next).length) next.status = 'lost'
  return next
}
