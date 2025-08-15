'use client';
import { signIn } from "next-auth/react";

export default function SignIn() {
  return (
    <div className="max-w-sm mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Welcome back</h1>
      <button onClick={()=>signIn("github")} className="w-full rounded-2xl border py-2 mb-2">Continue with GitHub</button>
      <button onClick={()=>signIn("google")} className="w-full rounded-2xl border py-2">Continue with Google</button>
    </div>
  );
}
