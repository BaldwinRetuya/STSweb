import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  const closeMenu = () => setIsOpen(false)

  const isActive = (path) => {
    return location.pathname === path ? 'active' : ''
  }

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo" onClick={closeMenu}>
          <span className="logo-text">STS Website</span>
        </Link>
        
        <button 
          className={`nav-toggle ${isOpen ? 'active' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <li><Link to="/" className={isActive('/')} onClick={closeMenu}>Home</Link></li>
          <li><Link to="/history" className={isActive('/history')} onClick={closeMenu}>History</Link></li>
          <li><Link to="/analysis" className={isActive('/analysis')} onClick={closeMenu}>Analysis</Link></li>
          <li><Link to="/impact" className={isActive('/impact')} onClick={closeMenu}>Impact</Link></li>
          <li><Link to="/solution" className={isActive('/solution')} onClick={closeMenu}>Solution</Link></li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
