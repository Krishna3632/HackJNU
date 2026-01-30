'use client';
import { signOut } from 'next-auth/react';
import { LogOut } from 'lucide-react';

interface SidebarSignOutButtonProps {
  className?: string;
  variant?: 'desktop' | 'mobile';
}

export function SidebarSignOutButton({ className = '', variant = 'desktop' }: SidebarSignOutButtonProps) {
  const handleSignOut = () => {
    signOut({ callbackUrl: '/' });
  };

  if (variant === 'mobile') {
    return (
      <button
        onClick={handleSignOut}
        className={`flex flex-col items-center justify-center h-full gap-1 transition-colors ${className}`}
        style={{
          color: 'var(--text-secondary)',
        }}
      >
        <LogOut className="w-5 h-5" strokeWidth={2} />
        <span className="text-[10px] font-medium">Sign Out</span>
      </button>
    );
  }

  return (
    <button
      onClick={handleSignOut}
      className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 group w-full text-left hover:bg-red-50 hover:text-red-600 ${className}`}
      style={{
        color: 'var(--text-secondary)',
      }}
      title="Sign Out"
    >
      <LogOut className="w-5 h-5 shrink-0" />
      <span className="text-sm font-medium whitespace-nowrap overflow-hidden transition-all duration-300 opacity-100 w-auto">
        Sign Out
      </span>
    </button>
  );
}