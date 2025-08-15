'use client';
import { useForm } from "react-hook-form";

export default function NewListingForm() {
  const { register, handleSubmit, reset } = useForm();
  const onSubmit = async (data: any) => {
    const payload = {
      ...data,
      lat: parseFloat(data.lat),
      lng: parseFloat(data.lng),
      rooms: parseInt(data.rooms),
      beds: parseInt(data.beds),
      baths: parseInt(data.baths),
      maxGuests: parseInt(data.maxGuests),
      pricePerNight: Math.round(parseFloat(data.pricePerNight) * 100),
      images: [data.imageUrl],
      propertyType: data.propertyType,
      currency: data.currency,
    };
    await fetch("/api/listings", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    reset();
    alert("Listing created!");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
      <input {...register("title")} placeholder="Title" className="w-full border rounded p-2" required />
      <textarea {...register("description")} placeholder="Description" className="w-full border rounded p-2" required />
      <div className="grid grid-cols-2 gap-2">
        <input {...register("country")} placeholder="Country" className="border rounded p-2" required />
        <input {...register("city")} placeholder="City" className="border rounded p-2" required />
        <input {...register("lat")} placeholder="Latitude" className="border rounded p-2" required />
        <input {...register("lng")} placeholder="Longitude" className="border rounded p-2" required />
        <select {...register("propertyType")} className="border rounded p-2">
          <option>APARTMENT</option><option>HOUSE</option><option>ROOM</option><option>VILLA</option><option>CABIN</option><option>TINYHOME</option>
        </select>
        <select {...register("currency")} className="border rounded p-2">
          <option>USD</option><option>EUR</option><option>CRC</option><option>MXN</option>
        </select>
        <input {...register("rooms")} placeholder="Rooms" className="border rounded p-2" required />
        <input {...register("beds")} placeholder="Beds" className="border rounded p-2" required />
        <input {...register("baths")} placeholder="Baths" className="border rounded p-2" required />
        <input {...register("maxGuests")} placeholder="Max guests" className="border rounded p-2" required />
        <input {...register("pricePerNight")} placeholder="Price (USD)" className="border rounded p-2" required />
        <input {...register("imageUrl")} placeholder="Image URL" className="col-span-2 border rounded p-2" required />
      </div>
      <button className="rounded-2xl bg-black text-white px-4 py-2">Create</button>
    </form>
  );
}
