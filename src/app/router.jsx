
import { createBrowserRouter, Navigate } from 'react-router'
import AppShell from './AppShell.jsx'
import AuthPages from '../features/auth/AuthPages.jsx'
import ContactsPage from '../features/contacts/ContactsPage.jsx'
import HomePage from '../features/home/HomePage.jsx'
import ProfilePage from '../features/profile/ProfilePage.jsx'
import SettingsPage from '../features/settings/SettingsPage.jsx'
import PrivacyPage from '../features/settings/PrivacyPage.jsx'
import EditProfilePage from '../features/profile/EditProfilePage.jsx'
import EmergencyHelpPage from '../features/emergency/EmergencyHelpPage.jsx'
import AlertStatusPage from '../features/emergency/AlertStatusPage.jsx'
import VoiceAssistantPage from '../features/emergency/VoiceAssistantPage.jsx'
import IncidentSummaryPage from '../features/emergency/IncidentSummaryPage.jsx'
import AlertCancelledPage from '../features/emergency/AlertCancelledPage.jsx'
import AccountSettingsPage from '../features/settings/AccountSettingsPage.jsx'


export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/welcome" replace />,
  },
  {
    path: '/welcome',
    element: <AuthPages />,
  },
  {
    path: '/signup',
    element: <AuthPages />,
  },
  {
    path: '/login',
    element: <AuthPages />,
  },
  {
    path: '/profile-setup',
    element: <AuthPages />,
  },
  {
    path: '/safety-circle',
    element: <AuthPages />,
  },
  {
    path: '/recovery',
    element: <AuthPages />,
  },
  {
    path: '/home',
    element: <AppShell />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'contacts', element: <ContactsPage /> },
      { path: 'profile', element: <ProfilePage /> },
      { path: 'profile/edit', element: <EditProfilePage /> },
      { path: 'settings', element: <SettingsPage /> },
      { path: 'privacy', element: <PrivacyPage /> },
      { path: 'emergency-help', element: <EmergencyHelpPage /> },
      { path: 'alert-status', element: <AlertStatusPage /> },
      { path: 'voice-assistant', element: <VoiceAssistantPage /> },
      { path: 'incident-summary', element: <IncidentSummaryPage /> },
      { path: 'alert-cancelled', element: <AlertCancelledPage /> },
      { path: 'account-settings', element: <AccountSettingsPage /> },
    ],
  },
])

