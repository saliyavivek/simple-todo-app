/*
    "Why this apprach was bad?"

    1. Server Actions are NOT normal functions

        They are meant to be triggered via:
            <form action={...}>
            or React’s special handling

        Calling them in onClick:
            breaks the mental model
            may require "use client" unnecessarily
            can cause unexpected bundling or errors

    2. You force Client Components

        Using onClick means:
            "use client"

        Now:    
            your component runs on client
            more JS shipped
            you lose server-driven simplicity
    
    See TodoItem component for solution.
*/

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
