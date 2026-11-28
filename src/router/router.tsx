import AuthPage from '@/pages/AuthPage/AuthPage'
import NotFoundPage from '@/pages/NotFoundPage'
import SettingsPage from '@/pages/SettingsPage/SettingsPage'

import KanbanPage from '@/pages/KanbanPage/KanbanPage'
import ListPage from '@/pages/ListPage/ListPage'
import StatisticsPage from '@/pages/StatisticsPage/StatisticsPage'
import { createBrowserRouter } from 'react-router'
import { GuestOnly, RequireAuth } from './RouteGuards'

const router = createBrowserRouter([
  {
    element: <RequireAuth />,
    children: [
      {
        path: '/',
        element: <KanbanPage />
      },
      {
        path: '/settings',
        element: <SettingsPage />
      },
      {
        path: '/list',
        element: <ListPage />
      },
      {
        path: '/statistics',
        element: <StatisticsPage />
      },
      {
        path: '*',
        element: <NotFoundPage />
      }
    ]
  },
  {
    element: <GuestOnly />,
    children: [
      {
        path: '/auth',
        element: <AuthPage />
      }
    ]
  }
])

export default router
