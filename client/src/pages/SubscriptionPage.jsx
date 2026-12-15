import { useState, useEffect } from 'react';
import { Check, Coins } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import { Button, Card, Badge } from '../components/ui';
import api from '../api/axios';

const FALLBACK_PLANS = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    features: ['100 processing credits / month', '50 AI background removals', 'Basic resize & compress'],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 499,
    features: ['500 processing credits / month', '150 AI background removals', 'All filters & AVIF conversion'],
  },
  {
    id: 'business',
    name: 'Business',
    price: 1499,
    features: ['2,500 processing credits / month', '1,000 AI background removals', 'Priority support & analytics'],
  },
];

export default function SubscriptionPage() {
  const { user, setUser } = useAuth();
  const [plans, setPlans] = useState(FALLBACK_PLANS);
  const [summary, setSummary] = useState(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const loadSummary = () => {
    api.get('/usage/summary').then((res) => setSummary(res.data.summary)).catch(() => {});
  };

  useEffect(() => {
    api.get('/subscriptions/plans').then((res) => {
      if (res.data?.plans?.length) setPlans(res.data.plans);
    }).catch(() => {});
    loadSummary();
  }, []);

  const handleUpgrade = async (planId) => {
    setMessage('');
    setLoading(true);
    try {
      const { data } = await api.post('/subscriptions/checkout', { planId });
      if (!window.Razorpay) {
        setMessage('Razorpay Checkout SDK not loaded. Refresh the page and try again.');
        setLoading(false);
        return;
      }
      const options = {
        key: data.keyId || import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: data.order.amount,
        currency: data.order.currency,
        name: 'PixelPress',
        description: `${data.plan.name} Plan`,
        order_id: data.order.id,
        handler: async (response) => {
          try {
            const verifyRes = await api.post('/subscriptions/verify', {
              ...response,
              planId,
            });
            setUser((prev) => ({ ...prev, plan: planId }));
            loadSummary();
            setMessage(verifyRes.data.message || `Upgraded to ${data.plan.name} plan!`);
          } catch (err) {
            setMessage(err.response?.data?.message || 'Payment verification failed.');
          }
        },
        theme: { color: '#8B5CF6' },
      };
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Unable to start Razorpay checkout.');
    } finally {
      setLoading(false);
    }
  };

  const remainingCredits = summary ? Math.max(0, summary.monthlyCredits - summary.creditsUsed) : 100;

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Top Balance Header Card */}
        <Card className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-[#F8FAFC] sm:text-3xl">PixelPress Credits &amp; Plans</h1>
            <p className="mt-1 text-sm text-[#A1A1AA]">
              AI Background Removal = 1 credit • Resize, Compress, Filters, Convert = 1 credit
            </p>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-5 py-3">
            <Coins className="h-6 w-6 text-[#A78BFA]" />
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wider text-[#A1A1AA]">Current Balance</p>
              <p className="font-mono text-xl font-bold text-[#A78BFA]">{remainingCredits} Credits</p>
            </div>
          </div>
        </Card>

        {message && (
          <div className="rounded-xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-4 py-3 text-sm text-[#A78BFA]">
            {message}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((p) => {
            const isCurrent = (user?.plan || 'free') === p.id;
            return (
              <Card
                key={p.id}
                className={
                  p.id === 'pro'
                    ? 'border-[#8B5CF6] bg-[#171725] shadow-xl shadow-[#8B5CF6]/10'
                    : isCurrent
                    ? 'border-[#8B5CF6]/50 bg-[#8B5CF6]/5'
                    : ''
                }
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-[#F8FAFC]">{p.name}</h2>
                  {p.id === 'pro' ? (
                    <Badge variant="primary">Best Value</Badge>
                  ) : isCurrent ? (
                    <Badge variant="neutral">Current</Badge>
                  ) : null}
                </div>
                <p className="mt-3 font-mono text-3xl font-bold text-[#F8FAFC]">
                  ₹{p.price}
                  <span className="font-sans text-sm font-normal text-[#A1A1AA]"> / mo</span>
                </p>
                <ul className="mt-5 space-y-2.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-xs text-[#A1A1AA]">
                      <Check className="h-4 w-4 shrink-0 text-[#8B5CF6]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  disabled={isCurrent || p.price === 0 || loading}
                  onClick={() => handleUpgrade(p.id)}
                  variant={isCurrent ? 'secondary' : 'primary'}
                  className="mt-6 w-full"
                >
                  {isCurrent ? 'Current Plan' : p.price === 0 ? 'Free Tier' : `Upgrade to ${p.name}`}
                </Button>
              </Card>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}
