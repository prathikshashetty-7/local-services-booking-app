import Link from "next/link";

const categories = [
  { name: "Electrician", icon: "⚡" },
  { name: "Plumber", icon: "🔧" },
  { name: "Tutor", icon: "📚" },
  { name: "Beautician", icon: "💄" },
  { name: "Mechanic", icon: "🚗" },
];

export default function HomePage() {
  return (
    <div
      className="
      min-h-[80vh]
      flex flex-col justify-center items-center
      text-white
      rounded-2xl
      bg-cover bg-center
      relative
      "
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1600')",
      }}
    >
      
      {/* dark overlay */}
      <div className="absolute inset-0 bg-black/60 rounded-2xl"></div>

      {/* content */}
      <div className="relative z-10 text-center">

        <h1 className="text-5xl font-bold mb-4">
          Find Trusted Local Services
        </h1>

        <p className="mb-8 text-lg text-gray-200">
          Book professionals near you in seconds
        </p>

        {/* category buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">

          {categories.map((cat) => (
            <Link
              key={cat.name}
              href={`/services?category=${cat.name}`}
              className="
              flex items-center gap-2
              bg-white/20 backdrop-blur-md
              border border-white/30
              px-6 py-3
              rounded-xl
              hover:bg-blue-600
              hover:scale-105
              transition
              shadow-lg
              "
            >
              <span>{cat.icon}</span>
              {cat.name}
            </Link>
          ))}

        </div>

        <Link
          href="/services"
          className="
          bg-gradient-to-r from-blue-500 to-purple-600
          px-8 py-3
          rounded-xl
          font-semibold
          hover:scale-105
          transition
          shadow-xl
          "
        >
          Browse All Services
        </Link>

      </div>

    </div>
  );
}