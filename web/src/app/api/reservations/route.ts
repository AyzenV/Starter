import { db } from "@/lib/db";
import { auth } from "next-auth";
import { z } from "zod";

const schema = z.object({
  listingId: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  totalAmount: z.number().int().min(0),
  currency: z.enum(["USD","EUR","CRC","MXN"]).default("USD"),
});

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return new Response("Unauthorized", { status: 401 });
  const { listingId, startDate, endDate, totalAmount, currency } = await req.json();
  const resv = await db.reservation.create({
    data: {
      listingId,
      guestId: session.user.id,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      totalAmount,
      currency,
      status: "CONFIRMED",
    },
  });
  return Response.json(resv, { status: 201 });
}
