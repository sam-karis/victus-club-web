import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { fetchClub } from '../api'
import type { Club } from '../types'

export function ClubPage() {
  const { clubId = '' } = useParams()

  return (
    <main>
      <Link to="/">All clubs</Link>
      {/* The key resets the state below when the URL changes to another club. */}
      <ClubDetails key={clubId} clubId={clubId} />
    </main>
  )
}

type Status = 'loading' | 'ready' | 'error'

function ClubDetails({ clubId }: { clubId: string }) {
  const [club, setClub] = useState<Club | null>(null)
  const [status, setStatus] = useState<Status>('loading')

  useEffect(() => {
    let ignore = false // set on cleanup so a stale response can't update state

    fetchClub(clubId)
      .then((loaded) => {
        if (ignore) return
        setClub(loaded)
        setStatus('ready')
      })
      .catch((error: unknown) => {
        if (ignore) return
        console.error(error)
        setStatus('error')
      })

    return () => {
      ignore = true
    }
  }, [clubId])

  if (status === 'loading') {
    return (
      <article>
        <p>Loading club…</p>
      </article>
    )
  }

  if (status === 'error') {
    return (
      <article>
        <p role="alert">
          Couldn’t load this club. Check that the API is running, then reload
          the page.
        </p>
      </article>
    )
  }

  if (club === null) {
    return (
      <article>
        <h1>Club not found</h1>
        <p>It may have been removed, or the link may be wrong.</p>
      </article>
    )
  }

  return (
    <article>
      <h1>{club.name}</h1>
      <p>{club.description || 'No description yet.'}</p>
      <p>
        Created{' '}
        <time dateTime={club.created_at}>
          {new Date(club.created_at).toLocaleDateString(undefined, {
            dateStyle: 'long',
          })}
        </time>
      </p>
    </article>
  )
}
