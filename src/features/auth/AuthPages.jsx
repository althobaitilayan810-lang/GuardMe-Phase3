
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import PhoneFrame from '../../components/layout/PhoneFrame.jsx'

const fieldStyle =
  'w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none focus:border-navy focus:ring-2 focus:ring-navy/10'

function AuthLayout({ children, title = 'GuardMe', back = false }) {
  const navigate = useNavigate()

  return (
    <PhoneFrame>
      <div className="flex min-h-dvh flex-col bg-canvas md:min-h-0 md:h-full">
        <header className="flex min-h-16 items-center justify-between px-5">
          {back ? (
            <button onClick={() => navigate(-1)} className="text-sm font-medium text-navy">
              ‹ Back
            </button>
          ) : (
            <span className="text-lg font-bold text-navy">GuardMe</span>
          )}
          {back && <span className="text-sm font-semibold text-navy">{title}</span>}
        </header>
        <main className="flex-1 overflow-y-auto px-5 py-5">
          {children}
        </main>
      </div>
    </PhoneFrame>
  )
}

function Field({ label, ...props }) {
  return (
    <label className="block space-y-2 text-sm font-medium text-ink">
      {label}
      <input className={fieldStyle} {...props} />
    </label>
  )
}

function PrimaryButton({ children, ...props }) {
  return (
    <button
      className="w-full rounded-xl bg-navy px-5 py-3.5 text-sm font-semibold text-white hover:bg-navy-pressed disabled:opacity-50"
      {...props}
    >
      {children}
    </button>
  )
}

function Welcome() {
  const navigate = useNavigate()

  return (
    <AuthLayout>
      <div className="flex flex-col items-center pt-8 text-center">
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-100 text-4xl">
          🛡️
        </div>
        <h1 className="text-2xl font-bold text-navy">
          A little reassurance.
        </h1>
        <p className="mt-3 text-lg font-semibold">Right by your side.</p>
        <p className="mt-3 max-w-xs text-sm leading-6 text-muted">
          Welcome to GuardMe. Reach trusted people and keep your emergency
          details close when you need help.
        </p>
        <div className="mt-8 w-full space-y-3 rounded-2xl bg-white p-5 text-left shadow-sm">
          <p className="font-semibold text-navy">Your information. Your control.</p>
          <p className="text-sm leading-6 text-muted">
            Your safety information stays under your control. Choose what
            you want to add and share.
          </p>
        </div>
        <div className="mt-8 w-full space-y-3">
          <PrimaryButton onClick={() => navigate('/signup')}>
            Create Account
          </PrimaryButton>
          <button
            onClick={() => navigate('/login')}
            className="w-full rounded-xl border border-line bg-white py-3.5 text-sm font-semibold text-navy"
          >
            Log In
          </button>
        </div>
      </div>
    </AuthLayout>
  )
}

function Signup() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirm: '',
  })
  const [error, setError] = useState('')

  function update(key, value) {
    setForm((old) => ({ ...old, [key]: value }))
  }

  function submit(event) {
    event.preventDefault()
    if (form.password.length < 8) {
      setError('Use at least 8 characters.')
      return
    }
    if (form.password !== form.confirm) {
      setError('Passwords don’t match. Try again.')
      return
    }
    localStorage.setItem('guardme-user', JSON.stringify(form))
    navigate('/profile-setup')
  }

  return (
    <AuthLayout title="Create account" back>
      <div className="mb-6">
        <p className="text-xs font-semibold tracking-widest text-muted">STEP 1 OF 3</p>
        <h1 className="mt-3 text-2xl font-bold text-navy">Create your account</h1>
        <p className="mt-2 text-sm text-muted">A safer space starts with you.</p>
      </div>

      <form onSubmit={submit} className="space-y-4">
        <Field label="Full Name" value={form.name}
          onChange={(e) => update('name', e.target.value)} required
          placeholder="Your full name" />
        <Field label="Email" type="email" value={form.email}
          onChange={(e) => update('email', e.target.value)} required
          placeholder="you@example.com" />
        <Field label="Password" type="password" value={form.password}
          onChange={(e) => update('password', e.target.value)} required
          placeholder="At least 8 characters" />
        <p className="text-xs text-muted">Use at least 8 characters.</p>
        <Field label="Confirm Password" type="password" value={form.confirm}
          onChange={(e) => update('confirm', e.target.value)} required
          placeholder="Confirm your password" />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <PrimaryButton type="submit">Create Account</PrimaryButton>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        Already have an account?{' '}
        <button onClick={() => navigate('/login')} className="font-semibold text-navy">
          Log In
        </button>
      </p>
    </AuthLayout>
  )
}

function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function submit(event) {
    event.preventDefault()
    const saved = JSON.parse(localStorage.getItem('guardme-user') || 'null')

    if (saved && (saved.email !== email || saved.password !== password)) {
      setError('Email or password is incorrect.')
      return
    }

    if (!saved) {
      setError('Demo mode: create an account first.')
      return
    }

    navigate('/home')
  }

  return (
    <AuthLayout title="Log In" back>
      <div className="mb-8">
        <p className="text-xs font-semibold tracking-widest text-muted">STEP 2 OF 3</p>
        <h1 className="mt-3 text-2xl font-bold text-navy">Good to see you.</h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          Log in to find your people and your safety information in one place.
        </p>
      </div>
      <form onSubmit={submit} className="space-y-5">
        <Field label="Email" type="email" value={email}
          onChange={(e) => setEmail(e.target.value)} required
          placeholder="you@example.com" />
        <Field label="Password" type="password" value={password}
          onChange={(e) => setPassword(e.target.value)} required
          placeholder="Your password" />
        <div className="text-right">
          <button type="button" onClick={() => navigate('/recovery')}
            className="text-sm font-semibold text-navy">
            Forgot Password?
          </button>
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <PrimaryButton type="submit">Log In</PrimaryButton>
      </form>
      <p className="mt-8 text-center text-sm text-muted">
        New to GuardMe?{' '}
        <button onClick={() => navigate('/signup')} className="font-semibold text-navy">
          Create Account
        </button>
      </p>
    </AuthLayout>
  )
}

