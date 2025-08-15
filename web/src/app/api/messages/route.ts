import { db } from "@/lib/db";
import { auth } from "next-auth";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return new Response("Unauthorized", { status: 401 });
  const { conversationId, body } = await req.json();
  const msg = await db.message.create({ data: { conversationId, body, senderId: session.user.id } });
  return Response.json(msg, { status: 201 });
}
