import { PrismaAdapter } from "@auth/prisma-adapter";
import type { NextAuthConfig } from "next-auth";
import GitHub from "next-auth/providers/github";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcrypt";
import { db } from "./db";

export const authConfig: NextAuthConfig = {
  adapter: PrismaAdapter(db) as any,
  session: { strategy: "database" },
  providers: [
    GitHub,
    Google,
    Credentials({
      name: "Credentials",
      credentials: { email: { label: "Email", type: "text" }, password: { label: "Password", type: "password" } },
      async authorize(creds) {
        if (!creds?.email || !creds.password) return null;
        const user = await db.user.findUnique({ where: { email: creds.email } });
        if (!user?.hashedPassword) return null;
        const ok = await bcrypt.compare(creds.password, user.hashedPassword);
        return ok ? user : null;
      },
    }),
  ],
  pages: { signIn: "/sign-in" }
};
