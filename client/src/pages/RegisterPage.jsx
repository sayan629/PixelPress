import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button, Input, Card } from '../components/ui';

export default function RegisterPage() {
  const { register, googleLogin } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(name, email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError('');
    await googleLogin();
    navigate('/dashboard');
  };

  return (
    <div className="grid min-h-screen bg-[#0B0B12] lg:grid-cols-2">
      {/* Left Promotional Panel */}
      <div className="hidden flex-col justify-between border-r border-[#29293A] bg-[#12121C] p-12 lg:flex">
        <Link to="/" className="flex items-center gap-2.5">
          <img src="/logo.png" alt="PixelPress" className="h-9 w-9 rounded-xl object-contain" />
          <span className="text-xl font-bold text-[#F8FAFC]">PixelPress</span>
        </Link>
        <div>
          <h2 className="text-4xl font-bold leading-tight text-[#F8FAFC]">
            Start Creating Studio-Grade Images{' '}
            <span className="text-[#A78BFA]">in Seconds.</span>
          </h2>
          <p className="mt-4 max-w-md text-sm text-[#A1A1AA]">
            Join thousands of creators, designers, and e-commerce sellers using PixelPress every day.
          </p>
        </div>
        <p className="text-xs text-[#5E5D69]">© {new Date().getFullYear()} PixelPress</p>
      </div>

      {/* Right Auth Form */}
      <div className="flex items-center justify-center px-4 py-12">
        <Card className="w-full max-w-md">
          <Link to="/" className="flex items-center justify-center gap-2 lg:hidden">
            <Sparkles className="h-5 w-5 text-[#8B5CF6]" />
            <span className="text-lg font-bold text-[#F8FAFC]">PixelPress</span>
          </Link>

          <h1 className="mt-4 text-center text-2xl font-bold text-[#F8FAFC]">Create your account</h1>
          <p className="mt-1 text-center text-sm text-[#A1A1AA]">Start editing images with AI for free</p>

          {error && (
            <div className="mt-4 rounded-xl border border-[#EF4444]/30 bg-[#EF4444]/10 px-4 py-2.5 text-sm text-[#EF4444]">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <Input
              label="Full Name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex Morgan"
            />
            <Input
              label="Email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
            <Input
              label="Password"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
            />
            <Button type="submit" disabled={loading} className="w-full" size="lg">
              {loading ? 'Creating account...' : 'Create Free Account'}
            </Button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-[#29293A]" />
            <span className="text-xs text-[#A1A1AA]">OR</span>
            <div className="h-px flex-1 bg-[#29293A]" />
          </div>

          <Button type="button" variant="secondary" onClick={handleGoogleSignIn} className="w-full" size="lg">
            Continue with Google
          </Button>

          <p className="mt-6 text-center text-sm text-[#A1A1AA]">
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-[#A78BFA] hover:text-[#C084FC]">
              Sign in
            </Link>
          </p>
        </Card>
      </div>
    </div>
  );
}
