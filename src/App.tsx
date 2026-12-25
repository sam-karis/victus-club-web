import { useEffect, useState } from 'react'
import { fetchClubs } from './api'
import { ClubList } from './components/ClubList'
import type { Club } from './types'

type Status = 'loading' | 'ready' | 'error'

function App() {
  const [clubs, setClubs] = useState<Club[]>([])
  const [status, setStatus] = useState<Status>('loading')

  useEffect(() => {
    let ignore = false // set on cleanup so a stale response can't update state

    fetchClubs()
      .then((loaded) => {
        if (ignore) return
        setClubs(loaded)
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
  }, [])

  return (
    <main>
      <header>
        <h1>Victus Club</h1>
        <p>Create a club and see every club in one place.</p>
      </header>
      {status === 'loading' && <p>Loading clubs…</p>}
      {status === 'error' && (
        <p role="alert">
          Couldn’t load clubs. Check that the API is running, then reload the
          page.
        </p>
      )}
      {status === 'ready' && <ClubList clubs={clubs} />}
    </main>
  )
}

export default App
