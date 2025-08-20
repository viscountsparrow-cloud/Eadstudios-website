import Image from "next/image";

export default function Home() {
  return (
    <main className="bg-black text-white min-h-screen">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center h-screen text-center">
        <Image src="/logo.png" alt="EAD Studios Logo" width={220} height={220} />
        <h1 className="text-4xl md:text-6xl font-bold mt-6">
          Shaping Dubai's Stories for the World
        </h1>
        <p className="mt-4 text-lg text-gray-300 max-w-2xl">
          EAD Studios is the flagship production arm of Altan Ventures, creating
          cinematic IPs from Dubai for global distribution.
        </p>
        <a
          href="/projects"
          className="mt-8 inline-block px-6 py-3 border border-yellow-500 text-yellow-500 rounded-lg hover:bg-yellow-500 hover:text-black transition"
        >
          Explore Our Slate
        </a>
      </section>

      {/* Projects Preview */}
      <section className="py-20 px-8 bg-gray-900">
        <h2 className="text-3xl font-bold text-center mb-12">Featured Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {["The Incubay", "Startup Dubai", "Modern Dubai Film"].map((title) => (
            <div key={title} className="bg-black border border-gray-700 rounded-xl p-6 hover:border-yellow-500 transition">
              <div className="h-40 bg-gray-800 flex items-center justify-center">
                <span className="text-gray-400">[Image]</span>
              </div>
              <h3 className="mt-4 text-xl font-semibold">{title}</h3>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}