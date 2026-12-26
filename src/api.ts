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

// Resolves to null when there is no such club.
export async function fetchClub(id: string): Promise<Club | null> {
  const response = await fetch(`${CLUBS_URL}/${encodeURIComponent(id)}`)
  // 404: no club has this id. 422: the id isn't a valid UUID.
  if (response.status === 404 || response.status === 422) return null
  if (!response.ok) {
    throw new Error(`Loading the club failed with status ${response.status}`)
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
