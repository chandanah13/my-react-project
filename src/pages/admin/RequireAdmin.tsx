import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { Container } from '../../components/ui/Container'
import { useAdminAuth } from '../../context/adminAuthContext'
import './Admin.css'

export function RequireAdmin() {
  const { admin, initialising } = useAdminAuth()
  const location = useLocation()

  if (initialising) {
    return (
      <div className="admin">
        <Container>
          <p className="admin__hint">Checking your session…</p>
        </Container>
      </div>
    )
  }

  if (!admin) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />
  }

  return <Outlet />
}
