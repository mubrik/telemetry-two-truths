import { createBrowserRouter, RouterProvider } from 'react-router'
import { Render } from './views/Render'
import { Settings } from './views/Settings'
import { Web } from './views/Web'

const router = createBrowserRouter([
  {
    path: '/render',
    Component: Render,
  },
  {
    path: '/settings',
    Component: Settings,
  },
  {
    path: '/two-truths-and-a-lie',
    Component: Web,
  },
])

export function App() {
  return (
    <RouterProvider router={router} />
  )
}
