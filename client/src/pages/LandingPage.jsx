import { Link } from 'react-router-dom';
import {
  Sparkles,
  Eraser,
  Maximize2,
  Minimize2,
  Sliders,
  RefreshCw,
  ArrowRight,
  Check,
  Upload,
  Zap,
  Shield,
} from 'lucide-react';
import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const features = [
  {
    icon: Eraser,
    title: 'AI Background Remover',
    desc: 'Remove backgrounds automatically with ClearBackdrop AI and download crisp transparent PNGs.',
  },
  {
    icon: Maximize2,
    title: 'Smart Image Resizer',
    desc: 'Resize for Instagram, YouTube, LinkedIn, or custom dimensions while preserving aspect ratio.',
  },
  {
    icon: Minimize2,
    title: 'Lossless Compression',
    desc: 'Shrink file sizes dramatically without sacrificing visual clarity using Cloudinary optimization.',
  },
  {
    icon: Sliders,
    title: 'Pro Image Filters',
    desc: 'Apply grayscale, sepia, vintage, vignette, blur, sharpen, and color adjustments in seconds.',
  },
  {
    icon: RefreshCw,
    title: 'Format Converter',
    desc: 'Convert seamlessly between JPG, PNG, WEBP, and AVIF with instant preview and download.',
  },
  {
    icon: Shield,
    title: 'Cloud Image Library',
    desc: 'Every uploaded and edited image is stored securely in your personal cloud workspace.',
  },
];

const faqs = [
  {
    q: 'What image formats does PixelPress support?',
    a: 'PixelPress supports JPG, JPEG, PNG, WEBP, and AVIF for both uploads and format conversions.',
  },
  {
    q: 'How does the AI Background Remover work?',
    a: 'Upload any photo and our ClearBackdrop AI integration isolates the subject and outputs a transparent PNG.',
  },
  {
    q: 'Can I start for free?',
    a: 'Yes! Our Free plan includes 25 monthly processing credits and 5 AI background removals with no credit card required.',
  },
  {
    q: 'How are payments handled?',
    a: 'Subscriptions are powered by Razorpay (Test Mode during development) with instant plan activation.',
  },
];

