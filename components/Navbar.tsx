"use client";

import { signIn, signOut, useSession } from "next-auth/react";
import Image from "next/image";

export default function Navbar() {
  const { data: session, status } = useSession();

  if (!session) return <button onClick={() => signIn()}>Login</button>;

  return (
    <div className="flex justify-between">
      <p className="flex gap-2">
        {session.user.image && (
          <Image
            src={session.user.image}
            alt="Hero image"
            width={25}
            height={25}
            className="rounded"
          />
        )}
        {session.user.email}
      </p>
      <div className="flex gap-4">
        {status}
        {session?.user && <button onClick={() => signOut()}>Logout</button>}
      </div>
    </div>
  );
}
