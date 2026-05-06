import { useState } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { useAdmin } from '@/components/admin/AdminLayout';
import { User, Lock, Bell, Monitor, Save, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

const TABS = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'security', label: 'Security', icon: Lock },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'system', label: 'System', icon: Monitor },
];

function ProfileTab() {
  const [form, setForm] = useState({
    name: 'Alice Mercer',
    email: 'alice@cablesale.com',
    phone: '+44 7911 123456',
    bio: 'Administrator at CableSale. Managing product catalog and customer orders.',
    company: 'CableSale Ltd',
    location: 'London, UK',
  });

  const handleSave = () => {
    toast.success('Profile updated successfully.');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Avatar className="w-16 h-16">
          <AvatarFallback className="bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-400 text-xl font-bold">AM</AvatarFallback>
        </Avatar>
        <div>
          <Button variant="outline" size="sm">Change Photo</Button>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">JPG, PNG or GIF. Max 2MB.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label>Full Name</Label>
          <Input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
        </div>
        <div className="space-y-1.5">
          <Label>Email Address</Label>
          <Input value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} type="email" />
        </div>
        <div className="space-y-1.5">
          <Label>Phone</Label>
          <Input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
        </div>
        <div className="space-y-1.5">
          <Label>Company</Label>
          <Input value={form.company} onChange={e => setForm(f => ({ ...f, company: e.target.value }))} />
        </div>
        <div className="space-y-1.5">
          <Label>Location</Label>
          <Input value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))} />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label>Bio</Label>
        <textarea
          value={form.bio}
          onChange={e => setForm(f => ({ ...f, bio: e.target.value }))}
          rows={3}
          className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm px-3 py-2 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
        />
      </div>

      <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700 text-white gap-2">
        <Save className="w-4 h-4" /> Save Profile
      </Button>
    </div>
  );
}

