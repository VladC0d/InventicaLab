import { Fragment } from 'react'
import { TBC, TODO } from '../../content/todo'

/** Împarte textul în bucăți, păstrând marcajele ca bucăți separate. */
function splitMarkers(value: string): string[] {
  const parts: string[] = []
  let rest = value
  while (rest) {
    const hits = [TODO, TBC].map((m) => ({ m, i: rest.indexOf(m) })).filter((h) => h.i >= 0)
    if (!hits.length) break
    const { m, i } = hits.reduce((a, b) => (b.i < a.i ? b : a))
    if (i > 0) parts.push(rest.slice(0, i))
    parts.push(m)
    rest = rest.slice(i + m.length)
  }
  if (rest) parts.push(rest)
  return parts
}

/**
 * Afișează un text din conținut și evidențiază vizibil marcajele [DE COMPLETAT] / [DE CONFIRMAT]
 * din el, ca să le observe clubul la verificare. Restul textului rămâne normal.
 */
export default function Pending({ value }: { value: string }) {
  const parts = splitMarkers(value)
  return (
    <>
      {parts.map((part, i) =>
        part === TODO || part === TBC ? (
          <span
            key={i}
            className="inline-block rounded-lg border border-dashed border-sun/70 bg-sun/10 px-2 py-0.5 font-sans text-[0.85em] font-semibold text-sun"
          >
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  )
}
