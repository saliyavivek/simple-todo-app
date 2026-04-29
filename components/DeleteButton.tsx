"use client";

import { deleteTodo } from "@/app/actions/todo";

function DeleteButton({ id }: { id: string }) {
  return <button onClick={() => deleteTodo(id)}>delete</button>;
}

export default DeleteButton;
