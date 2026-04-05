import { useState, useEffect, useRef } from 'react'
import LandingPage from './LandingPage'
import CitizenLogin from './CitizenLogin'
import CitizenView from './CitizenView'
import GovLogin from './GovLogin'
import GovView from './GovView'
import './App.css'

const API = 'http://localhost:5000'

// ── Flood alerts per district (static) ────────────────────────────────────────
const FLOOD_ALERTS = {
  'Darbhanga, Bihar':   'Red Alert: Severe flooding reported. Avoid low-lying areas.',
  'Araria, Bihar':      'Orange Alert: River levels rising. Relief camps activated.',
  'Morigaon, Assam':    'Red Alert: Brahmaputra breaching banks. Evacuate immediately.',
  'Srikakulam, AP':     'Yellow Alert: Cyclone warning in effect. Stay indoors.',
  'Alappuzha, Kerala':  'Orange Alert: Backwater flooding reported. Boats deployed.',
}

function NotificationBell({ citizenData }) {
  const [open, setOpen]           = useState(false)
  const [notifications, setNotifications] = useState([])
  const [unread, setUnread]       = useState(0)
  const ref                       = useRef(null)

  // Build notifications from backend + static sources
  const fetchNotifications = async () => {
    if (!citizenData) return
    const notifs = []

    // 1. Welcome back
    notifs.push({
      id:   'welcome',
      icon: '👋',
      title: `Welcome back, ${citizenData.name.split(' ')[0]}!`,
      body:  'Your relief status and complaints are up to date.',
      time:  'Just now',
      color: '#4F46E5',
      bg:    '#EEF2FF',
    })

    // 2. Flood alert for their district
    const alert = FLOOD_ALERTS[citizenData.district]
    if (alert) {
      notifs.push({
        id:   'flood-alert',
        icon: '🚨',
        title: `Flood Alert — ${citizenData.district}`,
        body:  alert,
        time:  'Active now',
        color: '#DC2626',
        bg:    '#FEF2F2',
      })
    }

    // 3. Relief tier notification
    const tierMsg = {
      Critical: 'You are in the Critical priority tier. Your case is being processed first.',
      High:     'You are in the High priority tier. Expect relief disbursement soon.',
      Medium:   'You are in the Medium priority tier. Relief is being processed.',
      Low:      'You are in the Low priority tier. Relief will be disbursed in due course.',
    }
    notifs.push({
      id:   'tier',
      icon: '📊',
      title: `Priority Tier: ${citizenData.priority_tier}`,
      body:  tierMsg[citizenData.priority_tier] || '',
      time:  'Based on your profile',
      color: '#F59E0B',
      bg:    '#FFF8E1',
    })

    // 4. Live complaint status updates from backend
    try {
      const res  = await fetch(`${API}/grievance/track`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ aadhaar: citizenData.aadhaar }),
      })
      const data = await res.json()
      if (data.complaints && data.complaints.length > 0) {
        data.complaints.forEach(g => {
          const statusColors = {
            Pending:        { color: '#F59E0B', bg: '#FFF8E1', icon: '⏳' },
            'Under Review': { color: '#6366F1', bg: '#EEF2FF', icon: '🔍' },
            Resolved:       { color: '#10B981', bg: '#ECFDF5', icon: '✅' },
            Rejected:       { color: '#EF4444', bg: '#FEF2F2', icon: '❌' },
          }
          const sc = statusColors[g.status] || statusColors.Pending
          notifs.push({
            id:    g.complaint_id,
            icon:  sc.icon,
            title: `Complaint ${g.complaint_id}`,
            body:  `Status: ${g.status}${g.resolution_note ? ` — "${g.resolution_note}"` : ''}`,
            time:  g.updated_at || g.submitted_at,
            color: sc.color,
            bg:    sc.bg,
          })
        })
      }
    } catch (_) {}

    // 5. Future possibilities teaser
    notifs.push({
      id:   'future',
      icon: '🔔',
      title: 'Coming Soon',
      body:  'SMS alerts, payment tracking, and camp location updates will be available here.',
      time:  'Future update',
      color: '#94A3B8',
      bg:    '#F8FAFC',
    })

    setNotifications(notifs)
    setUnread(notifs.length)
  }

  useEffect(() => {
    fetchNotifications()
  }, [citizenData])

  // Close on outside click
  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleOpen = () => {
    setOpen(o => !o)
    setUnread(0)
  }

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      {/* Bell button */}
      <button onClick={handleOpen} style={{
        position: 'relative', background: 'rgba(255,255,255,0.1)',
        border: '1.5px solid rgba(255,255,255,0.2)', borderRadius: 10,
        width: 38, height: 38, cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 18, transition: 'all .2s',
      }}>
        🔔
        {unread > 0 && (
          <span style={{
            position: 'absolute', top: -6, right: -6,
            background: '#EF4444', color: '#fff',
            fontSize: 10, fontWeight: 800,
            width: 18, height: 18, borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: '2px solid #1a5fa5',
          }}>
            {unread > 9 ? '9+' : unread}
          </span>
        )}
      </button>

      {/* Dropdown */}
      {open && (
        <div style={{
          position: 'absolute', top: 48, right: 0,
          width: 340, maxHeight: 480, overflowY: 'auto',
          background: '#fff', borderRadius: 16,
          boxShadow: '0 8px 40px rgba(0,0,0,0.18)',
          border: '1px solid #E2E8F0', zIndex: 1000,
        }}>
          {/* Header */}
          <div style={{
            padding: '14px 18px', borderBottom: '1px solid #F1F5F9',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center'
          }}>
            <span style={{ fontWeight: 800, fontSize: 15, color: '#1E293B' }}>🔔 Notifications</span>
            <button onClick={fetchNotifications} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              fontSize: 12, color: '#4F46E5', fontWeight: 600
            }}>↻ Refresh</button>
          </div>

          {/* Notification items */}
          {notifications.length === 0 ? (
            <div style={{ padding: 32, textAlign: 'center', color: '#94A3B8' }}>
              No notifications yet
            </div>
          ) : (
            notifications.map(n => (
              <div key={n.id} style={{
                padding: '12px 18px', borderBottom: '1px solid #F8FAFC',
                display: 'flex', gap: 12, alignItems: 'flex-start',
                transition: 'background .15s',
              }}
                onMouseEnter={e => e.currentTarget.style.background = '#F8FAFC'}
                onMouseLeave={e => e.currentTarget.style.background = '#fff'}
              >
                <div style={{
                  width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                  background: n.bg, display: 'flex', alignItems: 'center',
                  justifyContent: 'center', fontSize: 18,
                }}>
                  {n.icon}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ margin: '0 0 2px', fontWeight: 700, fontSize: 13, color: '#1E293B' }}>{n.title}</p>
                  <p style={{ margin: '0 0 4px', fontSize: 12, color: '#64748B', lineHeight: 1.4 }}>{n.body}</p>
                  <p style={{ margin: 0, fontSize: 11, color: '#94A3B8' }}>{n.time}</p>
                </div>
              </div>
            ))
          )}

          {/* Footer */}
          <div style={{ padding: '10px 18px', textAlign: 'center', borderTop: '1px solid #F1F5F9' }}>
            <span style={{ fontSize: 11, color: '#94A3B8' }}>
              Notifications update on each login & refresh
            </span>
          </div>
        </div>
      )}
    </div>
  )
}

