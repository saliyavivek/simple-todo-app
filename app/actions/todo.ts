"use server"

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createTodo(formData: FormData) {
    const title = formData.get('title') as string;

    if (!title || title.trim() === "") return;

    await prisma.todo.create({
        data: {
            title
        }
    })

    // In Next.js, pages are often cached (Static Rendering) to make them load instantly. 
    // When you change data in your database (e.g., via a Server Action with Prisma), the user won't see that change because they are looking at the old, cached version. 
    // revalidatePath tells Next.js: "This page is out of date; throw away the cache and get fresh data."
    revalidatePath("/");
}

export async function deleteTodo(id: string) {
    await prisma.todo.delete({
        where: {
            id
        }
    })

    revalidatePath("/");
}

export async function toggleTodo(id: string, completed: boolean) {
    await prisma.todo.update({
        where: { id },
        data: {
            completed: !completed,
        },
    });

    revalidatePath("/")
}