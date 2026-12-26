import { start } from './frame/start.ts'
import './style.css'
import './theme.css'
import './play.css'
import { name, id, title, unit, limit, cases, guide, goal, help, lessons, line, practice } from './content.ts'
import { apply, type Action, type Scenario, type State } from './rules.ts'
import { board, progress, result, reference, history, labels, extraRules } from './board.ts'
import { box, button, between, small, cap, modal, num } from './ui.ts'
import { empty, feelings, key, logRun, replay, restore, same, type Save } from './save.ts'

start()

const header = document.querySelector('header')!
const main = document.querySelector('main')!
const footer = document.querySelector('footer')!
const dialog = document.querySelector('dialog')!
const notice = document.getElementById('notice')!
let data: Save
let warning = ''
try {
  data = restore(localStorage.getItem(key))
} catch {
  data = empty()
  warning = 'Could not read your save. This session will stay in this tab only.'
}
function save() {
  if (warning) return
  try {
    localStorage.setItem(key, JSON.stringify(data))
  } catch {
    warning = 'Storage is unavailable. Keep this tab open to retain progress.'
  }
}

const current = () => data.records[data.index]!
const practiceCase = () => practice[data.exercise]!
function scenario(): Scenario {
  if (data.mode === 'guide') return guide
  if (data.mode === 'practice') return practiceCase().scenario
  return cases[data.index]!
}
const path = () => (data.mode === 'challenge' ? current().path : data.training)
function position(): State {
  return replay(scenario(), path())
}
const target = () => (data.mode === 'guide' ? line[path().length] : undefined)
const caseLabel = (i: number) => 'Case ' + num(i + 1)
const journal = () => button('history', labels.journal, '', '', !path().length)
const warningText = () => (warning ? box(warning, 'warning') : '')
const caseStatus = (i: number) => {
  const r = data.records[i]!
  if (!r.path.length) return 'Play'
  return replay(cases[i]!, r.path).status === 'live' ? 'Resume' : 'Review'
}

function home() {
  const solved = data.records.filter((r) => r.won).length
  const i = data.index
  const repeat = data.tutorial || current().path.length > 0
  const lesson = button(
    'guide',
    data.tutorial ? 'Repeat guide' : 'Start guided game　→',
    '',
    repeat ? '' : 'primary',
  )
  const challenge = button('play', caseStatus(i) + ' case ' + num(i + 1) + '　→', i, repeat ? 'primary' : '')
  header.innerHTML = `<div class="top"><span class="brand">Small Hours <i>V</i></span>${button('rules', 'How to play')}</div>`
  main.innerHTML = `<div class="landing">
   <div class="art"><h1>${name}</h1>${cap(title)}</div>
   <div class="intro"><p>${goal}</p>
   <p class="meta">${limit} ${unit.toLowerCase()}s${labels.unitSuffix}　 ·　 ${cases.length} cases　 ·　 Solo</p>
   ${warningText()}
   <div class="menu">${repeat ? challenge + lesson : lesson + challenge}
   ${button('workshop', 'Practice endings')}
   ${button('cases', between('Choose a case', small(solved + ' / ' + cases.length + ' solved')), '', 'plain')}
   </div></div></div>`
  footer.innerHTML = box(
    button('log', 'Playtest record', '', 'plain') + small(warning ? 'Session only' : 'Saved on this device'),
    'footnote',
  )
}
// The visible campaign can change without renumbering saved routes or exported cases.
const opening = [1, 3, 4, 5, 7, 9, 10, 11, 12, 13, 16, 17].map((n) => n - 1)
const chapter = cases.map((_, i) => i).slice(24)
const archive = cases
  .map((_, i) => i)
  .slice(0, 24)
  .filter((i) => !opening.includes(i))
