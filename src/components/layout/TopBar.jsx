export default function TopBar({ title, action = null }) {
  return (
    <header className="flex min-h-14 items-center justify-between gap-3 bg-canvas px-5 pt-[env(safe-area-inset-top)]">
      <h1 className="text-lg font-semibold tracking-tight">{title}</h1>
      {action}
    </header>
  )
}
