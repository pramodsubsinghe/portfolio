interface SkillTagProps {
  name: string;
}

export function SkillTag({ name }: SkillTagProps) {
  return (
    <div 
      className="relative backdrop-blur-2xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-stone-800/30 rounded-full px-5 py-2.5 shadow-lg transition-all duration-300 hover:bg-white/10 hover:border-amber-900/40"
      style={{
        backdropFilter: 'blur(20px)',
      }}
    >
      <span className="text-neutral-200/80 text-sm tracking-wide">{name}</span>
    </div>
  );
}
