import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import CrewmateForm from '../components/CrewmateForm'
import { supabase } from '../supabaseClient'

export default function Create() {
  const navigate = useNavigate()
  const [error, setError] = useState(null)

  async function handleCreate(values) {
    setError(null)
    const { error: insertError } = await supabase.from('crewmates').insert([values])

    if (insertError) {
      setError(insertError.message)
      return
    }

    navigate('/gallery')
  }

  return (
    <div className="page">
      <h1>Create a Crewmate</h1>
      {error && <p className="error-message">{error}</p>}
      <CrewmateForm onSubmit={handleCreate} submitLabel="Add to Crew" />
    </div>
  )
}
