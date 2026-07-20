import { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import CrewmateForm from '../components/CrewmateForm'

export default function EditCrewmate() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [crewmate, setCrewmate] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saveCount, setSaveCount] = useState(0)
  const [savedMessage, setSavedMessage] = useState(false)

  useEffect(() => {
    fetchCrewmate()
  }, [id])

  async function fetchCrewmate() {
    setLoading(true)
    const { data, error: fetchError } = await supabase
      .from('crewmates')
      .select('*')
      .eq('id', id)
      .single()

    if (fetchError) {
      setError(fetchError.message)
    } else {
      setCrewmate(data)
    }
    setLoading(false)
  }

  async function handleUpdate(values) {
    setError(null)
    setSavedMessage(false)
    const { data, error: updateError } = await supabase
      .from('crewmates')
      .update(values)
      .eq('id', id)
      .select()
      .single()

    if (updateError) {
      setError(updateError.message)
      return
    }

    setCrewmate(data)
    setSaveCount((count) => count + 1)
    setSavedMessage(true)
  }

  async function handleDelete() {
    setError(null)
    const { error: deleteError } = await supabase.from('crewmates').delete().eq('id', id)

    if (deleteError) {
      setError(deleteError.message)
      return
    }

    navigate('/gallery')
  }

  if (loading) return <div className="page">Loading...</div>
  if (error && !crewmate) return <div className="page error-message">{error}</div>
  if (!crewmate) return <div className="page">Crewmate not found.</div>

  return (
    <div className="page">
      <h1>Edit {crewmate.name}</h1>
      {error && <p className="error-message">{error}</p>}
      {savedMessage && <p className="success-message">Changes saved!</p>}
      <CrewmateForm
        key={saveCount}
        initialValues={crewmate}
        onSubmit={handleUpdate}
        submitLabel="Save Changes"
        onDelete={handleDelete}
      />
      <Link to={`/crewmates/${crewmate.id}`} className="secondary-button">
        Back to Detail Page
      </Link>
    </div>
  )
}
