import prisma from "@/lib/prisma";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { AuthOptions, DefaultSession } from "next-auth";
import { getServerSession } from "next-auth/next";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";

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
    session: {
        strategy: "jwt", // enable JWT callbacks for both google provider and credentials provider
    },
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID || "",
            clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
            allowDangerousEmailAccountLinking: true,
        }),
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "text", placeholder: "jsmith" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) {
                    return null;
                }

                const user = await prisma.user.findUnique({
                    where: { email: credentials.email }
                });

                if (!user || !user.password) {
                    return null;
                }

                const isValid = await bcrypt.compare(
                    credentials.password,
                    user.password
                );

                if (!isValid) return null;

                return user;
            }
        })
    ],
    callbacks: {
        async jwt({ token, user, account, profile }) {
            // 'user' and 'profile' are only defined on the first sign-in
            if (user) {
                token.id = user.id;
            }

            // If this is a Google sign-in, grab the image from the Google profile
            if (account?.provider === "google" && profile) {
                token.name = profile.name;
                // Google uses 'picture', NextAuth uses 'image'
                token.image = (profile as any).picture;
            }

            return token;
        },

        async session({ session, token }) {
            if (session.user && token.id) {
                session.user.id = token.id as string;
                session.user.name = token.name;
                session.user.image = token.image as string;
            }
            return session;
        },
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