import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'

export const Route = createRootRoute({
  component: () => {
    return (
      <div className="bg-light min-vh-100 py-4">
        <div className="container bg-white rounded shadow p-4">
          <h1 className="display-4 mb-4 text-primary">Todo App</h1>
          <nav className="nav mb-4">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/todo" className="nav-link">Todos</Link>
          </nav>
          <hr className="mb-4" />
          <Outlet />
        </div>
        <TanStackRouterDevtools />
      </div>
    )
  },
})
