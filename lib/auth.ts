import { cookies } from "next/headers";
import prisma from "./prisma";

export async function getUser() {
    const cookieStore = await cookies();
    const sessionId = cookieStore.get("sessionId")?.value;

    if (!sessionId) return null;

    const session = await prisma.session.findUnique({
        where: { id: sessionId },
        include: { user: { omit: { password: true } } }
    });

    if (!session) return null;

    if (session.expiresAt < new Date()) return null;

    return session.user;
}