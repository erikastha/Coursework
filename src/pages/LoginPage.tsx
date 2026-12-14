import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

interface LoginErrors {
  username?: string
  password?: string
}

function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { token, username: currentUser, login } = useAuthStore()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<LoginErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [loginError, setLoginError] = useState<string | null>(null)

  const from = (location.state as { from?: string } | null)?.from ?? '/recipes'

  if (token) {
    return (
      <section>
        <h1>Login</h1>
        <p>You are signed in as {currentUser}.</p>
        <Link to="/recipes">Go to recipes</Link>
      </section>
    )
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const found: LoginErrors = {}
    if (!username.trim()) found.username = 'Username is required.'
    if (!password) found.password = 'Password is required.'
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setSubmitting(true)
    setLoginError(null)
    try {
      await login(username.trim(), password)
      navigate(from, { replace: true })
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : 'Login failed.')
      setSubmitting(false)
    }
  }

  return (
    <section>
      <h1>Login</h1>
      <p className="notice">
        This is a simulated login for the coursework. Use the demo account:
        username <strong>demo</strong>, password <strong>recipe123</strong>.
      </p>

      <form className="recipe-form" onSubmit={handleSubmit} noValidate>
        {loginError && (
          <p role="alert" className="message-error">
            {loginError}
          </p>
        )}

        <div className="form-field">
          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            autoComplete="username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            aria-invalid={errors.username ? true : undefined}
            aria-describedby={errors.username ? 'username-error' : undefined}
          />
          {errors.username && (
            <p id="username-error" className="field-error">
              {errors.username}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            aria-invalid={errors.password ? true : undefined}
            aria-describedby={errors.password ? 'password-error' : undefined}
          />
          {errors.password && (
            <p id="password-error" className="field-error">
              {errors.password}
            </p>
          )}
        </div>

        <button type="submit" className="button-primary" disabled={submitting}>
          {submitting ? 'Signing in...' : 'Log in'}
        </button>
      </form>
    </section>
  )
}

export default LoginPage