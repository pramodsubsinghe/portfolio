import { ReactNode } from 'react';

interface GlassmorphicCardProps {
  children: ReactNode;
  className?: string;
}

export function GlassmorphicCard({ children, className = '' }: GlassmorphicCardProps) {
  return (
    <div 
      className={`relative backdrop-blur-2xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-amber-900/20 rounded-3xl p-8 md:p-10 shadow-2xl hover:border-amber-900/30 transition-all duration-300 ${className}`}
      style={{
        backdropFilter: 'blur(24px)',
      }}
    >
      {children}
    </div>
  );
}
