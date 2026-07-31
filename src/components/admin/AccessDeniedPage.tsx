import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { ShieldAlert, LogOut, ArrowLeft } from 'lucide-react';

interface AccessDeniedPageProps {
  onReturnToPublic: () => void;
}

export const AccessDeniedPage: React.FC<AccessDeniedPageProps> = ({ onReturnToPublic }) => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-[#130B1C] flex flex-col items-center justify-center p-4 text-slate-100 font-sans">
      <div className="bg-slate-900 border border-rose-500/30 rounded-3xl p-8 max-w-md w-full shadow-2xl space-y-6 text-center">
        <div className="w-16 h-16 bg-rose-500/10 text-rose-500 rounded-2xl mx-auto flex items-center justify-center border border-rose-500/30 shadow-xl">
          <ShieldAlert size={32} />
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-bold font-serif text-white">Access Denied</h2>
          <p className="text-xs text-slate-300 leading-relaxed">
            Your authenticated account <span className="font-semibold text-white">({user?.email})</span> is logged in with role <span className="text-amber-400 font-bold uppercase">{user?.role || 'Guest'}</span>, which does not have permission to access the Church Management System.
          </p>
        </div>

        <div className="p-4 bg-slate-950/60 rounded-2xl border border-slate-800 text-left text-xs space-y-1">
          <p className="font-bold text-slate-200">Required Roles:</p>
          <ul className="list-disc list-inside text-slate-400 space-y-0.5 text-[11px]">
            <li>Super Admin (full system oversight)</li>
            <li>Editor / Pastor (content & sermon management)</li>
            <li>Media Team (live streams & media archives)</li>
          </ul>
        </div>

        <div className="space-y-2.5 pt-2">
          <button
            onClick={() => logout()}
            className="w-full py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl transition flex items-center justify-center space-x-2 shadow-lg shadow-rose-900/30"
          >
            <LogOut size={16} />
            <span>Sign Out Current Account</span>
          </button>

          <button
            onClick={onReturnToPublic}
            className="w-full py-2.5 text-xs font-semibold text-slate-400 hover:text-white transition flex items-center justify-center space-x-1.5"
          >
            <ArrowLeft size={14} />
            <span>Return to Public Website</span>
          </button>
        </div>
      </div>
    </div>
  );
};
