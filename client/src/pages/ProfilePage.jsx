import { useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import { Button, Card, Input } from '../components/ui';
import api from '../api/axios';

export default function ProfilePage() {
  const { user, setUser } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [saved, setSaved] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    const { data } = await api.put('/users/profile', { name });
    setUser(data.user);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-xl space-y-6">
        <h1 className="text-2xl font-bold text-[#F8FAFC] sm:text-3xl">User Profile</h1>
        <Card>
          <form onSubmit={handleSave} className="space-y-4">
            <Input
              label="Full Name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Input
              label="Email"
              type="email"
              disabled
              value={user?.email || ''}
              className="opacity-60"
            />
            <Button type="submit">Save Changes</Button>
            {saved && <p className="text-sm text-[#22C55E]">Profile updated (local fixture state).</p>}
          </form>
        </Card>
      </div>
    </DashboardLayout>
  );
}
