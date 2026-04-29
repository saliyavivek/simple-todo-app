import prisma from "@/lib/prisma";
import { createTodo } from "./actions/todo";
import DeleteButton from "@/components/DeleteButton";
import ToggleButton from "@/components/ToggleButton";

export default async function Home() {
  const todos = await prisma.todo.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-4">Todo App</h1>

      <form action={createTodo} className="flex gap-2">
        <input
          name="title"
          placeholder="Enter todo..."
          className="border p-2"
        />
        <button className="bg-black text-white px-4">Add</button>
      </form>

      <ul className="space-y-2">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className={`border p-2 flex justify-between ${todo.completed ? "bg-gray-500" : ""}`}
          >
            {todo.title}
            <div className="flex gap-2">
              <ToggleButton id={todo.id} completed={todo.completed} />
              <DeleteButton id={todo.id} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
