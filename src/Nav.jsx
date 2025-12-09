import './Nav.css'
import logoImage from './assets/logo.png'

function Nav() {
  return (
    <nav className="navbar">
      <div className="nav-top">
        <div className="nav-utilities">
          <div className="utility-item">
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 21l-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0z"></path>
            </svg>
          </div>
        </div>
        <div className="nav-logo">
          <img src={logoImage} alt="Teapoz Logo" className="logo-img" />
        </div>
        <div className="nav-utilities">
          <div className="utility-item">
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
          </div>
          <div className="utility-item">
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
            </svg>
            <span className="badge">0</span>
          </div>
        </div>
      </div>
      <div className="nav-bottom">
        <a href="#home" className="nav-link">Home</a>
        <a href="#shop" className="nav-link">Shop</a>
        <a href="#about" className="nav-link">About</a>
        <a href="#categories" className="nav-link">Categories</a>
        <a href="#new-arrivals" className="nav-link">New Arrivals</a>
        <a href="#best-sellers" className="nav-link">Best Sellers</a>
        <a href="#contact" className="nav-link">Contact</a>
      </div>
    </nav>
  )
}

export default Nav

