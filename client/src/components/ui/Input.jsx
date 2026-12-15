export default function Input({ label, className = '', ...props }) {
  return (
    <div className="space-y-1.5">
      {label && <label className="block text-sm font-medium text-[#A1A1AA]">{label}</label>}
      <input
        className={`w-full rounded-xl border border-[#29293A] bg-[#0B0B12] px-4 py-2.5 text-sm text-[#F8FAFC] placeholder-[#5E5D69] transition focus:border-[#8B5CF6] focus:outline-none ${className}`}
        {...props}
      />
    </div>
  );
}
