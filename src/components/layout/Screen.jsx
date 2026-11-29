export default function Screen({ children, className = '' }) {
  return (
    <main className={`flex-1 overflow-y-auto px-5 py-4 ${className}`}>
      {children}
    </main>
  )
}
