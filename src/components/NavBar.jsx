import { NavLink } from 'react-router-dom'
import { StrawHatIcon } from './icons'

export default function NavBar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="brand">
        <StrawHatIcon size={30} />
        Straw Hat Roster
      </NavLink>
      <div className="nav-links">
        <NavLink to="/create">Create Crewmate</NavLink>
        <NavLink to="/gallery">Crew Gallery</NavLink>
      </div>
    </nav>
  )
}
