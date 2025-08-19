import { createFileRoute, Link } from "@tanstack/react-router";
import { gql, useMutation, useQuery } from "@apollo/client";
import { useState } from "react";

const GET_TODOS = gql`
  query GetTodos {
    todos {
      id
      title
      description
    }
  }
`;

const ADD_TODO = gql`
  mutation AddTodo($title: String!, $description: String!) {
    createTodo(input: { title: $title, description: $description }) {
      todo {
        id
        title
        description
      }
      errors
    }
  }
`;

export const Route = createFileRoute("/todo")({
  component: function TodoPage() {
    const { data, loading, error } = useQuery(GET_TODOS);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    const [addTodo, { loading: adding }] = useMutation(ADD_TODO, {
      refetchQueries: ["GetTodos"],
    });

    const handleAdd = async () => {
      if (!title.trim() || !description.trim()) return;
      await addTodo({ variables: { title, description } });
      setTitle("");
      setDescription("");
    };

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error.message}</p>;

    const todos = data?.todos ?? [];

    return (
      <div style={{ maxWidth: 600, margin: "0 auto" }}>
        <h2 style={{ color: "#2b6cb0", marginBottom: 16 }}>Todos</h2>

        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          style={{
            width: "100%",
            marginBottom: 8,
            padding: 8,
            borderRadius: 4,
            border: "1px solid #cbd5e0",
          }}
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
          style={{
            width: "100%",
            marginBottom: 8,
            padding: 8,
            borderRadius: 4,
            border: "1px solid #cbd5e0",
          }}
        />
        <button
          onClick={handleAdd}
          disabled={adding}
          style={{
            background: "#3182ce",
            color: "#fff",
            border: "none",
            borderRadius: 4,
            padding: "0.5rem 1rem",
            cursor: "pointer",
            marginBottom: 16,
            opacity: adding ? 0.7 : 1,
          }}
        >
          {adding ? "Adding..." : "Add"}
        </button>

        <ul style={{ listStyle: "none", padding: 0 }}>
          {todos.map((todo: { id: string; title: string }) => (
            <li key={todo.id} style={{ marginBottom: 8 }}>
              <Link
                to={`/details/${todo.id}`}
                style={{ color: "#2b6cb0", textDecoration: "underline" }}
              >
                {todo.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    );
  },
});
