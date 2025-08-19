import { createFileRoute } from "@tanstack/react-router";
import { gql, useQuery } from "@apollo/client";

const GET_TODO = gql`
  query GetTodo($id: ID!) {
    todo(id: $id) {
      id
      title
      description
    }
  }
`;

export const Route = createFileRoute("/details/$todoId")({
  component: function TodoDetails() {
    const { todoId } = Route.useParams();
    const { data, loading, error } = useQuery(GET_TODO, {
      variables: { id: todoId },
    });

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error.message}</p>;
    if (!data?.todo) return <div>Todo not found.</div>;

    const { title, description } = data.todo;

    return (
      <div>
        <h2 style={{ color: "#2b6cb0" }}>{title}</h2>
        <p style={{ color: "#4a5568" }}>{description}</p>
      </div>
    );
  },
});
