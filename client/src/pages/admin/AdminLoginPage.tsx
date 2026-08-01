import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Film, Lock, Mail, ArrowRight, ShieldCheck } from 'lucide-react';
import { fetchApi } from '../../lib/api';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export const AdminLoginPage: React.FC = () => {
  const [email, setEmail] = useState('admin@framehousevisuals.com');
  const [password, setPassword] = useState('FramehouseAdmin2026!');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const res = await fetchApi('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });

    setIsSubmitting(false);

    if (res.success && res.token && res.admin) {
      login(res.token, res.admin);
      showToast('Admin Authenticated', 'success', `Welcome back, ${res.admin.name}`);
      navigate('/admin');
    } else {
      showToast('Login Failed', 'error', res.message || 'Invalid credentials');
    }
  };

  return (
    <div className="min-h-screen bg-obsidian-950 text-white flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-2xl relative z-10 space-y-8">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gold-500 text-obsidian-950 flex items-center justify-center mx-auto mb-4 shadow-glow-gold">
            <Film className="w-6 h-6 stroke-[2.5]" />
          </div>
          <h1 className="font-serif text-2xl font-bold uppercase tracking-wider">
            FRAMEHOUSE <span className="text-gold-400">Portal</span>
          </h1>
          <p className="text-xs text-zinc-400">
            Executive Admin SaaS Portal Access
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5 text-xs">
          <div>
            <label className="block uppercase tracking-wider text-zinc-400 mb-1.5 font-semibold">
              Admin Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3.5 top-3.5 text-zinc-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-obsidian-950 border border-zinc-800 text-sm focus:outline-none focus:border-gold-500"
              />
            </div>
          </div>

          <div>
            <label className="block uppercase tracking-wider text-zinc-400 mb-1.5 font-semibold">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3.5 top-3.5 text-zinc-500" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-obsidian-950 border border-zinc-800 text-sm focus:outline-none focus:border-gold-500"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 rounded-xl font-bold uppercase tracking-wider text-obsidian-950 bg-gradient-to-r from-gold-400 to-amber-400 hover:brightness-110 shadow-glow-gold flex items-center justify-center gap-2"
          >
            <span>{isSubmitting ? 'Authenticating...' : 'Sign In To Dashboard'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 text-[11px] text-zinc-400 space-y-1">
          <div className="font-semibold text-gold-400 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            Seed Admin Credentials:
          </div>
          <p>Email: <code className="text-white">admin@framehousevisuals.com</code></p>
          <p>Password: <code className="text-white">FramehouseAdmin2026!</code></p>
        </div>
      </div>
    </div>
  );
};
