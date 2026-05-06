import { useState, useRef } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { User, Shield, Lock, Eye, EyeOff, Camera, Bell, Globe, Database, Smartphone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { useAdminAuth } from '@/context/adminAuth';

type Tab = 'profile' | 'security' | 'privacy';

const PROFILE_KEY = 'cablesale_admin_profile';

const defaultProfile = {
  name: 'Alice Mercer',
  email: 'alice@cablesale.com',
  phone: '+1 555-0101',
  avatarUrl: '',
};

function loadProfile() {
  try {
    const s = localStorage.getItem(PROFILE_KEY);
    return s ? { ...defaultProfile, ...JSON.parse(s) } : defaultProfile;
  } catch {
    return defaultProfile;
  }
}

function PrivacyToggle({ label, desc, checked, onChange }: { label: string; desc: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between py-4 border-b border-gray-100 dark:border-gray-800 last:border-0">
      <div className="flex-1 pr-4">
        <p className="text-sm font-medium text-gray-900 dark:text-white">{label}</p>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{desc}</p>
      </div>
      <button
        onClick={() => onChange(!checked)}
        className={cn(
          'relative w-11 h-6 rounded-full transition-colors duration-200 flex-shrink-0',
          checked ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-700'
        )}
      >
        <span className={cn(
          'absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200',
          checked ? 'translate-x-6' : 'translate-x-1'
        )} />
      </button>
    </div>
  );
}

export default function AdminProfile() {
  const [activeTab, setActiveTab] = useState<Tab>('profile');
  const { resetPassword } = useAdminAuth();

  const [profile, setProfile] = useState(loadProfile);
  const [avatarPreview, setAvatarPreview] = useState(profile.avatarUrl || '');
  const fileRef = useRef<HTMLInputElement>(null);

  const [security, setSecurity] = useState({ current: '', newPass: '', confirm: '' });
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [privacy, setPrivacy] = useState({
    emailNotifications: true,
    smsAlerts: false,
    dataSharing: false,
    activityTracking: true,
    marketingEmails: false,
  });

  const handleAvatarFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) { toast.error('Please select an image file.'); return; }
    const reader = new FileReader();
    reader.onload = ev => {
      const url = ev.target?.result as string;
      setAvatarPreview(url);
      setProfile(p => ({ ...p, avatarUrl: url }));
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const saveProfile = () => {
    if (!profile.name.trim() || !profile.email.trim()) {
      toast.error('Name and email are required.');
      return;
    }
    const saved = { ...profile, avatarUrl: avatarPreview };
    localStorage.setItem(PROFILE_KEY, JSON.stringify(saved));
    toast.success('Profile updated successfully.');
  };

  const changePassword = () => {
    if (!security.current) { toast.error('Enter your current password.'); return; }
    if (!security.newPass || security.newPass.length < 6) { toast.error('New password must be at least 6 characters.'); return; }
    if (security.newPass !== security.confirm) { toast.error('Passwords do not match.'); return; }
    resetPassword(security.newPass);
    setSecurity({ current: '', newPass: '', confirm: '' });
    toast.success('Password changed successfully. Use your new password next time you log in.');
  };

  const initials = profile.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

  const tabs: { id: Tab; label: string; icon: typeof User }[] = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'privacy', label: 'Privacy', icon: Lock },
  ];

  return (
    <AdminLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="text-xl font-semibold text-gray-900 dark:text-white">Account Settings</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Manage your profile, security and privacy preferences</p>
        </div>

        <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={cn(
                'flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-sm font-medium transition-all',
                activeTab === id
                  ? 'bg-white dark:bg-gray-900 text-gray-900 dark:text-white shadow-sm'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
              )}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>

        {activeTab === 'profile' && (
          <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6 space-y-6">
            <div className="flex flex-col items-center gap-4">
              <div className="relative">
                <div
                  className="w-24 h-24 rounded-full overflow-hidden bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center cursor-pointer ring-4 ring-white dark:ring-gray-900 shadow-lg"
                  onClick={() => fileRef.current?.click()}
                >
                  {avatarPreview ? (
                    <img src={avatarPreview} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-2xl font-bold text-white">{initials}</span>
                  )}
                </div>
                <button
                  onClick={() => fileRef.current?.click()}
                  className="absolute bottom-0 right-0 w-8 h-8 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center shadow-md transition-colors"
                >
                  <Camera className="w-4 h-4 text-white" />
                </button>
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarFile} />
              </div>
              <div className="text-center">
                <p className="font-semibold text-gray-900 dark:text-white">{profile.name}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Administrator</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label>Full Name <span className="text-red-500">*</span></Label>
                <Input
                  value={profile.name}
                  onChange={e => setProfile(p => ({ ...p, name: e.target.value }))}
                  placeholder="Your full name"
                />
              </div>
              <div className="space-y-1.5">
                <Label>Email Address <span className="text-red-500">*</span></Label>
                <Input
                  value={profile.email}
                  onChange={e => setProfile(p => ({ ...p, email: e.target.value }))}
                  placeholder="you@example.com"
                  type="email"
                />
              </div>
              <div className="space-y-1.5">
                <Label>Phone Number</Label>
                <Input
                  value={profile.phone}
                  onChange={e => setProfile(p => ({ ...p, phone: e.target.value }))}
                  placeholder="+1 555-0000"
                  type="tel"
                />
              </div>
            </div>

            <Button onClick={saveProfile} className="w-full bg-blue-600 hover:bg-blue-700 text-white">
              Save Profile
            </Button>
          </div>
        )}

        {activeTab === 'security' && (
          <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6 space-y-6">
            <div>
              <h2 className="text-base font-semibold text-gray-900 dark:text-white">Change Password</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Update your password to keep your account secure</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label>Current Password</Label>
                <div className="relative">
                  <Input
                    type={showCurrent ? 'text' : 'password'}
                    value={security.current}
                    onChange={e => setSecurity(s => ({ ...s, current: e.target.value }))}
                    placeholder="Enter current password"
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrent(v => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    {showCurrent ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label>New Password</Label>
                <div className="relative">
                  <Input
                    type={showNew ? 'text' : 'password'}
                    value={security.newPass}
                    onChange={e => setSecurity(s => ({ ...s, newPass: e.target.value }))}
                    placeholder="Min. 6 characters"
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNew(v => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {security.newPass && security.newPass.length < 6 && (
                  <p className="text-xs text-amber-500">Password must be at least 6 characters</p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label>Confirm New Password</Label>
                <div className="relative">
                  <Input
                    type={showConfirm ? 'text' : 'password'}
                    value={security.confirm}
                    onChange={e => setSecurity(s => ({ ...s, confirm: e.target.value }))}
                    placeholder="Re-enter new password"
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(v => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {security.confirm && security.newPass !== security.confirm && (
                  <p className="text-xs text-red-500">Passwords do not match</p>
                )}
              </div>
            </div>

            <Button onClick={changePassword} className="w-full bg-blue-600 hover:bg-blue-700 text-white">
              Change Password
            </Button>
          </div>
        )}

        {activeTab === 'privacy' && (
          <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6 space-y-2">
            <div className="mb-4">
              <h2 className="text-base font-semibold text-gray-900 dark:text-white">Privacy Settings</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Control your notification and data preferences</p>
            </div>

            <div className="flex items-start gap-3 mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <Bell className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-blue-700 dark:text-blue-300">Notifications</p>
            </div>

            <PrivacyToggle
              label="Email Notifications"
              desc="Receive order updates and alerts via email"
              checked={privacy.emailNotifications}
              onChange={v => setPrivacy(p => ({ ...p, emailNotifications: v }))}
            />
            <PrivacyToggle
              label="SMS Alerts"
              desc="Get text message alerts for critical events"
              checked={privacy.smsAlerts}
              onChange={v => setPrivacy(p => ({ ...p, smsAlerts: v }))}
            />
            <PrivacyToggle
              label="Marketing Emails"
              desc="Receive news, product updates and promotions"
              checked={privacy.marketingEmails}
              onChange={v => setPrivacy(p => ({ ...p, marketingEmails: v }))}
            />

            <div className="flex items-start gap-3 mt-4 mb-2 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <Database className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-purple-700 dark:text-purple-300">Data & Tracking</p>
            </div>

            <PrivacyToggle
              label="Activity Tracking"
              desc="Allow session activity tracking for security monitoring"
              checked={privacy.activityTracking}
              onChange={v => setPrivacy(p => ({ ...p, activityTracking: v }))}
            />
            <PrivacyToggle
              label="Data Sharing"
              desc="Share anonymised usage data to improve the platform"
              checked={privacy.dataSharing}
              onChange={v => setPrivacy(p => ({ ...p, dataSharing: v }))}
            />

            <div className="pt-4">
              <Button
                onClick={() => toast.success('Privacy settings saved.')}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
              >
                Save Settings
              </Button>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
