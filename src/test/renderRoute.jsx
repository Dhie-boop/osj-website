import { render } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { routes } from '../routes'

/** Renders the real route table at a given URL. */
export function renderRoute(path = '/', routeTable = routes) {
  const router = createMemoryRouter(routeTable, { initialEntries: [path] })
  return { router, ...render(<RouterProvider router={router} />) }
}
