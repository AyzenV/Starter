import { db } from "@/lib/db";
import { auth } from "next-auth";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return new Response("Unauthorized", { status: 401 });
  const { userIds, listingId } = await req.json();
  const uniq = Array.from(new Set([session.user.id, ...(userIds || [])]));
  const convo = await db.conversation.create({ data: { users: { connect: uniq.map((id:string)=>({ id })) }, listingId } });
  return Response.json(convo, { status: 201 });
}
