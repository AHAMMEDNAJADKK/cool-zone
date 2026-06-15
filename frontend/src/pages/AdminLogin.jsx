import { useState, useEffect } from 'react';
import { useStore } from '../store/store';
import { translations } from '../store/translations';
import { Lock, Mail, Eye, EyeOff, ShieldCheck } from 'lucide-react';

export default function AdminLogin() {
  const language = useStore((state) => state.language);
  const navigateTo = useStore((state) => state.navigateTo);
  const t = translations[language];

  // Check if already logged in
  useEffect(() => {
    const token = localStorage.getItem('coolzone_admin_token');
    if (token) {
      navigateTo('/admin/dashboard');
    }
  }, [navigateTo]);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();
      if (res.ok && data.success) {
        localStorage.setItem('coolzone_admin_token', data.token);
        localStorage.setItem('coolzone_admin_user', JSON.stringify(data.user));
        navigateTo('/admin/dashboard');
      } else {
        setError(data.message || 'Authentication failed');
      }
    } catch (err) {
      setError('Network error. Failed to log in.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-24 bg-gray-50 flex items-center justify-center px-4 min-h-[70vh]">
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-light-gray shadow-xl w-full max-w-md space-y-6 premium-shadow">
        
        {/* Title */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-primary-green/10 text-primary-green rounded-full flex items-center justify-center mx-auto border border-primary-green/20">
            <Lock className="w-5.5 h-5.5" />
          </div>
          <h1 className="font-poppins font-extrabold text-xl text-dark-blue">
            Admin Portal Access
          </h1>
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider flex items-center justify-center gap-1">
            <ShieldCheck className="w-4 h-4 text-primary-green" />
            <span>Cool Zone Operations Desk</span>
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-dark-blue/70 mb-1">Email Address*</label>
            <div className="relative">
              <input
                type="email"
                required
                placeholder="admin@coolzone.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-light-gray rounded-xl pl-9 pr-4 py-2.5 text-xs focus:outline-none focus:border-primary-green text-dark-blue bg-white"
              />
              <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-xs font-semibold text-dark-blue/70">Password*</label>
              <span className="text-[10px] text-primary-green hover:underline cursor-pointer font-semibold">Forgot Password?</span>
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-light-gray rounded-xl pl-9 pr-10 py-2.5 text-xs focus:outline-none focus:border-primary-green text-dark-blue bg-white"
              />
              <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-gray-400 hover:text-dark-blue cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-xs text-red-500 font-semibold bg-red-50 p-2.5 rounded-lg border border-red-150 text-center">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary-green hover:bg-primary-green/90 text-white font-bold py-3 rounded-xl shadow-md transition-all text-xs uppercase tracking-wide cursor-pointer disabled:opacity-50"
          >
            {loading ? 'Verifying Credentials...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}
