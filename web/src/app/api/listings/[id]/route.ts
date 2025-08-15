import { db } from "@/lib/db";
export async function GET(_: Request, { params }: { params: { id: string } }) {
  const listing = await db.listing.findUnique({
    where: { id: params.id },
    include: { images: true, reviews: { include: { author: true } } },
  });
  if (!listing) return new Response("Not Found", { status: 404 });
  return Response.json(listing);
}
