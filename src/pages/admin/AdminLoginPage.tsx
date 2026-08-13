import { useState, type FormEvent } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Container } from '../../components/ui/Container'
import { Button } from '../../components/ui/Button'
import { useAdminAuth } from '../../context/adminAuthContext'
import './Admin.css'

export function AdminLoginPage() {
  const { admin, initialising, login } = useAdminAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  if (!initialising && admin) {
    const from = (location.state as { from?: string } | null)?.from ?? '/admin/properties'
    return <Navigate to={from} replace />
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setSubmitting(true)
    setError(null)

    try {
      await login(email, password)
      navigate('/admin/properties', { replace: true })
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Unable to sign in')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="admin">
      <Container>
        <div className="admin__panel admin__login">
          <div className="admin__bar">
            <div>
              <h1 className="admin__title">Admin sign in</h1>
              <p className="admin__subtitle">Manage the Sri Krishna Real Estate inventory.</p>
            </div>
          </div>

          {error ? <p className="admin__notice admin__notice--error">{error}</p> : null}

          <form className="admin__form" onSubmit={handleSubmit}>
            <div className="admin__field">
              <label htmlFor="admin-email">Email</label>
              <input
                id="admin-email"
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>

            <div className="admin__field">
              <label htmlFor="admin-password">Password</label>
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                required
                minLength={8}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>

            <Button type="submit" disabled={submitting}>
              {submitting ? 'Signing in…' : 'Sign in'}
            </Button>
          </form>
        </div>
      </Container>
    </div>
  )
}
