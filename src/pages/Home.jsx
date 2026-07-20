import { Link } from 'react-router-dom'
import { ShipIcon } from '../components/icons'

export default function Home() {
  return (
    <div className="page home-page">
      <ShipIcon width={220} height={120} />
      <h1>Set Sail for the Grand Line</h1>
      <p>
        Build your own pirate crew. Name each crewmate, pick their role,
        weapon, Devil Fruit, and Haki, then set off to assemble your legend.
      </p>
      <div className="home-actions">
        <Link to="/create" className="primary-button">
          Create a Crewmate
        </Link>
        <Link to="/gallery" className="secondary-button">
          View Crew Gallery
        </Link>
      </div>
    </div>
  )
}
