import React from 'react';
import { useCMS } from '../../context/CMSContext';
import { CheckCircle, AlertTriangle, XCircle, Info, X } from 'lucide-react';

export const ToastNotificationContainer: React.FC = () => {
  const { toasts, removeToast } = useCMS();

  if (!toasts.length) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col space-y-2 max-w-sm w-full px-4 pointer-events-none">
      {toasts.map((toast) => {
        const icons = {
          success: <CheckCircle className="text-emerald-500 shrink-0" size={20} />,
          warning: <AlertTriangle className="text-amber-500 shrink-0" size={20} />,
          error: <XCircle className="text-rose-500 shrink-0" size={20} />,
          info: <Info className="text-sky-500 shrink-0" size={20} />,
        };

        const borderColors = {
          success: 'border-l-4 border-emerald-500',
          warning: 'border-l-4 border-amber-500',
          error: 'border-l-4 border-rose-500',
          info: 'border-l-4 border-sky-500',
        };

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start justify-between bg-white text-slate-800 p-4 rounded-xl shadow-xl border border-slate-100 ${borderColors[toast.type]} transform transition-all duration-300 animate-slide-up`}
          >
            <div className="flex items-start space-x-3">
              {icons[toast.type]}
              <div>
                <h4 className="text-sm font-bold leading-snug">{toast.title}</h4>
                {toast.message && <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{toast.message}</p>}
              </div>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-slate-400 hover:text-slate-600 p-1 rounded-md transition ml-2"
            >
              <X size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
};