const order = opening.concat(chapter, archive)
function chooseCase() {
  const tiles = cases.map((_, i) => {
    const r = data.records[i]!
    const state = r.won ? 'Solved' : !r.path.length ? 'New' : caseStatus(i) === 'Review' ? 'Retry' : 'Resume'
    return button('play', num(i + 1) + small(state), i, r.won ? 'solved' : r.path.length ? 'started' : '')
  })
  const group = (title: string, text: string, ids: number[]) =>
    '<h3>' + title + '</h3>' + box(text, 'chapter') + box(ids.map((i) => tiles[i]).join(''), 'tiles')
  modal(
    'Casebook',
    group('I · First steps', 'Play in any order. Each case saves separately.', opening) +
      group('II · Crosscurrents', 'Several plans can work. Find a use for the skiff.', chapter) +
      group('More cases', 'More puzzles from the original collection.', archive),
  )
}
function workshop() {
  modal(
    'Practice endings',
    '<p>Take over a game in progress. Choose freely and undo back to the opening position. Practice is separate from challenges.</p>' +
      practice
        .map((p, i) =>
          button(
            'practice',
            cap('Practice ' + (i + 1) + (data.practiced[i] ? ' · Solved' : '')) + small(p.hint),
            i,
            'example',
          ),
        )
        .join(''),
  )
}
function latest() {
  const run = data.log.at(-1)
  return run && run.case === data.index + 1 && run.attempt === current().attempts && same(run.path, path())
    ? run
    : undefined
}
function ending(s: State) {
  const win = s.status === 'won'
  const outro = result(s)
  let buttons = '',
    feedback = ''
  if (data.mode === 'guide') {
    buttons =
      button('practice', 'Try a short ending　→', 0, 'primary') +
      button('play', 'Go to case ' + num(data.index + 1), data.index)
  } else if (data.mode === 'practice') {
    const next = data.exercise + 1
    buttons =
      (win
        ? practice[next]
          ? button('practice', 'Second practice　→', next, 'primary')
          : button('play', 'Go to case ' + num(data.index + 1), data.index, 'primary')
        : button('undo', 'Undo last move', '', 'primary')) + button('reset', 'Replay practice')
  } else {
    const sequence = chapter.includes(data.index)
      ? chapter.concat(order)
      : archive.includes(data.index)
        ? archive.concat(order)
        : order
    const next = sequence.find((i) => !data.records[i]!.won) ?? -1
    if (win && next >= 0)
      buttons += button('play', 'Next unsolved · ' + num(next + 1) + '　→', next, 'primary')
    buttons += button('reset', win ? 'Play again' : 'Try again', '', win ? '' : 'primary')
    feedback = small('Attempts · ' + current().attempts + '　 First round · ' + current().first)
    const run = latest()
    if (run)
      feedback += box(
        cap('How did it feel? · Optional') +
          box(
            feelings.map((v, i) => button('rate', v, i, run.feeling === v ? 'selected' : '')).join(''),
            'grid',
          ) +
          small('Saved in your local playtest record.'),
        'feedback',
      )
  }
  const heading = win
    ? data.mode === 'guide'
      ? 'Lesson complete'
      : data.mode === 'practice'
        ? 'Practice complete'
        : labels.win
    : 'Run ended'
  return (
    box(
      cap(win ? '✦　Success' : 'Round complete') + '<h2>' + heading + '</h2><p>' + outro.reason + '</p>',
      'ending',
    ) +
    outro.details +
    box(buttons + journal() + button('cases', 'Casebook', '', 'plain'), 'menu') +
    box(feedback, 'center')
  )
}
function play() {
  const s = position(),
    live = s.status === 'live',
    isGuide = data.mode === 'guide',
    warm = data.mode === 'practice'
  const tag = isGuide
    ? cap('Guided game')
    : warm
      ? button('workshop', 'Practice ' + (data.exercise + 1) + ' ▾')
      : button('cases', caseLabel(data.index) + ' ▾')
  header.innerHTML = box(button('home', '‹ Home') + tag + button('rules', 'Rules'), 'top')
  const turn = live ? progress(s) : s.status === 'won' ? 'Complete' : 'Run ended'
  const intro =
    live && isGuide
      ? box(
          cap('Lesson ' + (path().length + 1) + ' of ' + lessons.length) +
            '<p>' +
            lessons[path().length] +
            '</p>',
          'coach',
        )
      : live && warm
        ? box(cap('Practice · Undo available') + '<p>' + practiceCase().hint + '</p>', 'coach')
        : ''
  const width = ((s.t - Number(live)) * 100) / limit
  const heading = `<div class="mast"><h1>${name}</h1>${cap(turn)}<div class="meter"><i style="width:${width}%"></i></div></div>`
  main.innerHTML = box(
    heading + warningText() + intro + (live ? board(s, target()) : ending(s)),
    'page' + (live && (isGuide || warm) ? ' training' : '') + (live ? ' live' : ''),
  )
  const restart = warm
    ? button('undo', 'Undo', '', '', path().length <= practiceCase().prefix.length)
    : button('restart', 'Restart', '', '', !path().length)
  footer.innerHTML = live ? box(journal() + restart + button('reference', labels.reference), 'tools') : ''
  notice.textContent = isGuide && live ? turn + '. ' + lessons[path().length] : turn
}
function draw(up = true) {
  if (data.mode === 'home') home()
  else play()
  if (up) main.scrollTop = 0
}
function refresh() {
  save()
  draw()
}
function openCase(i: number) {
  data.index = i
  data.mode = 'challenge'
  data.training = []
  refresh()
}
function exercise(i: number) {
  data.mode = 'practice'
  data.exercise = i
  data.training = practiceCase().prefix.slice()
  refresh()
}
function lesson() {
  data.mode = 'guide'
  data.training = []
  refresh()
}
function reset() {
  if (data.mode === 'guide') return lesson()
  if (data.mode === 'practice') return exercise(data.exercise)
  if (current().path.length && position().status === 'live') logRun(data, 'abandoned')
  current().path = []
  refresh()
}
function commit(a: Action) {
  if (data.mode === 'guide' && !same(a, target())) return
  const next = apply(position(), a)
  path().push(a)
  if (data.mode === 'challenge' && next.status !== 'live') logRun(data, next.status)
  if (data.mode === 'guide' && next.status === 'won') data.tutorial = true
  if (data.mode === 'practice' && next.status === 'won') data.practiced[data.exercise] = true
  refresh()
}

