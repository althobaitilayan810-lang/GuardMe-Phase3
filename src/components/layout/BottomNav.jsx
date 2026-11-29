import { NavLink } from 'react-router'

const links = [
  { to: '/home', label: 'Home', icon: '⌂', end: true },
{ to: '/home/contacts', label: 'Contacts', icon: '♡' },
{ to: '/home/profile', label: 'Profile', icon: '▣' },
{ to: '/home/settings', label: 'Settings', icon: '⚙' },
]

export default function BottomNav() {
  return (
    <nav className="grid grid-cols-4 border-t border-line bg-surface px-2 pb-[calc(env(safe-area-inset-bottom)+8px)] pt-2">
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          end={link.end}
          className={({ isActive }) =>
            `flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl text-xs ${
              isActive ? 'font-semibold text-navy' : 'text-muted'
            }`
          }
        >
          <span className="text-xl" aria-hidden="true">{link.icon}</span>
          <span>{link.label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
