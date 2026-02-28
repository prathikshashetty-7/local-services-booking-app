"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";

const providers = [
  { id: 1, name: "Sahana", category: "Electrician", price: 300, rating: 4.5 },
  { id: 2, name: "Sanjana", category: "Plumber", price: 250, rating: 4.2 },
  { id: 3, name: "Prathiksha", category: "Tutor", price: 500, rating: 4.8 },
  { id: 4, name: "Prajna", category: "Beautician", price: 700, rating: 4.6 },
  { id: 5, name: "Shiva", category: "Mechanic", price: 400, rating: 4.3 },
];

export default function ServicesPage() {

  const searchParams = useSearchParams();
  const category = searchParams.get("category");

  const filteredProviders = category
    ? providers.filter((p) => p.category === category)
    : providers;

  return (
    <div>

      {/* heading */}
      <h1 className="text-4xl font-bold mb-8 text-gray-800 text-center">
        {category ? `${category} Services` : "All Services"}
      </h1>

      {/* grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">

        {filteredProviders.map((p) => (

          <div
            key={p.id}
            className="
            bg-white/70 backdrop-blur-md
            border border-gray-200
            p-6 rounded-2xl
            shadow-md
            hover:shadow-2xl
            hover:-translate-y-2
            transition duration-300
            "
          >

            <div className="mb-3">
              <h2 className="text-xl font-bold text-gray-800">
                {p.name}
              </h2>

              <p className="text-blue-600 font-medium">
                {p.category}
              </p>
            </div>

            <div className="mb-3 text-gray-600">
              <p>Price: ₹{p.price}</p>
              <p className="text-yellow-500 font-medium">
                ⭐ {p.rating}
              </p>
            </div>

            <Link
              href={`/provider/${p.id}`}
              className="
              block text-center
              bg-gradient-to-r from-blue-500 to-purple-600
              text-white
              py-2 rounded-lg
              hover:scale-105
              transition
              "
            >
              View Details
            </Link>

          </div>

        ))}

      </div>

    </div>
  );
}