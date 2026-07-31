import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Lock, LogIn, ArrowLeft, KeyRound, AlertCircle, CheckCircle2 } from 'lucide-react';

interface AdminLoginPageProps {
  onReturnToPublic: () => void;
}

export const AdminLoginPage: React.FC<AdminLoginPageProps> = ({ onReturnToPublic }) => {
  const { login, resetPassword, isLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [resetEmail, setResetEmail] = useState('');

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (!email || !password) {
      setErrorMessage('Please provide both your administrator email and password.');
      return;
    }

    setIsSubmitting(true);
    const result = await login(email, password);
    setIsSubmitting(false);

    if (!result.success) {
      setErrorMessage(result.message || 'Authentication failed. Please verify your credentials.');
    }
  };

  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetEmail) return;

    setIsSubmitting(true);
    const result = await resetPassword(resetEmail);
    setIsSubmitting(false);

    if (result.success) {
      setSuccessMessage(result.message);
      setShowResetModal(false);
      setResetEmail('');
    } else {
      setErrorMessage(result.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#130B1C] flex flex-col items-center justify-center p-4 sm:p-6 text-slate-100 font-sans relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#5A2675]/30 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md relative z-10 space-y-6">
        {/* Header Branding */}
        <div className="text-center space-y-3">
          <div className="w-16 h-16 bg-gradient-to-br from-[#5A2675] to-[#3B174F] text-[#D4AF37] font-black text-3xl rounded-2xl mx-auto flex items-center justify-center border-2 border-[#D4AF37]/40 shadow-2xl">
            W
          </div>
          <div>
            <h1 className="text-2xl font-black font-serif text-white tracking-tight">
              THE WEALTHY CHURCH
            </h1>
            <p className="text-xs font-semibold text-[#D4AF37] tracking-widest uppercase mt-0.5">
              Administrative Portal
            </p>
          </div>
        </div>

        {/* Login Card */}
        <div className="bg-slate-900/90 backdrop-blur-xl border border-purple-900/60 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="flex items-center space-x-2 border-b border-slate-800 pb-4">
            <Lock className="text-[#D4AF37]" size={18} />
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">
              Staff & Officer Login
            </h2>
          </div>

          {/* Alert Banners */}
          {errorMessage && (
            <div className="p-3.5 bg-rose-500/10 border border-rose-500/30 rounded-2xl flex items-start space-x-3 text-rose-300 text-xs animate-fadeIn">
              <AlertCircle size={18} className="shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {successMessage && (
            <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl flex items-start space-x-3 text-emerald-300 text-xs animate-fadeIn">
              <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
              <span>{successMessage}</span>
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Administrator Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="pastor@wealthychurch.org"
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold text-slate-300">
                  Account Password
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setErrorMessage(null);
                    setShowResetModal(true);
                  }}
                  className="text-[11px] font-semibold text-purple-300 hover:text-[#D4AF37] transition"
                >
                  Forgot Password?
                </button>
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting || isLoading}
              className="w-full py-3.5 bg-[#5A2675] hover:bg-[#481c5f] active:bg-[#38154a] text-white font-bold text-xs rounded-xl transition duration-200 shadow-lg shadow-purple-900/40 flex items-center justify-center space-x-2 border border-[#D4AF37]/30 disabled:opacity-50"
            >
              <LogIn size={16} className="text-[#D4AF37]" />
              <span>{isSubmitting || isLoading ? 'Authenticating...' : 'Sign In to Dashboard'}</span>
            </button>
          </form>

          <div className="pt-4 border-t border-slate-800/80 text-center">
            <button
              type="button"
              onClick={onReturnToPublic}
              className="inline-flex items-center space-x-2 text-xs font-semibold text-slate-400 hover:text-white transition"
            >
              <ArrowLeft size={14} />
              <span>Return to Public Church Portal</span>
            </button>
          </div>
        </div>

        <p className="text-center text-[11px] text-slate-500">
          Protected by Firebase Authentication & Role-Based Access Controls
        </p>
      </div>

      {/* Forgot Password Modal */}
      {showResetModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-purple-900/60 rounded-3xl p-6 max-w-sm w-full space-y-4 shadow-2xl">
            <div className="flex items-center space-x-2 text-[#D4AF37]">
              <KeyRound size={20} />
              <h3 className="font-bold text-sm text-white">Reset Password</h3>
            </div>
            <p className="text-xs text-slate-300">
              Enter your registered administrator email address below. We will send a secure password reset link to your inbox.
            </p>

            <form onSubmit={handlePasswordReset} className="space-y-3">
              <input
                type="email"
                required
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                placeholder="admin@wealthychurch.org"
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white"
              />
              <div className="flex items-center justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowResetModal(false)}
                  className="px-3 py-2 text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-4 py-2 bg-[#D4AF37] text-slate-950 font-bold text-xs rounded-xl hover:bg-amber-400 transition"
                >
                  Send Link
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
