export default function Badge({ children, variant = 'primary', className = '' }) {
  const variants = {
    primary: 'bg-[#8B5CF6]/15 text-[#A78BFA] border-[#8B5CF6]/30',
    success: 'bg-[#22C55E]/15 text-[#22C55E] border-[#22C55E]/30',
    error: 'bg-[#EF4444]/15 text-[#EF4444] border-[#EF4444]/30',
    neutral: 'bg-[#1E1E30] text-[#A1A1AA] border-[#29293A]',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-xs font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
