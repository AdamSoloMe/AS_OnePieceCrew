import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import { computePowerTier, POWER_TIER_COLORS } from '../constants'

export default function CrewmateDetail() {
  const { id } = useParams()
  const [crewmate, setCrewmate] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)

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

  if (loading) return <div className="page">Loading...</div>
  if (error) return <div className="page error-message">{error}</div>
  if (!crewmate) return <div className="page">Crewmate not found.</div>

  const tier = computePowerTier(crewmate)

  return (
    <div className="page detail-page">
      <span className="tier-badge" style={{ backgroundColor: POWER_TIER_COLORS[tier] }}>
        {tier}
      </span>
      <h1>{crewmate.name}</h1>
      <dl className="detail-list">
        <dt>Crew Role</dt>
        <dd>{crewmate.crew_role}</dd>
        <dt>Signature Weapon</dt>
        <dd>{crewmate.weapon}</dd>
        <dt>Devil Fruit Type</dt>
        <dd>{crewmate.devil_fruit_type}</dd>
        <dt>Haki Type</dt>
        <dd>{crewmate.haki_type}</dd>
        <dt>Bounty</dt>
        <dd>{Number(crewmate.bounty).toLocaleString()} berries</dd>
        <dt>Origin</dt>
        <dd>{crewmate.origin || 'Unknown'}</dd>
        <dt>Bio</dt>
        <dd>{crewmate.bio || 'No bio yet.'}</dd>
        <dt>Recruited</dt>
        <dd>{new Date(crewmate.created_at).toLocaleDateString()}</dd>
      </dl>
      <div className="form-actions">
        <Link to={`/crewmates/${crewmate.id}/edit`} className="primary-button">
          Edit Crewmate
        </Link>
        <Link to="/gallery" className="secondary-button">
          Back to Gallery
        </Link>
      </div>
    </div>
  )
}