function App() {
  const [view, setView]               = useState('landing')
  const [citizenData, setCitizenData] = useState(null)
  const [govToken, setGovToken]       = useState(null)
  const [govName, setGovName]         = useState('')

  const handleCitizenLogin = (citizen) => {
    setCitizenData(citizen)
    setView('citizen')
  }

  const handleGovLogin = (token, name) => {
    setGovToken(token)
    setGovName(name)
    setView('gov')
  }

  const handleCitizenLogout = () => {
    setCitizenData(null)
    setView('landing')
  }

  const handleGovLogout = () => {
    fetch(`${API}/gov/logout`, {
      method: 'POST',
      headers: { 'X-Gov-Token': govToken || '' }
    }).catch(() => {})
    setGovToken(null)
    setGovName('')
    setView('landing')
  }

  if (view === 'landing')      return <LandingPage onChoice={setView} />
  if (view === 'citizen-login') return <CitizenLogin onLogin={handleCitizenLogin} onBack={() => setView('landing')} />
  if (view === 'gov-login')     return <GovLogin onLogin={handleGovLogin} onBack={() => setView('landing')} />

  if (view === 'citizen') {
    return (
      <div className="app">
        <nav className="navbar">
          <div className="brand">
            <div className="brand-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2"
                strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                <polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
            </div>
            <div>
              <h1>ReliefScore India</h1>
              <p>AI-powered flood aid system</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {citizenData && (
              <span style={{
                fontSize: 13, color: 'rgba(255,255,255,0.7)',
                background: 'rgba(255,255,255,0.1)',
                padding: '6px 14px', borderRadius: 20,
                border: '1px solid rgba(255,255,255,0.15)'
              }}>
                👤 {citizenData.name}
              </span>
            )}
            <NotificationBell citizenData={citizenData} />
            <button onClick={handleCitizenLogout} style={{
              padding: '7px 16px',
              background: 'rgba(239,68,68,0.15)',
              border: '1.5px solid rgba(239,68,68,0.3)',
              borderRadius: 10, color: '#FCA5A5',
              fontSize: 13, fontWeight: 600, cursor: 'pointer'
            }}>
              Sign Out
            </button>
          </div>
        </nav>
        <CitizenView citizenData={citizenData} />
      </div>
    )
  }

  if (view === 'gov') {
    return (
      <div className="app">
        <nav className="navbar">
          <div className="brand">
            <div className="brand-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2"
                strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                <polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
            </div>
            <div>
              <h1>ReliefScore India</h1>
              <p>AI-powered flood aid system</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{
              fontSize: 13, color: 'rgba(255,255,255,0.7)',
              background: 'rgba(255,255,255,0.1)',
              padding: '6px 14px', borderRadius: 20,
              border: '1px solid rgba(255,255,255,0.15)'
            }}>
              🏛️ {govName}
            </span>
            <button onClick={handleGovLogout} style={{
              padding: '7px 16px',
              background: 'rgba(239,68,68,0.15)',
              border: '1.5px solid rgba(239,68,68,0.3)',
              borderRadius: 10, color: '#FCA5A5',
              fontSize: 13, fontWeight: 600, cursor: 'pointer'
            }}>
              Sign Out
            </button>
          </div>
        </nav>
        <GovView token={govToken} onUnauth={handleGovLogout} />
      </div>
    )
  }

  return null
}

export default App