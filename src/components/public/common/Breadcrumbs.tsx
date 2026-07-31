import React from 'react';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  onNavigate: (path: string) => void;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, onNavigate }) => {
  return (
    <nav aria-label="Breadcrumb" className="bg-purple-900/5 border-b border-purple-900/10 py-3 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex items-center space-x-2 text-xs font-semibold text-slate-600 overflow-x-auto whitespace-nowrap">
        <button
          onClick={() => onNavigate('#home')}
          className="flex items-center space-x-1 text-slate-500 hover:text-[#5A2675] transition"
        >
          <Home size={14} className="text-[#D4AF37]" />
          <span>Home</span>
        </button>

        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <React.Fragment key={index}>
              <ChevronRight size={12} className="text-slate-400 shrink-0" />
              {isLast || !item.path ? (
                <span className="text-[#5A2675] font-bold font-serif">{item.label}</span>
              ) : (
                <button
                  onClick={() => onNavigate(item.path!)}
                  className="text-slate-600 hover:text-[#5A2675] transition"
                >
                  {item.label}
                </button>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </nav>
  );
};
