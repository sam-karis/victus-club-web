import { useState, type SubmitEvent } from 'react'

type Props = {
  onCreate: (name: string, description: string) => Promise<void>
}

export function CreateClubForm({ onCreate }: Props) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [saving, setSaving] = useState(false)
  const [failed, setFailed] = useState(false)

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault() // stop the browser from reloading the page

    setSaving(true)
    setFailed(false)
    try {
      await onCreate(name.trim(), description.trim())
      setName('')
      setDescription('')
    } catch (error) {
      // Keep what was typed so the user can try again.
      console.error(error)
      setFailed(true)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Create a club</h2>

      <label htmlFor="club-name">Name</label>
      <input
        id="club-name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        maxLength={60}
        required
        readOnly={saving}
      />

      <label htmlFor="club-description">Description (optional)</label>
      <textarea
        id="club-description"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        rows={4}
        maxLength={300}
        readOnly={saving}
      />

      <button type="submit" disabled={saving || name.trim() === ''}>
        {saving ? 'Creating…' : 'Create club'}
      </button>

      {failed && <p role="alert">Couldn’t create the club. Try again.</p>}
    </form>
  )
}
