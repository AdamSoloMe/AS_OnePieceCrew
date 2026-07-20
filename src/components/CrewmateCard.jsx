import { Link } from 'react-router-dom'
import { computePowerTier, POWER_TIER_COLORS } from '../constants'

export default function CrewmateCard({ crewmate }) {
  const tier = computePowerTier(crewmate)

  return (
    <div
      className="crewmate-card"
      style={{ borderColor: POWER_TIER_COLORS[tier] }}
    >
      <Link to={`/crewmates/${crewmate.id}`} className="crewmate-card-link">
        <span className="tier-badge" style={{ backgroundColor: POWER_TIER_COLORS[tier] }}>
          {tier}
        </span>
        <h3>{crewmate.name}</h3>
        <p className="crewmate-role">{crewmate.crew_role}</p>
        <ul className="crewmate-tags">
          <li>{crewmate.weapon}</li>
          <li>{crewmate.devil_fruit_type}</li>
          <li>{crewmate.haki_type}</li>
        </ul>
      </Link>
      <Link to={`/crewmates/${crewmate.id}/edit`} className="edit-link">
        Edit
      </Link>
    </div>
  )
}
