'use client';
import { useState } from "react";
import { addDays, differenceInCalendarDays } from "date-fns";

export default function BookingWidget({ pricePerNight, listingId }: { pricePerNight: number; listingId: string }) {
  const [start, setStart] = useState<Date | null>(new Date());
  const [end, setEnd] = useState<Date | null>(addDays(new Date(), 3));
  const nights = start && end ? Math.max(1, differenceInCalendarDays(end, start)) : 1;
  const total = nights * pricePerNight;

  const book = async () => {
    await fetch("/api/reservations", { method: "POST", body: JSON.stringify({
      listingId, startDate: start?.toISOString(), endDate: end?.toISOString(), totalAmount: total, currency: "USD"
    }) });
    alert("Booked!");
  };

  return (
    <div className="rounded-2xl border p-4">
      <div className="text-xl font-semibold">${(pricePerNight/100).toFixed(0)} <span className="text-sm font-normal">/ night</span></div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <input type="date" value={start?.toISOString().slice(0,10)} onChange={e=>setStart(new Date(e.target.value))} className="border rounded p-2" />
        <input type="date" value={end?.toISOString().slice(0,10)} onChange={e=>setEnd(new Date(e.target.value))} className="border rounded p-2" />
      </div>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-sm text-neutral-600">{nights} nights</span>
        <span className="font-medium">${(total/100).toFixed(0)}</span>
      </div>
      <button onClick={book} className="mt-4 w-full rounded-2xl bg-black text-white py-2">Book</button>
    </div>
  );
}
