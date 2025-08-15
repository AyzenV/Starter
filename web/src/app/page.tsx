import { db } from "@/lib/db";
import Link from "next/link";

export default async function Home() {
  const listings = await db.listing.findMany({
    include: { images: true, reviews: true },
    take: 12,
    orderBy: { createdAt: "desc" },
  });
  return (
    <section>
      <h1 className="text-2xl font-semibold mb-4">Explore stays</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {listings.map((l) => (
          <Link key={l.id} href={`/listing/${l.id}`} className="block group">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl border">
              <img src={l.images[0]?.url ?? "/placeholder.svg"} alt={l.title} className="h-full w-full object-cover group-hover:scale-105 transition" />
            </div>
            <div className="mt-2">
              <div className="flex items-center justify-between">
                <h3 className="font-medium truncate">{l.title}</h3>
                <span className="text-sm">${(l.pricePerNight/100).toFixed(0)}/night</span>
              </div>
              <p className="text-sm text-neutral-600 truncate">{l.city}, {l.country}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
