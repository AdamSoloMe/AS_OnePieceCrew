import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import CrewmateCard from '../components/CrewmateCard'
import CrewStats from '../components/CrewStats'
import { JollyRogerIcon } from '../components/icons'

export default function Gallery() {
  const [crewmates, setCrewmates] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchCrewmates()
  }, [])

  async function fetchCrewmates() {
    setLoading(true)
    const { data, error: fetchError } = await supabase
      .from('crewmates')
      .select('*')
      .order('created_at', { ascending: false })

    if (fetchError) {
      setError(fetchError.message)
    } else {
      setCrewmates(data)
    }
    setLoading(false)
  }

  return (
    <div className="page">
      <h1>Crew Gallery</h1>
      {error && <p className="error-message">{error}</p>}
      {loading ? (
        <p>Loading crew...</p>
      ) : crewmates.length === 0 ? (
        <div className="empty-state">
          <JollyRogerIcon size={48} />
          <p>No crewmates yet. Time to recruit your first pirate!</p>
          <Link to="/create" className="primary-button">
            Create a Crewmate
          </Link>
        </div>
      ) : (
        <>
          <CrewStats crewmates={crewmates} />
          <div className="crewmate-grid">
            {crewmates.map((crewmate) => (
              <CrewmateCard key={crewmate.id} crewmate={crewmate} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
