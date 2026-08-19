import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { HomePage } from './pages/HomePage'
import { PropertiesPage } from './pages/PropertiesPage'
import { PropertyDetailsPage } from './pages/PropertyDetailsPage'
import { CategoryPage } from './pages/CategoryPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage'
import { AdminLayout } from './pages/admin/AdminLayout'
import { AdminLoginPage } from './pages/admin/AdminLoginPage'
import { AdminPropertiesPage } from './pages/admin/AdminPropertiesPage'
import { AdminPropertyFormPage } from './pages/admin/AdminPropertyFormPage'
import { RequireAdmin } from './pages/admin/RequireAdmin'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="properties" element={<PropertiesPage />} />
        <Route path="properties/:slug" element={<PropertyDetailsPage />} />
        <Route path="land" element={<CategoryPage />} />
        <Route path="empty-sites" element={<CategoryPage />} />
        <Route path="buildings" element={<CategoryPage />} />
        <Route path="admin" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="admin/login" element={<AdminLoginPage />} />
        <Route path="admin/land" element={<Navigate to="/admin/properties?type=Land" replace />} />
        <Route element={<RequireAdmin />}>
          <Route element={<AdminLayout />}>
            <Route path="admin/dashboard" element={<AdminDashboardPage />} />
            <Route path="admin/properties" element={<AdminPropertiesPage />} />
            <Route path="admin/properties/new" element={<AdminPropertyFormPage />} />
            <Route path="admin/properties/:id" element={<AdminPropertyFormPage />} />
          </Route>
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
