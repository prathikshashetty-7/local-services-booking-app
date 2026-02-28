"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { useBookingStore } from "@/store/bookingStore";

export default function BookingPage() {

  const params = useParams();
  const id = Number(params.id);

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const setBooking = useBookingStore((state) => state.setBooking);

  function handleBooking(e: React.FormEvent) {
    e.preventDefault();

    if (!date || !time) {
      alert("Please select date and time");
      return;
    }

    setBooking(id, date, time);
    setConfirmed(true);
  }

  return (
    <main className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-2xl font-bold mb-4">
        Booking for Provider {id}
      </h1>

      {!confirmed ? (

        <form
          onSubmit={handleBooking}
          className="bg-white p-6 rounded-xl shadow max-w-md space-y-4"
        >

          <input
            type="date"
            className="border p-2 w-full"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <input
            type="time"
            className="border p-2 w-full"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />

          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Confirm Booking
          </button>

        </form>

      ) : (

        <div className="bg-white p-6 rounded-xl shadow max-w-md">
          <h2 className="text-green-600 text-xl font-bold">
            Booking Confirmed ✅
          </h2>

          <p>Date: {date}</p>
          <p>Time: {time}</p>
        </div>

      )}

    </main>
  );
}