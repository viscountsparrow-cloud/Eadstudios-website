import Image from "next/image";
import Head from "next/head";

export default function Home() {
  return (
    <main className="bg-black text-white min-h-screen">
      <Head>
        <title>EAD Studios</title>
        <meta name="description" content="EAD Studios — Shaping Dubai's Stories for the World" />
      </Head>

      <header className="fixed top-0 w-full z-10 bg-black/60 backdrop-blur border-b border-white/10">
        <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <Image src="/logo.png" alt="EAD Studios" width={44} height={44} />
            <span className="font-semibold tracking-wide">EAD Studios</span>
          </div>
          <ul className="flex items-center gap-6 text-sm text-gray-300">
            <li><a href="/about" className="hover:text-white">About</a></li>
            <li><a href="/projects" className="hover:text-white">Projects</a></li>
            <li><a href="/contact" className="hover:text-white">Contact</a></li>
          </ul>
        </nav>
      </header>

      <section className="flex flex-col items-center justify-center h-screen text-center px-6">
        <div className="mt-20" />
        <Image src="/logo.png" alt="EAD Studios Logo" width={180} height={180} priority />
        <h1 className="text-4xl md:text-6xl font-bold mt-6 leading-tight">
          Shaping Dubai&apos;s Stories for the World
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

      <section className="py-20 px-8 bg-gray-900">
        <h2 className="text-3xl font-bold text-center mb-12">Featured Projects</h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {["The Incubay", "Startup Dubai", "Modern Dubai Film"].map((title) => (
            <div key={title} className="bg-black border border-gray-700 rounded-xl p-6 hover:border-yellow-500 transition">
              <div className="h-40 bg-gray-800 flex items-center justify-center rounded-lg">
                <span className="text-gray-400">[Image]</span>
              </div>
              <h3 className="mt-4 text-xl font-semibold">{title}</h3>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-gray-500 text-sm py-10">
        © {new Date().getFullYear()} EAD Studios · Altan Ventures
      </footer>
    </main>
  );
}
