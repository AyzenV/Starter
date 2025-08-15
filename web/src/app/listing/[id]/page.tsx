import { db } from "@/lib/db";
import BookingWidget from "@/components/BookingWidget";

export default async function ListingDetail({ params }: { params: { id: string } }) {
  const l = await db.listing.findUnique({ where: { id: params.id }, include: { images: true, reviews: { include: { author: true } } } });
  if (!l) return <div>Not found</div>;
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <div className="aspect-[4/3] overflow-hidden rounded-2xl border">
          <img src={l.images[0]?.url ?? "/placeholder.svg"} alt={l.title} className="h-full w-full object-cover" />
        </div>
        <h1 className="mt-4 text-2xl font-semibold">{l.title}</h1>
        <p className="text-neutral-700 mt-2">{l.description}</p>
        <div className="mt-4 text-sm text-neutral-600">{l.city}, {l.country} • {l.rooms} rooms • {l.beds} beds • {l.baths} baths • up to {l.maxGuests} guests</div>
        <div className="mt-6">
          <h2 className="font-medium mb-2">Reviews</h2>
          <div className="space-y-3">
            {l.reviews.map(r => (
              <div key={r.id} className="border rounded-2xl p-3">
                <div className="text-sm font-medium">{r.author.name ?? "Guest"}</div>
                <div className="text-sm">⭐ {r.rating} / 5</div>
                <p className="text-sm mt-1">{r.comment}</p>
              </div>
            ))}
            {l.reviews.length === 0 && <p className="text-sm text-neutral-600">No reviews yet.</p>}
          </div>
        </div>
      </div>
      <div>
        <BookingWidget pricePerNight={l.pricePerNight} listingId={l.id} />
      </div>
    </div>
  );
}
