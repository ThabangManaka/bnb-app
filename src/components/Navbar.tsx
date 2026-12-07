import { Link } from 'react-router-dom'

export function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="logo">
        bnb
      </Link>
      <Link to="/" className="search-pill" aria-label="Search stays">
        <span>Anywhere</span>
        <span>Any week</span>
        <span className="muted">Add guests</span>
        <i className="search-icon">⌕</i>
      </Link>
      <div className="nav-right">
        <span>Become a host</span>
        <button type="button" className="avatar-btn" aria-label="Account">
          <span className="menu-lines" />
          <img src="https://randomuser.me/api/portraits/women/68.jpg" alt="" />
        </button>
      </div>
    </header>
  )
}