function ProfileSetup() {
  const navigate = useNavigate()
  const saved = JSON.parse(localStorage.getItem('guardme-user') || 'null')
  const [name, setName] = useState(saved?.name || '')

  function submit(event) {
  event.preventDefault()

  let user = {}

  try {
    user = JSON.parse(
      localStorage.getItem('guardme-user') || '{}'
    )
  } catch {
    user = {}
  }

  const updatedName = name.trim()

  localStorage.setItem(
    'guardme-user',
    JSON.stringify({
      ...user,
      name: updatedName,
    })
  )

  localStorage.setItem(
    'guardme-profile',
    JSON.stringify({
      name: updatedName,
    })
  )

  navigate('/safety-circle')
}

  return (
    <AuthLayout title="Your profile" back>
      <div className="mb-7">
        <p className="text-xs font-semibold tracking-widest text-muted">STEP 2 OF 3</p>
        <h1 className="mt-3 text-2xl font-bold text-navy">Let’s make it yours.</h1>
        <p className="mt-2 text-sm text-muted">
          Just the basics. You can add or change emergency details later.
        </p>
      </div>
      <div className="mb-7 flex items-center gap-4 rounded-2xl bg-white p-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 font-bold text-navy">
          {name ? name.slice(0, 2).toUpperCase() : 'GM'}
        </div>
        <div>
          <p className="font-semibold">{name || 'Your name'}</p>
          <p className="text-xs text-muted">Your demo profile</p>
        </div>
      </div>
      <form onSubmit={submit} className="space-y-5">
        <Field label="Full Name" value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="What should we call you?" />
        <PrimaryButton type="submit">Save and Continue</PrimaryButton>
      </form>
    </AuthLayout>
  )
}

function SafetyCircle() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')

function submit(event) {
  event.preventDefault()

  if (!name.trim() || !phone.trim()) {
    setError('Enter a contact name and phone number.')
    return
  }

  let contacts = []

  try {
    contacts = JSON.parse(
      localStorage.getItem('guardme-contacts') || '[]'
    )
  } catch {
    contacts = []
  }

  const newContact = {
    id: Date.now(),
    name: name.trim(),
    phone: phone.trim(),
  }

  contacts.push(newContact)

  localStorage.setItem(
    'guardme-contacts',
    JSON.stringify(contacts)
  )

  navigate('/home')
}

  return (
    <AuthLayout title="Your safety circle" back>
      <div className="mb-7">
        <p className="text-xs font-semibold tracking-widest text-muted">STEP 3 OF 3</p>
        <h1 className="mt-3 text-2xl font-bold text-navy">Who’s in your corner?</h1>
        <p className="mt-2 text-sm text-muted">
          Choose someone you trust to ask for help. Let them know you’re adding them.
        </p>
      </div>
      <form onSubmit={submit} className="space-y-5">
        <Field label="Contact Name" value={name}
          onChange={(e) => setName(e.target.value)} placeholder="Full name" />
        <Field label="Phone Number" type="tel" value={phone}
          onChange={(e) => setPhone(e.target.value)} placeholder="+966 5XXXXXXXX" />
        <p className="text-xs text-muted">Include the country code.</p>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <PrimaryButton type="submit">Add Contact</PrimaryButton>
        <button type="button" onClick={() => navigate('/home')}
          className="w-full rounded-xl border border-line bg-white py-3 text-sm font-semibold text-navy">
          Skip for Now
        </button>
      </form>
    </AuthLayout>
  )
}

function Recovery() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  function submit(event) {
    event.preventDefault()
    setMessage('Demo only: no reset email was sent.')
  }

  return (
    <AuthLayout title="Account recovery" back>
      <h1 className="mt-5 text-2xl font-bold text-navy">Let’s get you back in.</h1>
      <p className="mt-3 text-sm leading-6 text-muted">
        Enter your account email to request a password reset.
      </p>
      <form onSubmit={submit} className="mt-8 space-y-5">
        <Field label="Email" type="email" value={email}
          onChange={(e) => setEmail(e.target.value)} required
          placeholder="you@example.com" />
        <PrimaryButton type="submit">Request Reset Link</PrimaryButton>
      </form>
      {message && <p className="mt-4 text-center text-sm text-muted">{message}</p>}
      <p className="mt-8 text-center text-sm text-muted">
        Never share your password with someone offering to help.
      </p>
      <button onClick={() => navigate('/login')}
        className="mt-5 w-full text-sm font-semibold text-navy">
        Back to Log In
      </button>
    </AuthLayout>
  )
}

export default function AuthPages() {
  const { pathname } = useLocation()

  if (pathname === '/signup') return <Signup />
  if (pathname === '/login') return <Login />
  if (pathname === '/profile-setup') return <ProfileSetup />
  if (pathname === '/safety-circle') return <SafetyCircle />
  if (pathname === '/recovery') return <Recovery />

  return <Welcome />
}