export default function LandingPage() {
  const [sliderPos, setSliderPos] = useState(50);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-24 sm:pt-28 sm:pb-32">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-900/25 via-zinc-950 to-zinc-950" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="mx-auto max-w-4xl text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            Everything You Need to Edit Images,{' '}
            <span className="bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
              All in One Place
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-400">
            Remove backgrounds with AI, resize for social media, compress without quality loss, apply filters, and
            convert formats—right in your browser.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-violet-600/25 transition hover:from-violet-500 hover:to-purple-500"
            >
              <span>Start Editing Free</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/features"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/70 px-6 py-3.5 text-sm font-semibold text-zinc-200 transition hover:border-zinc-700 hover:bg-zinc-900"
            >
              Explore Features
            </Link>
          </div>

          {/* Interactive Upload Demo Preview */}
          <div className="mx-auto mt-16 max-w-4xl rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4 shadow-2xl sm:p-6">
            <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-zinc-700 bg-zinc-950/70 px-6 py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-600/20 text-violet-400">
                <Upload className="h-7 w-7" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">Drop an image to start editing</h3>
              <p className="mt-1 text-sm text-zinc-400">Supports JPG, PNG, WEBP, and AVIF up to 15MB</p>
              <Link
                to="/register"
                className="mt-6 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-500"
              >
                Open Workspace
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section className="border-t border-zinc-800/80 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">All-in-One Editing Suite</h2>
            <p className="mt-3 text-zinc-400">No more switching between five different tools.</p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="rounded-2xl border border-zinc-800/80 bg-zinc-900/50 p-6 transition hover:border-violet-500/40"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-600/15 text-violet-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-white">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Before / After Comparison */}
      <section className="border-t border-zinc-800/80 bg-zinc-900/30 py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white">AI Background Removal</h2>
            <p className="mt-3 text-zinc-400">Drag the slider to compare original vs. transparent output.</p>
          </div>
          <div className="mt-10 rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
            <div className="relative h-72 w-full overflow-hidden rounded-xl checkerboard-bg sm:h-96">
              {/* Right / Base Layer: Transparent Cutout */}
              <img
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&q=80"
                alt="Transparent PNG result"
                className="h-full w-full object-contain p-6 drop-shadow-[0_20px_35px_rgba(139,92,246,0.35)]"
              />
              <span className="absolute right-4 bottom-4 rounded-lg bg-[#8B5CF6]/90 px-3 py-1.5 text-xs font-semibold text-white">
                Transparent PNG
              </span>

              {/* Left / Clipped Layer: Original Image with Background */}
              <div
                className="absolute inset-0 overflow-hidden bg-gradient-to-br from-amber-500/20 via-rose-500/20 to-violet-900/40"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <img
                  src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&q=80"
                  alt="Original image with background"
                  className="h-full w-full object-cover"
                />
                <span className="absolute bottom-4 left-4 rounded-lg bg-zinc-950/85 px-3 py-1.5 text-xs font-semibold text-zinc-200">
                  Original Image
                </span>
              </div>

              {/* Slider Divider */}
              <div
                className="absolute inset-y-0 w-0.5 bg-[#8B5CF6] shadow-[0_0_10px_#8B5CF6]"
                style={{ left: `${sliderPos}%` }}
              />
            </div>
            <input
              type="range"
              min="5"
              max="95"
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              className="mt-4 w-full accent-violet-500"
              aria-label="Before and after comparison slider"
            />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-t border-zinc-800/80 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white">How PixelPress Works</h2>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              { step: '01', title: 'Upload Your Image', desc: 'Drag and drop any JPG, PNG, WEBP, or AVIF file.' },
              { step: '02', title: 'Choose Your Tool', desc: 'Remove background, resize, compress, filter, or convert.' },
              { step: '03', title: 'Preview & Download', desc: 'Compare before and after, then download instantly.' },
            ].map((item) => (
              <div key={item.step} className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-6">
                <span className="text-xs font-bold tracking-wider text-violet-400">STEP {item.step}</span>
                <h3 className="mt-2 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-zinc-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="border-t border-zinc-800/80 bg-zinc-900/30 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white">Simple, Transparent Pricing</h2>
            <p className="mt-3 text-zinc-400">Start free, upgrade when you need more power.</p>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {[
              {
                name: 'Free',
                price: '₹0',
                features: ['25 credits / month', '5 AI background removals', 'Basic resize & compress'],
                highlight: false,
              },
              {
                name: 'Pro',
                price: '₹499',
                features: ['500 credits / month', '150 AI background removals', 'All filters & AVIF conversion'],
                highlight: true,
              },
              {
                name: 'Business',
                price: '₹1,499',
                features: ['2,500 credits / month', '1,000 AI background removals', 'Priority support & analytics'],
                highlight: false,
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl border p-6 ${
                  plan.highlight
                    ? 'border-violet-500 bg-violet-950/20 shadow-xl shadow-violet-600/10'
                    : 'border-zinc-800 bg-zinc-900/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
                  {plan.highlight && (
                    <span className="rounded-full bg-violet-600/20 px-3 py-0.5 text-xs font-medium text-violet-300">
                      Popular
                    </span>
                  )}
                </div>
                <p className="mt-4 text-3xl font-bold text-white">
                  {plan.price}
                  <span className="text-sm font-normal text-zinc-400"> / month</span>
                </p>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-zinc-300">
                      <Check className="h-4 w-4 text-violet-400" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/pricing"
                  className={`mt-8 block w-full rounded-xl py-2.5 text-center text-sm font-semibold transition ${
                    plan.highlight
                      ? 'bg-violet-600 text-white hover:bg-violet-500'
                      : 'border border-zinc-700 text-zinc-200 hover:bg-zinc-800'
                  }`}
                >
                  Choose {plan.name}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-zinc-800/80 py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold text-white">Frequently Asked Questions</h2>
          <div className="mt-10 space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5">
                <h3 className="font-semibold text-white">{faq.q}</h3>
                <p className="mt-2 text-sm text-zinc-400">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
