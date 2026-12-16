import { RELAXURY } from '@/sites/relaxury/content'

/** Press and recognition. Lists only the items the client has confirmed. */
export function RelaxuryPress() {
  const items = RELAXURY.press.filter((p) => p.confirmed)
  if (items.length === 0) return null
  return (
    <section className="rlx-section">
      <div className="rlx-shell">
        <div className="rlx-head">
          <h2 className="rlx-h2">Press</h2>
        </div>
        <ul className="rlx-press">
          {items.map((p) => (
            <li key={`${p.outlet}-${p.year}`}>
              <span className="outlet">{p.outlet}</span>
              <span className="title">
                {p.href ? (
                  <a className="rlx-link" href={p.href} target="_blank" rel="noopener noreferrer">
                    {p.title}
                  </a>
                ) : (
                  p.title
                )}
              </span>
              <span className="year">{p.year}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
