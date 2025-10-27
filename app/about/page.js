import Link from "next/link";

export const metadata = {
  title: "About — Linkly",
  description:
    "Learn more about Linkly — the fast, secure, and modern URL shortener built for individuals and businesses.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-purple-50 flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-600 to-purple-800 text-white py-24 px-6 md:px-16 lg:px-24 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">About Linkly</h1>
        <p className="text-purple-200 text-lg max-w-2xl mx-auto">
          Linkly is more than just a URL shortener — it’s a platform designed to help
          creators, developers, and businesses build trust and track success with every click.
        </p>
      </section>

      {/* Our Story */}
      <section className="py-20 px-6 md:px-16 lg:px-24 text-center md:text-left">
        <div className="max-w-4xl mx-auto space-y-6">
          <h2 className="text-3xl font-bold text-purple-700 mb-2">Our Story</h2>
          <p className="text-gray-700 text-lg">
            Linkly was built with one simple idea — to make sharing smarter.
            In a world filled with endless long URLs and messy tracking links,
            we wanted a solution that was both **simple** and **powerful**.
          </p>
          <p className="text-gray-700 text-lg">
            Today, Linkly helps thousands of users create branded, trackable,
            and secure short links that not only look good but also provide valuable insights.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="bg-white py-20 px-6 md:px-16 lg:px-24">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <h2 className="text-3xl font-bold text-purple-700">Our Mission</h2>
          <p className="text-gray-700 text-lg max-w-3xl mx-auto">
            To empower individuals and businesses with simple, secure, and scalable
            link management — turning every click into meaningful insight.
          </p>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-purple-100 py-20 px-6 md:px-16 lg:px-24">
        <h2 className="text-3xl md:text-4xl font-bold text-purple-700 text-center mb-12">
          Our Core Values
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          <div className="bg-white p-6 rounded-2xl shadow hover:scale-105 transition-transform">
            <h3 className="text-xl font-semibold text-purple-700 mb-3">⚡ Simplicity</h3>
            <p className="text-gray-600">
              We keep things intuitive, fast, and clutter-free — so anyone can shorten a link in seconds.
            </p> 
          </div>

          <div className="bg-white p-6 rounded-2xl shadow hover:scale-105 transition-transform">
            <h3 className="text-xl font-semibold text-purple-700 mb-3">🔒 Security</h3>
            <p className="text-gray-600">
              Your links and data are safe with enterprise-grade encryption and protection.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow hover:scale-105 transition-transform">
            <h3 className="text-xl font-semibold text-purple-700 mb-3">📊 Transparency</h3>
            <p className="text-gray-600">
              Every click matters — and we make sure you know exactly how your links perform.
            </p>
          </div>
        </div>
      </section>

      {/* Team / Creator Section */}
      <section className="py-20 px-6 md:px-16 lg:px-24 bg-white text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-purple-700 mb-8">
          Built with ❤️ by Developers
        </h2>
        <p className="text-gray-700 max-w-3xl mx-auto mb-10">
          Linkly is built and maintained by passionate developers who care about creating
          tools that make the internet a cleaner, smarter place.
        </p>
        <p className="text-purple-600 font-medium">
          “A short link, a long impact.”
        </p>
      </section>

      {/* CTA Section */}
      <section className="bg-purple-600 text-white py-20 px-6 md:px-16 lg:px-24 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Start Shortening Smarter
        </h2>
        <p className="text-purple-100 mb-8">
          Experience the power of simplicity and analytics combined.
        </p>
        <Link
          href="/generate"
          className="bg-white text-purple-700 font-semibold px-8 py-4 rounded-xl hover:bg-purple-200 transition-all shadow-lg"
        >
          Try Linkly Now
        </Link>
      </section>

      <div className="h-20 bg-gradient-to-t from-purple-200 to-transparent"></div>
    </main>
  );
}
