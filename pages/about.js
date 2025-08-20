import Head from "next/head";

export default function About() {
  return (
    <main className="bg-black text-white min-h-screen p-12">
      <Head><title>About — EAD Studios</title></Head>
      <h1 className="text-4xl font-bold mb-6">About Us</h1>
      <p className="text-lg text-gray-300 max-w-3xl">
        EAD Studios is the flagship production arm of Altan Ventures, focused on creating 
        innovative cinematic IPs that highlight Dubai as a hub for global media. 
        Our vision is to merge creativity, culture, and technology into scalable projects.
      </p>
    </main>
  );
}