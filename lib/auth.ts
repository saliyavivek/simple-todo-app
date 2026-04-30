import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { DefaultSession } from "next-auth";
import { getServerSession } from "next-auth/next";
import CredentialsProvider from "next-auth/providers/credentials"

/*
    To add the user.id to our session, we need to implement the jwt and session callbacks in our AuthOptions.

    NextAuth only passes a few default fields (like email and name) to the client by default. Since we are already returning the user object from authorize, we just need to "pass it down the chain."

    authorize obj -> jwt token
    jwt token -> session obj

    callbacks: {
        // 1. Save the user id from the authorize object into the JWT token
        async jwt({ token, user }) {
            if (user) {
                token.id = user.id;
            }
            return token;
        },

        // 2. Expose the id from the token to the session object
        async session({ session, token }) {
            if (session.user) {
                session.user.id = token.id;
            }
            return session;
        }
    },
*/

// To fix TypeScript errors when adding custom fields like id to the session, you need to use Module Augmentation.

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

export const AuthOptions = {
    providers: [
        CredentialsProvider({
            name: 'Credentials',
            credentials: {
                email: { label: "Email", type: "text", placeholder: "jsmith" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials, req) {
                if (!credentials?.email || !credentials?.password) return null;

                const user = await prisma.user.findUnique({
                    where: {
                        email: credentials.email
                    }
                })

                if (!user) throw new Error("user not found. please sign up.")

                const compare = await bcrypt.compare(credentials.password, user.password);

                if (!compare) throw new Error("invalid password.");

                return user
            }
        })
    ],
    callbacks: {
        // // 1. Save the user id from the authorize object into the JWT token
        // async jwt({ token, user }) {
        //     if (user) {
        //         token.id = user.id;
        //     }
        //     return token;
        // },

        // 2. Expose the id from the token to the session object
        async session({ session, token }) {
            if (session.user) {
                session.user.id = token.sub;
            }
            return session;
        }

    },
    secret: process.env.NEXTAUTH_SECRET,
}

export const getServerAuthSession = function () {
    return getServerSession(AuthOptions);
    /*  why pass AuthOptions? because, when accessing session object:
            1. in client component using useSession()
                - we do get the id property we just added
            2. in server component using getServerSession(authOptions)
                - we do not get the id property
                - to get the id property, pass auth options to getServerSession()
    */
}