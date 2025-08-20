import Head from "next/head";

export default function Contact() {
  return (
    <main className="bg-black text-white min-h-screen p-12">
      <Head><title>Contact — EAD Studios</title></Head>
      <h1 className="text-4xl font-bold mb-6">Contact Us</h1>
      <form className="space-y-6 max-w-lg">
        <input type="text" placeholder="Name" className="w-full p-3 rounded bg-gray-800 text-white border border-gray-700" />
        <input type="email" placeholder="Email" className="w-full p-3 rounded bg-gray-800 text-white border border-gray-700" />
        <textarea placeholder="Message" className="w-full p-3 rounded bg-gray-800 text-white border border-gray-700" rows="5"></textarea>
        <button className="px-6 py-3 bg-yellow-500 text-black rounded-lg font-semibold hover:bg-yellow-400 transition">Send</button>
      </form>
    </main>
  );
}