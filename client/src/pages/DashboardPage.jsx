import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Eraser, Maximize2, Minimize2, Sliders, RefreshCw, Zap, ArrowUpRight, Clock } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import { Button, Card, Badge } from '../components/ui';
import api from '../api/axios';

const quickTools = [
  { to: '/editor/background-remove', label: 'AI BG Remover', icon: Eraser, color: 'from-[#8B5CF6] to-[#C084FC]' },
  { to: '/editor/resize', label: 'Image Resizer', icon: Maximize2, color: 'from-indigo-500 to-blue-600' },
  { to: '/editor/compress', label: 'Compressor', icon: Minimize2, color: 'from-emerald-500 to-teal-600' },
  { to: '/editor/filter', label: 'Image Filters', icon: Sliders, color: 'from-pink-500 to-rose-600' },
  { to: '/editor/convert', label: 'Format Converter', icon: RefreshCw, color: 'from-amber-500 to-orange-600' },
];

export default function DashboardPage() {
  const { user } = useAuth();
  const [summary, setSummary] = useState({ totalImages: 0, creditsUsed: 0, monthlyCredits: 100 });
  const [recentImages, setRecentImages] = useState([]);

  useEffect(() => {
    api.get('/usage/summary').then((res) => setSummary(res.data.summary)).catch(() => {});
    api.get('/images?limit=3').then((res) => setRecentImages(res.data.images || [])).catch(() => {});
  }, []);

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Welcome Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
              Welcome back, {user?.name || 'Creator'}
            </h1>
            <p className="mt-1 text-sm text-[#A1A1AA]">
              Here is an overview of your PixelPress creative workspace.
            </p>
          </div>
          <Link to="/subscription">
            <Button size="md">
              <Zap className="h-4 w-4" />
              <span>Upgrade Plan</span>
            </Button>
          </Link>
        </div>

        {/* Usage Statistics */}
        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <p className="text-xs font-medium uppercase tracking-wider text-[#A1A1AA]">Total Images Processed</p>
            <p className="mt-2 font-mono text-3xl font-bold text-[#F8FAFC]">{summary.totalImages}</p>
          </Card>
          <Card>
            <p className="text-xs font-medium uppercase tracking-wider text-[#A1A1AA]">Monthly Credits</p>
            <p className="mt-2 font-mono text-3xl font-bold text-[#F8FAFC]">
              {summary.creditsUsed} / {summary.monthlyCredits}
            </p>
          </Card>
          <Card>
            <p className="text-xs font-medium uppercase tracking-wider text-[#A1A1AA]">Active Plan</p>
            <div className="mt-2 flex items-center gap-3">
              <p className="text-3xl font-bold capitalize text-[#A78BFA]">{user?.plan || 'free'}</p>
              <Badge variant="primary">Active</Badge>
            </div>
          </Card>
        </div>

        {/* Quick Access to All 5 Editing Tools */}
        <div>
          <h2 className="text-lg font-semibold text-[#F8FAFC]">Quick Editing Tools</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {quickTools.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.to}
                  to={tool.to}
                  className="group rounded-2xl border border-[#29293A] bg-[#171725] p-5 transition hover:border-[#8B5CF6]/50"
                >
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${tool.color}`}>
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#F8FAFC]">{tool.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#A1A1AA] transition group-hover:text-[#A78BFA]" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Recent Projects / Activity */}
        <div>
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-[#F8FAFC]">Recent Activity</h2>
            <Link to="/library" className="text-sm font-medium text-[#A78BFA] hover:text-[#C084FC]">
              View all
            </Link>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {recentImages.length === 0 ? (
              <Card className="p-5 sm:col-span-3">
                <p className="text-sm text-[#A1A1AA]">No recent images yet. Pick a tool above to get started!</p>
              </Card>
            ) : (
              recentImages.map((item) => (
                <Card key={item._id} className="p-5">
                  <p className="truncate text-sm font-semibold text-[#F8FAFC]">{item.originalFilename}</p>
                  <p className="mt-1 text-xs capitalize text-[#A78BFA]">{item.processingType?.replace('-', ' ')}</p>
                  <div className="mt-3 flex items-center gap-1.5 text-xs text-[#A1A1AA]">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                  </div>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
