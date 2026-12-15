import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-white">About PixelPress</h1>
        <p className="mt-6 text-lg leading-relaxed text-zinc-300">
          PixelPress is an all-in-one AI-powered image editing platform built to make professional image manipulation
          fast, intuitive, and accessible to everyone.
        </p>
        <p className="mt-4 leading-relaxed text-zinc-400">
          Instead of juggling separate apps for background removal, resizing, compression, filters, and format
          conversion, PixelPress unifies every workflow in a single cloud-backed workspace.
        </p>
      </main>
      <Footer />
    </div>
  );
}
