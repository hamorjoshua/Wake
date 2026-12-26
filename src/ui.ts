// Templates only receive game text, numbers and labels from the bundled catalog.
export const num = (n: number) => String(n).padStart(2, '0')
export const button = (op: string, label: string, value: string | number = '', cls = '', disabled = false) =>
  `<button type="button" data-op="${op}" data-v="${value}" class="${cls}" ${disabled ? 'disabled' : ''}>${label}</button>`
export const box = (html: string, cls = 'card') => `<div class="${cls}">${html}</div>`
export const between = (left: string, right: string) => box(left + right, 'between')
export const small = (value: string) => `<small>${value}</small>`
export const cap = (value: string) => `<span class="cap">${value}</span>`
export const signed = (n: number) => (n < 0 ? '−' + Math.abs(n) : n > 0 ? '+' + n : '0')
export const option = (n: number, label: string, target?: number, off = false, cls = '') =>
  button('move', label, n, cls + (target === n ? ' cue' : ''), off || (target !== undefined && target !== n))
export function table(headings: string[], rows: (string | number)[][], current = -1) {
  return `<table><thead><tr>${headings.map((x) => '<th>' + x + '</th>').join('')}</tr></thead><tbody>${rows
    .map(
      (r, i) =>
        '<tr class="' +
        (i === current ? 'current' : '') +
        '">' +
        r.map((v) => '<td>' + v + '</td>').join('') +
        '</tr>',
    )
    .join('')}</tbody></table>`
}
export function modal(title: string, content: string) {
  const sheet = document.querySelector('dialog')!
  sheet.innerHTML = `<div class="sheet-head"><h2 id="sheet-title">${title}</h2>${button('close', 'Close')}</div><div class="sheet-body">${content}</div>`
  if (!sheet.open) sheet.showModal()
  sheet.scrollTop = 0
}

// Tick marks show the required minimum, even when the current total exceeds it.
export function stat(label: string, value: number, maximum: number, goal = 0, color = 'var(--bar)') {
  const width = Math.max(0, Math.min(100, (value * 100) / maximum))
  const tick = goal ? '<em style="left:calc(' + (goal * 100) / maximum + '% - 2px)"></em>' : ''
  return box(
    cap(label) +
      '<strong>' +
      value +
      (goal ? '<span> / ' + goal + '</span>' : '') +
      '</strong>' +
      box('<i style="width:' + width + '%;background:' + color + '"></i>' + tick, 'rail'),
    'stat',
  )
}
