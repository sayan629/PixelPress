import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const plans = [
  {
    name: 'Free',
    price: '₹0',
    desc: 'For casual creators getting started.',
    features: [
      '25 image processing credits / month',
      '5 AI background removals / month',
      'Basic image resizing & compression',
      'Standard format conversion',
      'Basic image history',
    ],
  },
  {
    name: 'Pro',
    price: '₹499',
    desc: 'For designers, marketers, and sellers.',
    highlight: true,
    features: [
      '500 image processing credits / month',
      '150 AI background removals / month',
      'All advanced image filters',
      'Full format conversion (incl. AVIF)',
      'Extended image history & priority processing',
    ],
  },
  {
    name: 'Business',
    price: '₹1,499',
    desc: 'For teams and high-volume workflows.',
    features: [
      '2,500 image processing credits / month',
      '1,000 AI background removals / month',
      'Extended cloud storage allowance',
      'Advanced usage analytics',
      'Priority support',
    ],
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white sm:text-5xl">Subscription Plans</h1>
          <p className="mx-auto mt-4 max-w-xl text-zinc-400">
            Simple monthly pricing. Upgrade or cancel anytime from your dashboard.
          </p>
        </div>
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`rounded-2xl border p-8 ${
                p.highlight
                  ? 'border-violet-500 bg-violet-950/20 shadow-xl shadow-violet-600/10'
                  : 'border-zinc-800 bg-zinc-900/50'
              }`}
            >
              <h2 className="text-xl font-bold text-white">{p.name}</h2>
              <p className="mt-1 text-sm text-zinc-400">{p.desc}</p>
              <p className="mt-6 text-4xl font-extrabold text-white">
                {p.price}
                <span className="text-sm font-normal text-zinc-400"> / month</span>
              </p>
              <ul className="mt-6 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-zinc-300">
                    <Check className="h-4 w-4 shrink-0 text-violet-400" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/register"
                className={`mt-8 block w-full rounded-xl py-3 text-center text-sm font-semibold transition ${
                  p.highlight
                    ? 'bg-violet-600 text-white hover:bg-violet-500'
                    : 'border border-zinc-700 text-zinc-200 hover:bg-zinc-800'
                }`}
              >
                Get Started
              </Link>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
