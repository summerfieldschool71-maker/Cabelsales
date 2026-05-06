import { useState, useRef, useEffect } from 'react';
import { useLocation } from 'wouter';
import { useAdminAuth } from '@/context/adminAuth';
import { Cable, Eye, EyeOff, ArrowRight, ArrowLeft, Shield, AlertCircle, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export default function AdminLogin() {
  const { isAuthenticated, login } = useAdminAuth();
  const [, setLocation] = useLocation();
  const [step, setStep] = useState<1 | 2>(1);
  const [adminId, setAdminId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [shake, setShake] = useState(false);
  const passwordRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isAuthenticated) {
      setLocation('/admin');
    }
  }, [isAuthenticated]);

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 600);
  };

  const handleStep1 = () => {
    if (!adminId.trim()) {
      setError('Please enter your Admin ID.');
      triggerShake();
      return;
    }
    if (!/^\d+$/.test(adminId.trim())) {
      setError('Admin ID must be a number.');
      triggerShake();
      return;
    }
    setError('');
    setStep(2);
    setTimeout(() => passwordRef.current?.focus(), 150);
  };

  const handleLogin = async () => {
    if (!password) {
      setError('Please enter your password.');
      triggerShake();
      return;
    }
    setLoading(true);
    await new Promise(r => setTimeout(r, 700));
    const success = login(adminId.trim(), password);
    setLoading(false);
    if (success) {
      setLocation('/admin');
    } else {
      setError('Incorrect password. Please try again.');
      triggerShake();
      setPassword('');
    }
  };

  const goBack = () => {
    setStep(1);
    setError('');
    setPassword('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-blue-950 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute -top-48 -right-48 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-48 -left-48 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-900/5 rounded-full blur-3xl pointer-events-none" />

      <div className={cn('relative w-full max-w-sm', shake && 'admin-shake')}>
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <img
              src="/cablesales-logo.png"
              alt="Cable Sales"
              className="h-24 w-auto object-contain drop-shadow-[0_0_20px_rgba(59,130,246,0.3)]"
            />
          </div>
          <p className="text-sm text-gray-500 mt-1">Administration Portal</p>
        </div>

        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl shadow-black/40 overflow-hidden">
          <div className="flex">
            <div className={cn('h-0.5 flex-1 transition-all duration-500', step >= 1 ? 'bg-blue-500' : 'bg-white/10')} />
            <div className={cn('h-0.5 flex-1 transition-all duration-500', step >= 2 ? 'bg-blue-500' : 'bg-white/10')} />
          </div>

          <div className="p-8">
            {step === 1 ? (
              <div className="space-y-6">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-500/10 border border-blue-500/20 rounded-xl mb-4">
                    <Shield className="w-6 h-6 text-blue-400" />
                  </div>
                  <h2 className="text-lg font-semibold text-white">Admin Verification</h2>
                  <p className="text-sm text-gray-400 mt-1.5">Enter your numeric Admin ID to proceed</p>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest">
                    Admin ID
                  </label>
                  <Input
                    type="text"
                    inputMode="numeric"
                    value={adminId}
                    onChange={e => { setAdminId(e.target.value); setError(''); }}
                    onKeyDown={e => e.key === 'Enter' && handleStep1()}
                    placeholder="e.g. 1001"
                    autoFocus
                    className="h-12 bg-white/8 border-white/15 text-white placeholder:text-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 text-center text-xl font-mono tracking-[0.3em] rounded-xl"
                  />
                </div>

                {error && (
                  <div className="flex items-center gap-2 text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded-xl px-3.5 py-2.5">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <Button
                  onClick={handleStep1}
                  className="w-full h-11 bg-blue-600 hover:bg-blue-500 text-white font-semibold gap-2 rounded-xl shadow-lg shadow-blue-500/20 transition-all"
                >
                  Continue <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="text-center">
                  <button
                    onClick={goBack}
                    className="inline-flex items-center gap-1 text-xs text-gray-500 hover:text-gray-300 transition-colors mb-4"
                  >
                    <ArrowLeft className="w-3 h-3" /> Change ID
                  </button>
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <div className="flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-2">
                      <Shield className="w-3.5 h-3.5 text-blue-400" />
                      <span className="text-sm font-mono font-bold text-blue-300 tracking-widest">{adminId}</span>
                    </div>
                  </div>
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-500/10 border border-blue-500/20 rounded-xl mb-4">
                    <Lock className="w-6 h-6 text-blue-400" />
                  </div>
                  <h2 className="text-lg font-semibold text-white">Enter Password</h2>
                  <p className="text-sm text-gray-400 mt-1.5">Enter your admin account password</p>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest">
                    Password
                  </label>
                  <div className="relative">
                    <Input
                      ref={passwordRef}
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={e => { setPassword(e.target.value); setError(''); }}
                      onKeyDown={e => e.key === 'Enter' && !loading && handleLogin()}
                      placeholder="Enter your password"
                      className="h-12 bg-white/8 border-white/15 text-white placeholder:text-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 pr-11 rounded-xl"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(v => !v)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {error && (
                  <div className="flex items-center gap-2 text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded-xl px-3.5 py-2.5">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <Button
                  onClick={handleLogin}
                  disabled={loading}
                  className="w-full h-11 bg-blue-600 hover:bg-blue-500 text-white font-semibold gap-2 rounded-xl shadow-lg shadow-blue-500/20 transition-all disabled:opacity-60"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Verifying...
                    </span>
                  ) : (
                    <>Sign In <ArrowRight className="w-4 h-4" /></>
                  )}
                </Button>
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 text-center space-y-1.5">
          <p className="text-xs text-gray-600">Demo credentials</p>
          <div className="inline-flex items-center gap-3 text-xs font-mono text-gray-500 bg-white/5 border border-white/10 rounded-lg px-4 py-2">
            <span>ID: <span className="text-gray-400">1001</span></span>
            <span className="text-gray-700">·</span>
            <span>Password: <span className="text-gray-400">admin@2024</span></span>
          </div>
        </div>
      </div>
    </div>
  );
}
