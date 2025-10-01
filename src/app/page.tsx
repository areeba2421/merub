"use client";
import Image from "next/image";

export default function TravelLanding() {
  return (
    <main className="bg-gray-50 text-gray-900">
      {/* Hero Banner */}
      <section className="relative h-[80vh] w-full flex items-center justify-center">
        <Image
          src="/a.jpg"
          alt="Travel Banner"
          fill
          priority
          className="object-cover brightness-75"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center text-white px-6">
          <h1 className="text-5xl md:text-6xl font-extrabold drop-shadow-lg">
            🌍 Explore The World
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">
            Discover breathtaking destinations, adventures, and experiences.
          </p>
          <button className="mt-8 bg-yellow-400 text-black px-8 py-3 rounded-xl font-bold text-lg shadow-lg hover:scale-110 transition">
            Start Your Journey 🚀
          </button>
        </div>
      </section>

      {/* Destinations Section */}
      <section className="max-w-6xl mx-auto py-20 px-6">
        <h2 className="text-3xl font-bold text-center text-indigo-600 mb-12">
          Popular Destinations
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition">
            <Image
              src="/b.jpg"
              alt="Beach"
              width={500}
              height={350}
              className="w-full h-60 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">Sunny Beaches 🏖️</h3>
              <p className="text-gray-600">
                Relax under the sun and enjoy the sea breeze at the world’s most
                beautiful beaches.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition">
            <Image
              src="/c.jpg"
              alt="Mountains"
              width={500}
              height={350}
              className="w-full h-60 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">Majestic Mountains ⛰️</h3>
              <p className="text-gray-600">
                Hike through breathtaking trails and explore hidden gems in the
                mountains.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition">
            <Image
              src="/d.jpg"
              alt="City"
              width={500}
              height={350}
              className="w-full h-60 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">Vibrant Cities 🌆</h3>
              <p className="text-gray-600">
                Experience culture, food, and nightlife in the world’s most
                vibrant cities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-100 text-center py-6 text-gray-600">
        © {new Date().getFullYear()} Travel Explorer. Made with ❤️ in Next.js 15
      </footer>
    </main>
  );
}