function SecurityTab() {
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [form, setForm] = useState({ current: '', newPass: '', confirm: '' });

  const handleSave = () => {
    if (!form.current || !form.newPass || !form.confirm) {
      toast.error('Please fill in all password fields.');
      return;
    }
    if (form.newPass !== form.confirm) {
      toast.error('New passwords do not match.');
      return;
    }
    if (form.newPass.length < 8) {
      toast.error('Password must be at least 8 characters.');
      return;
    }
    toast.success('Password changed successfully.');
    setForm({ current: '', newPass: '', confirm: '' });
  };

  return (
    <div className="space-y-6 max-w-md">
      <div>
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Change Password</h3>
        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label>Current Password</Label>
            <div className="relative">
              <Input
                type={showCurrent ? 'text' : 'password'}
                value={form.current}
                onChange={e => setForm(f => ({ ...f, current: e.target.value }))}
                placeholder="Enter current password"
              />
              <button type="button" onClick={() => setShowCurrent(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                {showCurrent ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>New Password</Label>
            <div className="relative">
              <Input
                type={showNew ? 'text' : 'password'}
                value={form.newPass}
                onChange={e => setForm(f => ({ ...f, newPass: e.target.value }))}
                placeholder="Min. 8 characters"
              />
              <button type="button" onClick={() => setShowNew(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {form.newPass && (
              <div className="flex gap-1 mt-1">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className={cn('h-1 flex-1 rounded-full', form.newPass.length >= i * 3 ? i <= 2 ? 'bg-red-400' : i === 3 ? 'bg-amber-400' : 'bg-green-500' : 'bg-gray-200 dark:bg-gray-700')} />
                ))}
                <span className="text-xs text-gray-500 ml-1">{form.newPass.length < 6 ? 'Weak' : form.newPass.length < 10 ? 'Fair' : form.newPass.length < 12 ? 'Good' : 'Strong'}</span>
              </div>
            )}
          </div>
          <div className="space-y-1.5">
            <Label>Confirm New Password</Label>
            <Input
              type="password"
              value={form.confirm}
              onChange={e => setForm(f => ({ ...f, confirm: e.target.value }))}
              placeholder="Repeat new password"
            />
          </div>
        </div>
        <Button onClick={handleSave} className="mt-4 bg-blue-600 hover:bg-blue-700 text-white gap-2">
          <Save className="w-4 h-4" /> Update Password
        </Button>
      </div>

      <Separator />

      <div>
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Two-Factor Authentication</h3>
        <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
          <div>
            <p className="text-sm font-medium text-gray-900 dark:text-white">Authenticator App</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Use an app like Google Authenticator</p>
          </div>
          <Switch onCheckedChange={v => toast.success(v ? '2FA enabled.' : '2FA disabled.')} />
        </div>
      </div>
    </div>
  );
}

function NotificationsTab() {
  const [prefs, setPrefs] = useState({
    newOrder: true,
    orderShipped: true,
    lowStock: true,
    newUser: false,
    weeklyReport: true,
    marketingEmails: false,
    browserPush: true,
    smsAlerts: false,
  });

  const toggle = (key: keyof typeof prefs) => {
    setPrefs(p => ({ ...p, [key]: !p[key] }));
    toast.success('Notification preference updated.');
  };

  const items = [
    { key: 'newOrder' as const, label: 'New Orders', desc: 'Get notified when a new order is placed' },
    { key: 'orderShipped' as const, label: 'Order Shipped', desc: 'Notify when an order ships' },
    { key: 'lowStock' as const, label: 'Low Stock Alerts', desc: 'Alert when product stock falls below threshold' },
    { key: 'newUser' as const, label: 'New User Registrations', desc: 'Notify when a new user registers' },
    { key: 'weeklyReport' as const, label: 'Weekly Reports', desc: 'Receive weekly analytics summary' },
    { key: 'marketingEmails' as const, label: 'Marketing Emails', desc: 'Receive product updates and promotions' },
    { key: 'browserPush' as const, label: 'Browser Push', desc: 'Receive browser push notifications' },
    { key: 'smsAlerts' as const, label: 'SMS Alerts', desc: 'Receive critical alerts via SMS' },
  ];

  return (
    <div className="space-y-2 max-w-lg">
      {items.map(item => (
        <div key={item.key} className="flex items-center justify-between p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
          <div>
            <p className="text-sm font-medium text-gray-900 dark:text-white">{item.label}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{item.desc}</p>
          </div>
          <Switch checked={prefs[item.key]} onCheckedChange={() => toggle(item.key)} />
        </div>
      ))}
    </div>
  );
}

function SystemTab() {
  const { darkMode, toggleDark } = useAdmin();
  const [lang, setLang] = useState('en');
  const [tz, setTz] = useState('Europe/London');
  const [currency, setCurrency] = useState('GBP');

  const handleSave = () => toast.success('System settings saved.');

  return (
    <div className="space-y-6 max-w-md">
      <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
        <div>
          <p className="text-sm font-medium text-gray-900 dark:text-white">Dark Mode</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Toggle admin panel dark theme</p>
        </div>
        <Switch checked={darkMode} onCheckedChange={toggleDark} />
      </div>

      <div className="space-y-4">
        <div className="space-y-1.5">
          <Label>Language</Label>
          <Select value={lang} onValueChange={setLang}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="en">English (UK)</SelectItem>
              <SelectItem value="en-us">English (US)</SelectItem>
              <SelectItem value="fr">Français</SelectItem>
              <SelectItem value="de">Deutsch</SelectItem>
              <SelectItem value="es">Español</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label>Timezone</Label>
          <Select value={tz} onValueChange={setTz}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="Europe/London">Europe/London (GMT+0)</SelectItem>
              <SelectItem value="Europe/Paris">Europe/Paris (GMT+1)</SelectItem>
              <SelectItem value="America/New_York">America/New_York (GMT-5)</SelectItem>
              <SelectItem value="America/Los_Angeles">America/Los_Angeles (GMT-8)</SelectItem>
              <SelectItem value="Asia/Dubai">Asia/Dubai (GMT+4)</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label>Currency</Label>
          <Select value={currency} onValueChange={setCurrency}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="GBP">GBP — British Pound</SelectItem>
              <SelectItem value="USD">USD — US Dollar</SelectItem>
              <SelectItem value="EUR">EUR — Euro</SelectItem>
              <SelectItem value="AED">AED — UAE Dirham</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700 text-white gap-2">
        <Save className="w-4 h-4" /> Save Settings
      </Button>
    </div>
  );
}

export default function AdminSettings() {
  const [activeTab, setActiveTab] = useState('profile');

  const ActiveContent = {
    profile: ProfileTab,
    security: SecurityTab,
    notifications: NotificationsTab,
    system: SystemTab,
  }[activeTab] || ProfileTab;

  return (
    <AdminLayout>
      <div className="space-y-5">
        <div>
          <h1 className="text-xl font-semibold text-gray-900 dark:text-white">Settings</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Manage your account and system preferences</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-6">
          <div className="sm:w-44 flex-shrink-0">
            <nav className="flex sm:flex-col gap-1">
              {TABS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={cn(
                    'flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-left w-full',
                    activeTab === id
                      ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                  )}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span className="hidden sm:inline">{label}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="flex-1 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm p-6">
            <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-5">
              {TABS.find(t => t.id === activeTab)?.label}
            </h2>
            <ActiveContent />
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
