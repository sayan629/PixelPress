import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Eraser, Maximize2, Minimize2, Sliders, RefreshCw, FolderOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

const tools = [
  {
    icon: Eraser,
    title: 'AI Background Remover',
    desc: 'Powered by ClearBackdrop API. Automatically detect subjects and export transparent PNGs.',
  },
  {
    icon: Maximize2,
    title: 'Image Resizer',
    desc: 'One-click presets for Instagram, YouTube, Facebook, LinkedIn, or custom pixel dimensions.',
  },
  {
    icon: Minimize2,
    title: 'Image Compressor',
    desc: 'Adjust quality sliders and compare original vs. compressed file sizes in real time.',
  },
  {
    icon: Sliders,
    title: 'Image Filters',
    desc: 'Grayscale, blur, sharpen, brightness, contrast, saturation, sepia, vintage, and vignette.',
  },
  {
    icon: RefreshCw,
    title: 'Format Converter',
    desc: 'Convert between JPG, PNG, WEBP, and AVIF with Cloudinary-powered optimization.',
  },
  {
    icon: FolderOpen,
    title: 'Image Library',
    desc: 'Rename, organize, inspect metadata, and re-download your processed images anytime.',
  },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white sm:text-5xl">Powerful Editing Tools</h1>
          <p className="mx-auto mt-4 max-w-2xl text-zinc-400">
            Every tool you need for modern content creation, e-commerce, and social media.
          </p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((t) => {
            const Icon = t.icon;
            return (
              <div key={t.title} className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-600/15 text-violet-400">
                  <Icon className="h-6 w-6" />
                </div>
                <h2 className="mt-4 text-xl font-semibold text-white">{t.title}</h2>
                <p className="mt-2 text-sm text-zinc-400">{t.desc}</p>
              </div>
            );
          })}
        </div>
        <div className="mt-14 text-center">
          <Link
            to="/register"
            className="inline-block rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white hover:bg-violet-500"
          >
            Get Started Free
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
