import { RELAXURY } from '@/sites/relaxury/content'

/** Programs Josie books that have no page in the shared catalogue: names only. */
export function RelaxuryMorePrograms() {
  return (
    <div className="rlx-more-programs">
      <h3 className="rlx-h3">More programs Josie books</h3>
      <ul>
        {RELAXURY.otherPrograms.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </div>
  )
}
