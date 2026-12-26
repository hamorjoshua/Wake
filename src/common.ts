export type Side = 0 | 1
export type Pair<T> = [T, T]
export const other = (i: Side): Side => (i === 0 ? 1 : 0)
export const pairs: Pair<number>[] = [
  [0, 1],
  [0, 2],
  [0, 3],
  [1, 2],
  [1, 3],
  [2, 3],
]
export type File = { lead: number; ally: number; cards: number[] }
export type Piece = { name: string; cost: number; text: string }
export type Move = { k: number; t: number; d: number }
export const move = (k: number, t = -1, d = -1): Move => ({ k, t, d })
export const same = (a: Move, b: Move) => a.k === b.k && a.t === b.t && a.d === b.d
export const pass = -1
export type Rng = () => number
export function random(seed: number): Rng {
  let n = seed | 0
  return () => {
    n = (n + 0x6d2b79f5) | 0
    let z = Math.imul(n ^ (n >>> 15), 1 | n)
    z ^= z + Math.imul(z ^ (z >>> 7), 61 | z)
    return ((z ^ (z >>> 14)) >>> 0) / 4294967296
  }
}
export function shuffled<T>(list: T[], r: Rng) {
  const a = list.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1))
    ;[a[i], a[j]] = [a[j]!, a[i]!]
  }
  return a
}
export const clonePair = <T>(a: Pair<T[]>): Pair<T[]> => [a[0].slice(), a[1].slice()]
export const sides = [0, 1] as const
export const id = (code: number) => code % 100
export const publicCard = (code: number) => code >= 100 && code < 200
export function checked<T>(s: T, m: Move, list: (s: T) => Move[], step: (s: T, m: Move) => T) {
  if (!list(s).some((x) => same(x, m))) throw Error('Illegal action')
  return step(s, m)
}
export function base(seed: number, files: Pair<File>, flip = false) {
  const keys: Pair<number> = flip ? [1, 0] : [0, 1]
  const deal = (i: Side) => shuffled(files[i].cards, random(seed + 31013 * (1 + keys[i])))
  return {
    seed,
    keys,
    files,
    round: 1,
    turn: 0 as Side,
    passed: false,
    end: false,
    closed: false,
    score: [0, 0] as Pair<number>,
    energy: [0, 0] as Pair<number>,
    hand: [[], []] as Pair<number[]>,
    stock: [deal(0), deal(1)] as Pair<number[]>,
    spent: [[], []] as Pair<number[]>,
  }
}
export type Base = ReturnType<typeof base>
export const payoff = (s: Base, p: Side) => s.score[p] - s.score[other(p)]
export const sorted = (cards: number[]) => cards.slice().sort((a, b) => a - b)
