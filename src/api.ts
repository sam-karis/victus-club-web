import type { Club } from './types'

// Vite forwards /api/* to the API on port 8000 (see vite.config.ts).
const CLUBS_URL = '/api/clubs'

export async function fetchClubs(): Promise<Club[]> {
  const response = await fetch(CLUBS_URL)
  // fetch only rejects on network failures, so check for 4xx/5xx ourselves.
  if (!response.ok) {
    throw new Error(`Loading clubs failed with status ${response.status}`)
  }
  return response.json()
}

export async function createClub(
  name: string,
  description: string,
): Promise<Club> {
  const response = await fetch(CLUBS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, description }),
  })
  if (!response.ok) {
    throw new Error(`Creating the club failed with status ${response.status}`)
  }
  return response.json()
}
