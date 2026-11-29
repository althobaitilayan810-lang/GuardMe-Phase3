import { Outlet, useLocation } from 'react-router'
import BottomNav from '../components/layout/BottomNav.jsx'
import PhoneFrame from '../components/layout/PhoneFrame.jsx'
import Screen from '../components/layout/Screen.jsx'
import TopBar from '../components/layout/TopBar.jsx'

const titles = {
  '/home': 'Home',
  '/home/contacts': 'Trusted contacts',
  '/home/profile': 'Your Information',
  '/home/profile/edit': 'Edit Health Information',
  '/home/settings': 'Settings',
  '/home/privacy': 'Privacy & Permissions',
  '/home/emergency-help': 'Emergency Help',
  '/home/alert-status': 'Alert Status',
  '/home/voice-assistant': "We're Here to Listen",
  '/home/incident-summary': "What's You've Shared",
  '/home/alert-cancelled': 'Alert Cancelled',
  '/home/account-settings': 'Account Settings',
}

export default function AppShell() {
  const { pathname } = useLocation()

  return (
    <PhoneFrame>
      <div className="flex min-h-dvh w-full flex-col md:h-full md:min-h-0">
        <TopBar title={titles[pathname] ?? 'GuardMe'} />
        <Screen>
          <Outlet />
        </Screen>
        <BottomNav />
      </div>
    </PhoneFrame>
  )
}