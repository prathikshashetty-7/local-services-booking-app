"use client";

import Link from "next/link";

interface Props {
  id: number;
  name: string;
  category: string;
  price: number;
  rating: number;
}

export default function ProviderCard({
  id,
  name,
  category,
  price,
  rating,
}: Props) {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-5 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition duration-300">

      <h2 className="text-xl font-bold text-white mb-1">
        {name}
      </h2>

      <p className="text-blue-100 mb-3">
        {category}
      </p>

      <div className="flex justify-between items-center mb-4">
        <span className="text-white font-semibold">
          ₹{price}
        </span>

        <span className="text-yellow-300 font-semibold">
          ⭐ {rating}
        </span>
      </div>

      <Link
        href={`/provider/${id}`}
        className="block text-center bg-white text-blue-600 font-semibold py-2 rounded-lg hover:bg-gray-200 transition"
      >
        View Details
      </Link>

    </div>
  );
}