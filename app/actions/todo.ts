"use server"

import { getUser } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createTodo(formData: FormData) {
    const user = await getUser();

    if (!user) throw new Error("Unauthorized");

    const title = formData.get('title') as string;

    if (!title || title.trim() === "") return;

    await prisma.todo.create({
        data: {
            title,
            userId: user.id
        }
    })

    // In Next.js, pages are often cached (Static Rendering) to make them load instantly. 
    // When you change data in your database (e.g., via a Server Action with Prisma), the user won't see that change because they are looking at the old, cached version. 
    // revalidatePath tells Next.js: "This page is out of date; throw away the cache and get fresh data."
    revalidatePath("/");
}

export async function deleteTodo(id: string) {
    const user = await getUser();

    if (!user) throw new Error("Unauthorized");

    await prisma.todo.delete({
        where: {
            id,
            userId: user?.id
        }
    })

    revalidatePath("/");
}

export async function toggleTodo(id: string, completed: boolean) {
    const user = await getUser();

    if (!user) throw new Error("Unauthorized");

    await prisma.todo.update({
        where: { id, userId: user.id },
        data: {
            completed: !completed,
        },
    });

    revalidatePath("/")
}