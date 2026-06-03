import { useEffect, useState } from 'react'
import './App.css'

/** Change this to your real launch date (Hostinger go-live). */
const LAUNCH_DATE = new Date('2026-07-10T00:00:00')

const FEATURES = [
  { icon: '💚', label: '100% Healthy' },
  { icon: '🚚', label: 'Fast Delivery' },
  { icon: '🥗', label: 'Nutritious Picks' },
  { icon: '⭐', label: 'Quality Assured' },
]

function getTimeLeft(target) {
  const diff = Math.max(0, target.getTime() - Date.now())
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    done: diff === 0,
  }
}

function App() {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(LAUNCH_DATE))
  const [email, setEmail] = useState('')
  const [notifyStatus, setNotifyStatus] = useState('idle')

  useEffect(() => {
    const tick = setInterval(() => {
      setTimeLeft(getTimeLeft(LAUNCH_DATE))
    }, 1000)
    return () => clearInterval(tick)
  }, [])

  const handleNotify = (e) => {
    e.preventDefault()
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setNotifyStatus('error')
      return
    }
    setNotifyStatus('success')
    setEmail('')
  }

  const units = [
    { value: timeLeft.days, label: 'Days' },
    { value: timeLeft.hours, label: 'Hours' },
    { value: timeLeft.minutes, label: 'Minutes' },
    { value: timeLeft.seconds, label: 'Seconds' },
  ]

  return (
    <div className="coming-soon">
      <div className="bg-gradient" aria-hidden="true" />
      <div className="bg-leaves" aria-hidden="true" />
      <div className="bg-orbs" aria-hidden="true">
        <span className="orb orb-1" />
        <span className="orb orb-2" />
        <span className="orb orb-3" />
      </div>

      <div className="floating-emojis" aria-hidden="true">
        <span className="float-emoji e1">🌿</span>
        <span className="float-emoji e2">🍃</span>
        <span className="float-emoji e3">🌱</span>
        <span className="float-emoji e4">🥬</span>
        <span className="float-emoji e5">🥑</span>
        <span className="float-emoji e6">🫐</span>
      </div>

      <header className="site-header">
        <img src="/logo.jpg" alt="Trinity Global Traders" className="logo" />
        <span className="brand-name">Trinity Global Traders</span>
      </header>

      <main className="hero">
        <div className="badge">
          <span className="badge-dot" />
          Get Ready for Your Wellness Journey
        </div>

        <h1 className="headline">
          A Healthier Way <br />
          <span className="headline-accent"> to Shop</span>
          <br />
          Is Coming Your Way Soon
        </h1>

        <p className="subhead">
          Our healthy products online store is almost ready — curated healthy groceries, wellness
          essentials, and nutritious choices delivered straight to your Doorstep.
        </p>

        {/* {timeLeft.done ? (
          <p className="launch-live">We&apos;re live — welcome to better health! 💚</p>
        ) : (
          <div className="countdown" role="timer" aria-live="polite">
            {units.map(({ value, label }) => (
              <div key={label} className="countdown-unit">
                <span className="countdown-value">
                  {String(value).padStart(2, '0')}
                </span>
                <span className="countdown-label">{label}</span>
              </div>
            ))}
          </div>
        )} */}

        {notifyStatus === 'success' && (
          <p className="form-message success">
            You&apos;re on the list — we&apos;ll reach out at launch! 💚
          </p>
        )}
        {notifyStatus === 'error' && (
          <p className="form-message error">Please enter a valid email address.</p>
        )}

        <ul className="features">
          {FEATURES.map(({ icon, label }) => (
            <li key={label}>
              <span aria-hidden="true">{icon}</span>
              {label}
            </li>
          ))}
        </ul>
      </main>

      <footer className="site-footer">
        <p>
          Questions?{' '}
          <a href="mailto:contact@tgtonline.net">thetgtonline@gmail.com</a>
        </p>
        <p className="copyright">
          © {new Date().getFullYear()} Trinity Global Traders. All rights reserved.
        </p>
      </footer>
    </div>
  )
}

export default App
