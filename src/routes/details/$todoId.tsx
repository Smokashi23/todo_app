import { createFileRoute } from "@tanstack/react-router";
import { useSelector } from "react-redux";
import type { RootState } from "../../store";

export const Route = createFileRoute("/details/$todoId")({
  component: function TodoDetails() {
    const { todoId } = Route.useParams();

    const todos = useSelector((state: RootState) => state.todo.todos);

    let todo = todos.find((t) => t.id === todoId);

    if (!todo) {
      const todosRaw = localStorage.getItem("todos");
      if (todosRaw) {
        const storedTodos = JSON.parse(todosRaw) as {
          id: string;
          title: string;
          description: string;
        }[];
        todo = storedTodos.find((t) => t.id === todoId);
      }
    }

    if (!todo) return <div>Todo not found.</div>;

    return (
      <div>
        <h2 className="text-primary">{todo.title}</h2>
        <p className="text-secondary">{todo.description}</p>
      </div>
    );
  },
});
