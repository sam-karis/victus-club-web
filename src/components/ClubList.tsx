import { Link } from 'react-router'
import type { Club } from '../types'

type Props = {
  clubs: Club[]
}

export function ClubList({ clubs }: Props) {
  return (
    <section>
      <h2>Clubs ({clubs.length})</h2>

      {clubs.length === 0 ? (
        <p>No clubs yet. Create the first one.</p>
      ) : (
        <ul>
          {clubs.map((club) => (
            <li key={club.id}>
              <h3>
                <Link to={`/clubs/${club.id}`}>{club.name}</Link>
              </h3>
              {club.description && <p>{club.description}</p>}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
