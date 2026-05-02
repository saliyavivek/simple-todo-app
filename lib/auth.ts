import prisma from "@/lib/prisma";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { AuthOptions, DefaultSession } from "next-auth";
import { getServerSession } from "next-auth/next";
import GoogleProvider from "next-auth/providers/google";

// we can also declare it inside next-auth.d.ts
declare module "next-auth" {
    interface Session {
        user: {
            id: string
        } & DefaultSession["user"]
    }

    interface User {
        id: string
    }
}

declare module "next-auth/jwt" {
    /** Returned by the `jwt` callback and `getToken`, when using JWT sessions */
    interface JWT {
        /** The user's database ID. */
        id: string
    }
}

export const authOptions: AuthOptions = {
    adapter: PrismaAdapter(prisma),
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID || "",
            clientSecret: process.env.GOOGLE_CLIENT_SECRET || ""
        })
    ],
    session: {
        strategy: "database"
    },
    callbacks: {
        async session({ session, user }) {
            if (session.user) {
                session.user.id = user.id;
            }
            return session;
        }
    },
    secret: process.env.NEXTAUTH_SECRET,
}

export const getServerAuthSession = function () {
    return getServerSession(authOptions);
    /*  why pass AuthOptions? because, when accessing session object:
            1. in client component using useSession()
                - we do get the id property we just added

            2. in server component using getServerSession()
                - we do not get the id property
                - to get the id property, pass auth options to getServerSession(authOptions)
    */
}