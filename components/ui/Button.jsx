export default function Button({
  children,
  variant = 'primary',
  className = '',
  onClick,
  type = 'button',
  disabled = false,
  ...props
}) {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer';

  const variants = {
    primary:
      'bg-[#2EE6FF] hover:bg-[#68ECFF] text-[#06080C] px-6 py-3.5 shadow-[0_0_20px_rgba(46,230,255,0.25)] hover:shadow-[0_0_25px_rgba(46,230,255,0.4)] hover:-translate-y-0.5',
    outline:
      'bg-transparent border border-[#2EE6FF] text-[#2EE6FF] hover:bg-[#2EE6FF] hover:text-[#06080C] px-5 py-2.5 rounded-full hover:shadow-[0_0_20px_rgba(46,230,255,0.35)]',
    ghost:
      'bg-transparent border border-[#1F2A3D] text-[#CBD5E1] hover:text-white hover:border-[#2EE6FF]/50 px-4 py-2',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant] || variants.primary} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
