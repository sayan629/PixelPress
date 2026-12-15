export default function Card({ children, className = '', ...props }) {
  return (
    <div
      className={`rounded-2xl border border-[#29293A] bg-[#171725] p-6 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
