import { useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { Card, Badge } from '../components/ui';

export default function SettingsPage() {
  const [notifications, setNotifications] = useState(true);

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-xl space-y-6">
        <h1 className="text-2xl font-bold text-[#F8FAFC] sm:text-3xl">Settings</h1>
        <Card className="space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[#F8FAFC]">Dark Theme</p>
              <p className="text-xs text-[#A1A1AA]">Obsidian dark-first PixelPress theme.</p>
            </div>
            <Badge variant="primary">Active</Badge>
          </div>
          <div className="flex items-center justify-between border-t border-[#29293A] pt-4">
            <div>
              <p className="text-sm font-medium text-[#F8FAFC]">Email Notifications</p>
              <p className="text-xs text-[#A1A1AA]">Receive processing and billing updates.</p>
            </div>
            <input
              type="checkbox"
              checked={notifications}
              onChange={(e) => setNotifications(e.target.checked)}
              className="h-4 w-4 accent-[#8B5CF6]"
            />
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
