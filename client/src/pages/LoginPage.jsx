import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button, Input, Card } from '../components/ui';

export default function LoginPage() {
  const { login, googleLogin } = useAuth();
  const navigate = useNavigate();
  const googleBtnRef = useRef(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
    if (window.google?.accounts?.id && clientId && googleBtnRef.current) {
      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: async (response) => {
          try {
            await googleLogin(response.credential);
            navigate('/dashboard');
          } catch (err) {
            setError(err.message || 'Google sign-in failed');
          }
        },
      });
      window.google.accounts.id.renderButton(googleBtnRef.current, {
        theme: 'filled_black',
        size: 'large',
        width: '100%',
      });
    }
  }, [googleLogin, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Failed to sign in');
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
            Everything You Need to Edit Images,{' '}
            <span className="text-[#A78BFA]">All in One Place.</span>
          </h2>
          <p className="mt-4 max-w-md text-sm text-[#A1A1AA]">
            AI background removal, smart resizing, lossless compression, pro filters, and format conversion in one
            obsidian-dark creative studio.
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

          <h1 className="mt-4 text-center text-2xl font-bold text-[#F8FAFC]">Welcome back</h1>
          <p className="mt-1 text-center text-sm text-[#A1A1AA]">Sign in to your PixelPress workspace</p>

          {error && (
            <div className="mt-4 rounded-xl border border-[#EF4444]/30 bg-[#EF4444]/10 px-4 py-2.5 text-sm text-[#EF4444]">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
            <Button type="submit" disabled={loading} className="w-full" size="lg">
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-[#29293A]" />
            <span className="text-xs text-[#A1A1AA]">OR</span>
            <div className="h-px flex-1 bg-[#29293A]" />
          </div>

          <div ref={googleBtnRef} className="flex justify-center" />

          <p className="mt-6 text-center text-sm text-[#A1A1AA]">
            Don&apos;t have an account?{' '}
            <Link to="/register" className="font-medium text-[#A78BFA] hover:text-[#C084FC]">
              Create one
            </Link>
          </p>
        </Card>
      </div>
    </div>
  );
}
