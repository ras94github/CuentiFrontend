import { createBrowserRouter, redirect } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import Layout from '../shared/components/Layout'
import LoginPage from '../modules/auth/pages/LoginPage'
import RegisterPage from '../modules/auth/pages/RegisterPage'
import DashboardPage from '../modules/dashboard/pages/DashboardPage'
import MovementsPage from '../modules/movements/pages/MovementsPage'
import ForecastPage from '../modules/forecast/pages/ForecastPage'
import GroupsPage from '../modules/groups/pages/GroupsPage'
import SettingsPage from '../modules/settings/pages/SettingsPage'

function requireAuth() {
  const { accessToken } = useAuthStore.getState()
  if (!accessToken) return redirect('/login')
  return null
}

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/register',
    element: <RegisterPage />,
  },
  {
    path: '/',
    element: <Layout />,
    loader: requireAuth,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'movements', element: <MovementsPage /> },
      { path: 'forecast', element: <ForecastPage /> },
      { path: 'groups', element: <GroupsPage /> },
      { path: 'settings', element: <SettingsPage /> },
    ],
  },
])
