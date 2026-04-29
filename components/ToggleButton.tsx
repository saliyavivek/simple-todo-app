"use client";

import { toggleTodo } from "@/app/actions/todo";

function ToggleButton({ id, completed }: { id: string; completed: boolean }) {
  return (
    <button onClick={() => toggleTodo(id, completed)}>
      {completed ? "not complete" : "complete"}
    </button>
  );
}

export default ToggleButton;
