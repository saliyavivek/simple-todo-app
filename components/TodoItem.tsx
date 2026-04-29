/*
    The "Inline" Server Action:
        The version using "use server" inside the arrow function is called an Inline Server Action.

        <form action={async () => {
            "use server";
            await toggleTodo(id, completed);
        }}>    

    Why this is better:
        No client JS needed
        Native HTML behavior
        Works with streaming + server rendering
        Built for Server Actions

    Even if you do something like this:    
        <form action={() => toggleTodo(id, completed)}>

        Context: If this is in a Client Component, a standard JavaScript arrow function doesn't know how to "talk" to the server. The action prop on a form expects either a URL string or a reference to a Server Action.
        
        The Conflict: By wrapping it in a plain arrow function, you are essentially trying to run a local client-side function as a form action, but that function contains server-side logic it can't execute.
3
*/

import { deleteTodo, toggleTodo } from "@/app/actions/todo";

type Props = {
  id: string;
  title: string;
  completed: boolean;
};

function TodoItem({ id, title, completed }: Props) {
  return (
    <li key={id} className="border p-2 flex justify-between">
      <form
        action={async () => {
          "use server";
          await toggleTodo(id, completed);
        }}
      >
        <button className={completed ? "line-through text-gray-500" : ""}>
          {title}
        </button>
      </form>
      <form
        action={async () => {
          "use server";
          await deleteTodo(id);
        }}
      >
        <button>delete</button>
      </form>
    </li>
  );
}

export default TodoItem;
