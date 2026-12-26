import { cases, guide, id, line, practice } from './content.ts'
import { initial, apply, type Action, type Scenario } from './rules.ts'

export type Mode = 'home' | 'challenge' | 'guide' | 'practice'
type Outcome = 'won' | 'lost' | 'abandoned'
type RecordEntry = { case: number; attempt: number; outcome: Outcome; path: Action[]; feeling?: string }
type Progress = { attempts: number; won: boolean; path: Action[]; first?: Outcome }
export interface Save {
  mode: Mode
  index: number
  exercise: number
  tutorial: boolean
  practiced: boolean[]
  training: Action[]
  records: Progress[]
  log: RecordEntry[]
}

export const key = id + ':edition-v'
export const feelings = ['Too easy', 'Engaging', 'Too hard', 'Confusing']
export const empty = (): Save => ({
  mode: 'home',
  index: 0,
  exercise: 0,
  tutorial: false,
  practiced: practice.map(() => false),
  training: [],
  records: cases.map(() => ({ attempts: 0, won: false, path: [] })),
  log: [],
})

export const replay = (c: Scenario, path: Action[]) => path.reduce(apply, initial(c))
export const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b)
const count = (x: number) => Number.isSafeInteger(x) && x >= 0
const outcomes = ['lost', 'won', 'abandoned']

// Saves contain commands, never computed balances or untrusted markup.
export function restore(raw: string | null): Save {
  if (!raw) return empty()
  const data: Save = JSON.parse(raw)
  // Chapters only append new entries. Keep in-progress routes, history and ratings.
  if (Array.isArray(data?.records) && data.records.length === 24) {
    data.records.push(...empty().records.slice(24))
  }
  if (
    typeof data.tutorial !== 'boolean' ||
    !count(data.index) ||
    !cases[data.index] ||
    !count(data.exercise) ||
    !practice[data.exercise] ||
    !['home', 'challenge', 'guide', 'practice'].includes(data.mode) ||
    !Array.isArray(data.records) ||
    data.records.length !== cases.length ||
    !Array.isArray(data.practiced) ||
    data.practiced.length !== practice.length ||
    !data.practiced.every((item) => typeof item === 'boolean') ||
    !Array.isArray(data.training) ||
    !Array.isArray(data.log) ||
    data.log.length > 100
  )
    throw Error('Invalid save')
  data.records.forEach((r, i) => {
    if (
      typeof r.won !== 'boolean' ||
      !Array.isArray(r.path) ||
      !count(r.attempts) ||
      (r.first !== undefined && !outcomes.includes(r.first))
    )
      throw Error('Invalid record')
    const state = replay(cases[i]!, r.path)
    if (state.status === 'won' && !r.won) throw Error('Missing win')
  })
  for (const item of data.log) {
    if (
      !count(item.case) ||
      !cases[item.case - 1] ||
      !Array.isArray(item.path) ||
      !count(item.attempt) ||
      item.attempt < 1 ||
      !outcomes.includes(item.outcome) ||
      (item.feeling !== undefined && !feelings.includes(item.feeling))
    )
      throw Error('Invalid attempt')
    const status = replay(cases[item.case - 1]!, item.path).status
    if (item.outcome !== (status === 'live' ? 'abandoned' : status)) throw Error('Invalid outcome')
  }
  if (data.mode === 'guide') {
    if (!same(data.training, line.slice(0, data.training.length))) throw Error('Invalid lesson')
    replay(guide, data.training)
  }
  if (data.mode === 'practice') {
    const p = practice[data.exercise]!
    if (!same(data.training.slice(0, p.prefix.length), p.prefix)) throw Error('Invalid practice')
    replay(p.scenario, data.training)
  }
  return data
}
export function logRun(data: Save, outcome: Outcome) {
  const r = data.records[data.index]!
  r.attempts++
  r.first ??= outcome
  if (outcome === 'won') r.won = true
  data.log.push({ case: data.index + 1, attempt: r.attempts, outcome, path: r.path.slice() })
  if (data.log.length > 100) data.log.shift()
}
