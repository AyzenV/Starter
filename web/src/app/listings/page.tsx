import { db } from "@/lib/db";
import Link from "next/link";

export default async function Listings() {
  const items = await db.listing.findMany({ include: { images: true } });
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {items.map((l)=> (
        <Link key={l.id} href={`/listing/${l.id}`} className="block">
          <div className="aspect-[4/3] overflow-hidden rounded-2xl border">
            <img src={l.images[0]?.url ?? "/placeholder.svg"} alt="" className="h-full w-full object-cover" />
          </div>
          <div className="mt-2 flex items-center justify-between">
            <h3 className="font-medium truncate">{l.title}</h3>
            <span className="text-sm">${(l.pricePerNight/100).toFixed(0)}/night</span>
          </div>
          <p className="text-sm text-neutral-600">{l.city}, {l.country}</p>
        </Link>
      ))}
    </div>
  );
}
