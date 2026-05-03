"use server";

import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function signup(formData: FormData) {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const hashedPassword = await bcrypt.hash(password, 10);

    const existingUser = await prisma.user.findUnique({
        where: { email }
    });

    if (existingUser) {
        await prisma.user.update({
            where: { email },
            data: {
                password: hashedPassword
            }
        });
    } else {
        await prisma.user.create({
            data: {
                email,
                password: hashedPassword
            }
        });
    }

    redirect("/api/auth/signin");
}

export async function login(formData: FormData) {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const user = await prisma.user.findUnique({
        where: {
            email
        }
    })

    if (!user) throw new Error("user not found");

    const compare = await bcrypt.compare(password, user.password);

    if (!compare) throw new Error("invalid password");

    const session = await prisma.session.create({
        data: {
            userId: user.id,
            expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24)
        }
    })

    const cookieStore = await cookies();
    cookieStore.set("sessionId", session.id, {
        httpOnly: true,
    });

    redirect("/")
}