import { createBrowserRouter } from 'react-router'
import Home from '../pages/Home/Home'
import NotFound from '../pages/NotFound/NotFound'
import ProjectPage from '../pages/Project/ProjectPage'
import RootLayout from './RootLayout'

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'projetos/:slug', element: <ProjectPage /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])
