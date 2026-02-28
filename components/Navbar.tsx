import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">

      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">

        <h1 className="text-xl font-bold tracking-wide">
          Local Services
        </h1>

        <div className="space-x-6 font-medium">

          <Link href="/" className="hover:text-gray-200 transition">
            Home
          </Link>

          <Link href="/services" className="hover:text-gray-200 transition">
            Services
          </Link>

          <Link
            href="/login"
            className="bg-white text-blue-600 px-4 py-1 rounded-lg hover:bg-gray-200 transition"
          >
            Login
          </Link>

        </div>

      </div>

    </nav>
  );
}