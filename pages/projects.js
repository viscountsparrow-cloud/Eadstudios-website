import Head from "next/head";

export default function Projects() {
  const projects = [
    { title: "The Incubay", desc: "A startup reality format blending media and investment." },
    { title: "Startup Dubai", desc: "TLC-style reality show showcasing Dubai's entrepreneurs." },
    { title: "Modern Dubai Film", desc: "A feel-good film about cultural encounters in Dubai." }
  ];

  return (
    <main className="bg-black text-white min-h-screen p-12">
      <Head><title>Projects — EAD Studios</title></Head>
      <h1 className="text-4xl font-bold mb-6">Our Projects</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {projects.map((p) => (
          <div key={p.title} className="bg-gray-900 p-6 rounded-xl border border-gray-700 hover:border-yellow-500 transition">
            <h2 className="text-2xl font-semibold">{p.title}</h2>
            <p className="text-gray-400 mt-2">{p.desc}</p>
          </div>
        ))}
      </div>
    </main>
  );
}