import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

function Layout() {
  const { token, username, logout } = useAuthStore()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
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
      <main id="main">
        <Outlet />
      </main>
      <footer className="site-footer">
        <p>&copy; 2026 Recipe Collection</p>
      </footer>
    </>
  )
}

export default Layout