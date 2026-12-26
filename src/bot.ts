import { type Rng, type Move, pass } from './common.ts'
import { type State, legal, step, value, sample, bias, keepValue } from './rules.ts'

// Depth is bounded by the present hearing/tide. A search never sees the next deal.
// Search all replies at depth two. At depth three keep the four best local replies
// plus pass so the option of ending the exchange always survives pruning.
function response(s: State, depth: number) {
  const here = value(s, s.turn)
  if (!depth || s.end || s.closed) return here
  const options = legal(s)
  let best = -Infinity
  const ranks: { m: Move; v: number; n: State }[] = []
  for (const m of options) {
    const n = step(s, m, true)
    const v = value(n, s.turn)
    if (depth === 1) best = Math.max(best, v)
    else ranks.push({ m, n, v })
  }
  if (depth > 1) {
    ranks.sort((a, b) => b.v - a.v)
    for (let i = 0; i < ranks.length; i++) {
      const { m, n } = ranks[i]!
      if (i >= 4 && m.k !== pass) continue
      best = Math.max(best, -response(n, depth - 1))
    }
  }
  return best
}
export function pick(s: State, level: number, r: Rng, habit = false): Move {
  const moves = legal(s)
  if (!moves.length) throw Error('There is no decision')
  if (moves.length === 1) return moves[0]!
  if (level === 0) return moves[Math.floor(r() * moves.length)]!
  // Release choices are made before seeing the next deal.
  if (s.keep) return moves.sort((a, b) => keepValue(s, b) - keepValue(s, a))[0]!
  const tally = moves.map(() => 0)
  const count = level >= 3 ? 2 : 1
  for (let i = 0; i < count; i++) {
    const world = sample(s, r)
    const ranked = moves.map((m, index) => {
      const n = step(world, m, true)
      return { m, index, n, v: value(n, s.turn, level === 1) }
    })
    if (level === 3) ranked.sort((a, b) => b.v - a.v)
    for (const [rank, { m, index, n, v }] of ranked.entries()) {
      const depth = level === 1 ? 0 : level === 3 && (rank < 4 || m.k === pass) ? 2 : 1
      const score = depth === 0 ? v : -response(n, depth)
      tally[index]! += score + (depth === 0 ? 0 : v * 0.035) + (habit ? bias(s, m) : 0)
    }
  }
  let best = 0
  for (let i = 0; i < moves.length; i++) {
    tally[i]! += r() * 0.00001
    if (tally[i]! > tally[best]!) best = i
  }
  return moves[best]!
}
