"use client";

import { signIn, signOut, useSession } from "next-auth/react";

export default function Navbar() {
  const { data: session, status } = useSession();

  return (
    <div className="flex justify-between">
      <p>{session?.user.email}</p>
      <div className="flex gap-4">
        {status}
        {session?.user && <button onClick={() => signOut()}>Logout</button>}
        {!session?.user && <button onClick={() => signIn()}>Login</button>}
      </div>
    </div>
  );
}
