import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-[91vh] bg-purple-50 flex flex-col justify-center">
      {/* Hero Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 items-center h-[80vh] px-6 md:px-16 lg:px-24 gap-8">
        {/* Left Text Section */}
        <div className="flex flex-col gap-6 items-start justify-center text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-extrabold text-purple-700 leading-tight">
            The best URL shortener for your business.
          </h1>

          <p className="text-gray-700 text-lg max-w-lg">
            Create branded links, track performance, and grow your brand with our
            easy-to-use URL shortening service. Boost your online presence with
            smart, shareable URLs.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-4">
            <Link
              href="/generate"
              className="bg-purple-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-purple-700 transition-colors shadow-md"
            >
              Try Now
            </Link>
            <Link
              href="/github"
              className="border border-purple-600 text-purple-700 px-6 py-3 rounded-xl hover:bg-purple-100 transition-colors font-semibold"
            >
              GitHub
            </Link>
          </div>
        </div>

        {/* Right Image Section */}
        <div className="relative w-full h-[350px] md:h-[450px] flex justify-center items-center">
          <Image
            src="/vector.jpg"
            alt="URL Shortener Illustration"
            fill
            className="object-contain mix-blend-darken"
            priority
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-20 px-6 md:px-16 lg:px-24">
        <h2 className="text-3xl md:text-4xl font-bold text-purple-700 text-center mb-12">
          Why Choose Linkly?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          <div className="p-6 rounded-2xl bg-purple-50 hover:bg-purple-100 transition-all shadow">
            <h3 className="text-xl font-semibold text-purple-700 mb-2">⚡ Fast & Reliable</h3>
            <p className="text-gray-600">
              Get your short links instantly with our high-performance system.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-purple-50 hover:bg-purple-100 transition-all shadow">
            <h3 className="text-xl font-semibold text-purple-700 mb-2">📊 Analytics</h3>
            <p className="text-gray-600">
              Track clicks, sources, and growth with real-time insights.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-purple-50 hover:bg-purple-100 transition-all shadow">
            <h3 className="text-xl font-semibold text-purple-700 mb-2">🔒 Secure</h3>
            <p className="text-gray-600">
              All links are encrypted and safe — no spam, no phishing.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-purple-100 py-20 px-6 md:px-16 lg:px-24 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-purple-700 mb-10">
          How It Works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="bg-white p-6 rounded-2xl shadow hover:scale-105 transition-transform">
            <h3 className="text-lg font-semibold text-purple-700 mb-2">1️⃣ Enter URL</h3>
            <p className="text-gray-600">
              Paste your long URL into our shortener input box.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow hover:scale-105 transition-transform">
            <h3 className="text-lg font-semibold text-purple-700 mb-2">2️⃣ Generate Link</h3>
            <p className="text-gray-600">
              Click "Generate" and get your unique short link instantly.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow hover:scale-105 transition-transform">
            <h3 className="text-lg font-semibold text-purple-700 mb-2">3️⃣ Share & Track</h3>
            <p className="text-gray-600">
              Share your link anywhere and track how it performs.
            </p>
          </div>
        </div>
      </section>
 
      {/* CTA Section */}
      <section className="bg-purple-600 text-white py-20 px-6 md:px-16 lg:px-24 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Ready to shorten your first link?
        </h2>
        <p className="text-purple-100 mb-8">
          Start for free — no signup required, no limits.
        </p>
        <Link
          href="/generate"
          className="bg-white text-purple-700 font-semibold px-8 py-4 rounded-xl hover:bg-purple-200 transition-all shadow-lg"
        >
          Try It Now
        </Link>
      </section>

      {/* Footer Gradient */}
      <div className="h-24 bg-gradient-to-t from-purple-200 to-transparent"></div>
    </main>
  );
}
