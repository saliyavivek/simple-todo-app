import prisma from "@/lib/prisma";
import { createTodo } from "./actions/todo";
import TodoItem from "@/components/TodoItem";
import { getUser } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function Home() {
  const user = await getUser();

  if (!user) redirect("/login");

  const todos = await prisma.todo.findMany({
    where: {
      userId: user.id,
    },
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
          <TodoItem key={todo.id} {...todo} />
        ))}
      </ul>
    </div>
  );
}