function playtest() {
  modal(
    'Playtest record',
    '<p>The last 100 finished or restarted challenges stay in this browser. Each record includes the case, attempt, moves, result and optional reaction. Practice and guided games are excluded.</p>' +
      button(
        'download',
        'Download ' + data.log.length + ' runs · JSON',
        '',
        'primary full',
        !data.log.length,
      ) +
      data.log
        .slice()
        .reverse()
        .map((r) =>
          box(
            between(caseLabel(r.case - 1) + ' · Attempt ' + r.attempt, cap(r.outcome)) +
              (r.feeling ? small(r.feeling) : ''),
          ),
        )
        .join(''),
  )
}
function download() {
  const json = JSON.stringify({ edition: 5, game: id, runs: data.log }, null, 2)
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([json], { type: 'application/json' }))
  a.download = id + '-playtest.json'
  document.body.append(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(a.href), 30000)
}
document.addEventListener('click', (event) => {
  const el =
    event.target instanceof Element ? event.target.closest<HTMLButtonElement>('button[data-op]') : null
  if (!el || el.disabled) return
  const n = Number(el.dataset.v)
  if (dialog.open) dialog.close()
  switch (el.dataset.op) {
    case 'close':
      return
    case 'home':
      data.mode = 'home'
      data.training = []
      return refresh()
    case 'cases':
      return chooseCase()
    case 'play':
      return openCase(n)
    case 'guide':
      return lesson()
    case 'workshop':
      return workshop()
    case 'practice':
      return exercise(n)
    case 'move':
      return commit(n)
    case 'undo':
      if (data.mode === 'practice' && path().length > practiceCase().prefix.length) {
        path().pop()
        refresh()
      }
      return
    case 'restart':
      return modal(
        'Restart this run?',
        '<p>Return to the same opening. A challenge in progress will count as an abandoned attempt.</p>' +
          box(button('close', 'Keep playing') + button('reset', 'Restart', '', 'primary'), 'grid'),
      )
    case 'reset':
      return reset()
    case 'rules':
      return modal(
        'How to play',
        help +
          extraRules +
          '<h3>Practice and progress</h3><p>Practice endings let you undo. Challenges save every committed move separately. You can restart or switch cases at any time. Clearing site data removes your records.</p>',
      )
    case 'reference':
      return modal(labels.reference, reference(position()))
    case 'history':
      return modal(labels.journal, history(scenario(), path()))
    case 'log':
      return playtest()
    case 'download':
      return download()
    case 'rate': {
      const run = latest()
      if (run) {
        run.feeling = run.feeling === feelings[n] ? undefined : feelings[n]
        save()
        draw(false)
      }
      return
    }
  }
})
draw()
