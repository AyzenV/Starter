import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const user = await prisma.user.upsert({
    where: { email: "demo@stay.io" },
    update: {},
    create: { email: "demo@stay.io", name: "Demo User" },
  });

  await prisma.listing.create({
    data: {
      title: "Sunny Studio near Beach",
      description: "Cozy studio, 2 blocks from the beach.",
      country: "Costa Rica",
      city: "Jacó",
      lat: 9.614, lng: -84.628,
      propertyType: "APARTMENT",
      rooms: 1, beds: 1, baths: 1, maxGuests: 2,
      pricePerNight: 8500, currency: "CRC",
      hostId: user.id,
      images: { create: [{ url: "https://picsum.photos/seed/jaco/800/600" }] },
    },
  });
}

main().finally(() => prisma.$disconnect());
