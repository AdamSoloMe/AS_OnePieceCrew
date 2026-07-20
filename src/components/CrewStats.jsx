export default function CrewStats({ crewmates }) {
  const total = crewmates.length
  if (total === 0) return null

  const withDevilFruit = crewmates.filter(
    (c) => c.devil_fruit_type && c.devil_fruit_type !== 'None',
  ).length
  const withHaki = crewmates.filter(
    (c) => c.haki_type && c.haki_type !== 'None',
  ).length
  const totalBounty = crewmates.reduce((sum, c) => sum + (Number(c.bounty) || 0), 0)

  const roleCounts = crewmates.reduce((counts, c) => {
    counts[c.crew_role] = (counts[c.crew_role] || 0) + 1
    return counts
  }, {})
  const mostCommonRole = Object.entries(roleCounts).sort((a, b) => b[1] - a[1])[0][0]

  return (
    <div className="crew-stats">
      <h2>Crew Stats</h2>
      <div className="stats-grid">
        <div className="stat">
          <span className="stat-value">{total}</span>
          <span className="stat-label">Crewmates</span>
        </div>
        <div className="stat">
          <span className="stat-value">{Math.round((withDevilFruit / total) * 100)}%</span>
          <span className="stat-label">Have a Devil Fruit</span>
        </div>
        <div className="stat">
          <span className="stat-value">{Math.round((withHaki / total) * 100)}%</span>
          <span className="stat-label">Have Haki</span>
        </div>
        <div className="stat">
          <span className="stat-value">{mostCommonRole}</span>
          <span className="stat-label">Most Common Role</span>
        </div>
        <div className="stat">
          <span className="stat-value">{totalBounty.toLocaleString()}</span>
          <span className="stat-label">Total Crew Bounty</span>
        </div>
      </div>
    </div>
  )
}
