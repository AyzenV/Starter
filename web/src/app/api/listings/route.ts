import { db } from "@/lib/db";
import { auth } from "next-auth";
import { z } from "zod";

const schema = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  country: z.string(),
  city: z.string(),
  lat: z.number(),
  lng: z.number(),
  propertyType: z.enum(["APARTMENT","HOUSE","ROOM","VILLA","CABIN","TINYHOME"]),
  rooms: z.number().int().min(0),
  beds: z.number().int().min(1),
  baths: z.number().int().min(1),
  maxGuests: z.number().int().min(1),
  pricePerNight: z.number().int().min(0),
  currency: z.enum(["USD","EUR","CRC","MXN"]).default("USD"),
  images: z.array(z.string().url()).min(1),
});

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") ?? undefined;
  const city = searchParams.get("city") ?? undefined;
  const min = Number(searchParams.get("min") ?? 0);
  const max = Number(searchParams.get("max") ?? 0) || undefined;

  const listings = await db.listing.findMany({
    where: {
      AND: [
        q ? { OR: [
          { title: { contains: q, mode: "insensitive" } },
          { description: { contains: q, mode: "insensitive" } },
          { city: { contains: q, mode: "insensitive" } },
          { country: { contains: q, mode: "insensitive" } },
        ] } : {},
        city ? { city: { contains: city, mode: "insensitive" } } : {},
        min ? { pricePerNight: { gte: min } } : {},
        max ? { pricePerNight: { lte: max } } : {},
      ],
    },
    include: { images: true, reviews: true },
    orderBy: { createdAt: "desc" },
  });
  return Response.json(listings);
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return new Response("Unauthorized", { status: 401 });
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return new Response("Invalid", { status: 400 });

  const data = parsed.data;
  const listing = await db.listing.create({
    data: {
      ...data,
      hostId: session.user.id,
      images: { create: data.images.map((url) => ({ url })) },
    },
  });
  return Response.json(listing, { status: 201 });
}
