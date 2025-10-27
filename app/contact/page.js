export const metadata = {
  title: "Contact — Linkly",
  description:
    "Get in touch with the Linkly team. We'd love to hear your feedback, ideas, or questions!",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 to-purple-100 flex flex-col">
      {/* Header */}
      <section className="bg-gradient-to-br from-purple-600 to-purple-800 text-white text-center py-24 px-6">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Contact Us</h1>
        <p className="text-purple-200 text-lg max-w-2xl mx-auto">
          Have questions, suggestions, or feedback? We’d love to hear from you!
        </p>
      </section>

      {/* Contact Form */}
      <section className="flex-grow flex items-center justify-center py-16 px-6 md:px-16 lg:px-24">
        <div className="bg-white/80 backdrop-blur-lg shadow-xl rounded-2xl p-8 md:p-12 w-full max-w-2xl border border-purple-100">
          <h2 className="text-2xl md:text-3xl font-bold text-purple-700 mb-6 text-center">
            Send us a message 💬
          </h2>

          <form className="space-y-6">
            <div>
              <label className="block text-gray-700 mb-2 font-medium">Your Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2 font-medium">Your Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2 font-medium">Message</label>
              <textarea
                rows="5"
                placeholder="Write your message..."
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 transition resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-xl transition-all shadow-md"
            >
              Send Message
            </button> 
          </form> 
        </div>
      </section> 

      {/* Footer / Extra Info */}
      <section className="bg-purple-600 text-purple-100 text-center py-12 px-6">
        <h3 className="text-2xl font-semibold mb-2">Prefer Email?</h3>
        <p className="mb-4">
          You can reach us directly at{" "}
          <span className="text-white font-medium">support@linkly.io</span>
        </p>
        <p className="text-purple-300">
          We usually reply within 24 hours 🚀
        </p>
      </section>

      <div className="h-20 bg-gradient-to-t from-purple-200 to-transparent"></div>
    </main>
  );
}
