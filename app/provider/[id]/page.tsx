"use client";

import { providers } from "@/data/providers";
import { useParams } from "next/navigation";
import Link from "next/link";

export default function ProviderProfile() {

  const params = useParams();
  const id = Number(params.id);

  const provider = providers.find((p) => p.id === id);

  if (!provider) {
    return <p className="p-8">Provider not found</p>;
  }

  return (
    <main className="min-h-screen bg-gray-100 p-8">

      <div className="bg-white p-6 rounded-xl shadow max-w-md">

        <h1 className="text-2xl font-bold mb-2">
          {provider.name}
        </h1>

        <p>Category: {provider.category}</p>

        <p>Price: ₹{provider.price}</p>

        <p>Rating: ⭐ {provider.rating}</p>

        <Link
          href={`/booking/${provider.id}`}
          className="inline-block mt-4 bg-blue-600 text-white px-4 py-2 rounded"
        >
          Book Now
        </Link>

      </div>

    </main>
  );
}