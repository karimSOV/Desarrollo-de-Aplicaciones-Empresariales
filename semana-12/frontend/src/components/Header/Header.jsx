import { Link, NavLink } from 'react-router-dom'
import './Header.css'

// Top bar with the cinema name, the navigation and the favorites counter.
// It receives only the number of favorites, not the list.
function Header({ cinemaName, favoriteCount }) {
  const favoritesText = favoriteCount === 1 ? 'favorita' : 'favoritas'

  return (
    <header className="header">
      <Link className="header-logo" to="/">
        {cinemaName}
      </Link>
      <nav className="header-nav">
        <a href="/#home">Inicio</a>
        <a href="/#premieres">Estrenos</a>
        <a href="/#billboard">Cartelera</a>
        <NavLink to="/examenes">Exámenes</NavLink>
        <a href="#contact">Contacto</a>
      </nav>
      <a className="pill header-favorites" href="/#billboard" aria-label={`${favoriteCount} películas favoritas`}>
        ★ {favoriteCount} {favoritesText}
      </a>
    </header>
  )
}

export default Header
