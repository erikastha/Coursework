import { useEffect } from 'react'
import type { MouseEvent } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

function getPageTitle(pathname: string): string {
  if (pathname === '/') return 'Home'
  if (pathname === '/recipes') return 'Recipes'
  if (pathname === '/recipes/new') return 'Add recipe'
  if (/^\/recipes\/\d+\/edit$/.test(pathname)) return 'Edit recipe'
  if (/^\/recipes\/\d+$/.test(pathname)) return 'Recipe details'
  if (pathname === '/login') return 'Login'
  return 'Page not found'
}

function Layout() {
  const { token, username, logout } = useAuthStore()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    document.title = `${getPageTitle(location.pathname)} | Recipe Collection`
  }, [location.pathname])

  function handleLogout() {
    logout()
    navigate('/')
  }

  // A normal #main link would change the hash and confuse HashRouter,
  // so we move keyboard focus to the main area ourselves.
  function skipToMain(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault()
    document.getElementById('main')?.focus()
  }

  return (
    <>
      <a className="skip-link" href="#main" onClick={skipToMain}>
        Skip to main content
      </a>
      <header className="site-header">
        <p className="logo">Recipe Collection</p>
        <nav aria-label="Main">
          <ul>
            <li><NavLink to="/" end>Home</NavLink></li>
            <li><NavLink to="/recipes">Recipes</NavLink></li>
            {token ? (
              <>
                <li className="user-name">Signed in as {username}</li>
                <li>
                  <button type="button" className="link-button" onClick={handleLogout}>
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <li><NavLink to="/login">Login</NavLink></li>
            )}
          </ul>
        </nav>
      </header>
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="site-footer">
        <p>&copy; 2026 Recipe Collection</p>
      </footer>
    </>
  )
}

export default Layout