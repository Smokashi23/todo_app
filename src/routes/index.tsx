import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: () => (
    <div>
      <h2>Welcome to Todo App</h2>
      <Link to="/todo" className="nav-link">Go to Todos</Link>
    </div>
  ),
});
