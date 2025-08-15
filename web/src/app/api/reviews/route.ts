import { db } from "@/lib/db";
import { auth } from "next-auth";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return new Response("Unauthorized", { status: 401 });
  const { listingId, rating, comment } = await req.json();
  const review = await db.review.create({ data: { listingId, rating, comment, authorId: session.user.id } });
  return Response.json(review, { status: 201 });
}
