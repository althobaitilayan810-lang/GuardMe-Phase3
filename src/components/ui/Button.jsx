export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const styles = variant === 'sos'
    ? 'bg-sos text-white hover:bg-sos-pressed'
    : variant === 'secondary'
      ? 'border border-line bg-white text-ink'
      : 'bg-navy text-white hover:bg-navy-pressed'

  return (
    <button
      className={`min-h-12 rounded-xl px-5 py-3 font-semibold transition ${styles} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
