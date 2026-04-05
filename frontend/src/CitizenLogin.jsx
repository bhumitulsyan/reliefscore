import { useState } from 'react'

export default function CitizenLogin({ onLogin, onBack }) {
  const [aadhaar, setAadhaar]   = useState('')
  const [password, setPassword] = useState('')
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)

  const handleLogin = () => {
    setError('')
    if (!aadhaar.trim() || !password.trim()) {
      setError('Please enter both your Aadhaar number and password.')
      return
    }
    setLoading(true)
    fetch('http://localhost:5000/citizen/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ aadhaar: aadhaar.trim(), password: password.trim() })
    })
      .then(r => r.json())
      .then(data => {
        if (data.error) { setError(data.error); setLoading(false) }
        else { onLogin(data.citizen) }
      })
      .catch(() => { setError('Could not connect to server.'); setLoading(false) })
  }

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(135deg, #0f2044 0%, #185FA5 50%, #1a7a5e 100%)',
      fontFamily: "'Segoe UI', sans-serif", padding: 24
    }}>
      <div style={{
        background: 'rgba(255,255,255,0.97)', borderRadius: 24, padding: '48px 40px',
        width: '100%', maxWidth: 420, boxShadow: '0 30px 80px rgba(0,0,0,0.35)'
      }}>
        {/* Back button */}
        <button onClick={onBack} style={{
          background: 'none', border: 'none', cursor: 'pointer',
          color: '#64748B', fontSize: 13, fontWeight: 600,
          marginBottom: 24, padding: 0, display: 'flex', alignItems: 'center', gap: 6
        }}>
          ← Back to Home
        </button>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <div style={{
            width: 64, height: 64, borderRadius: 18, margin: '0 auto 16px',
            background: 'linear-gradient(135deg, #185FA5, #1a7a5e)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 8px 24px rgba(24,95,165,0.35)'
          }}>
            <span style={{ fontSize: 28 }}>👤</span>
          </div>
          <h1 style={{ margin: '0 0 6px', fontSize: 22, fontWeight: 800, color: '#0f2044' }}>
            Citizen Login
          </h1>
          <p style={{ margin: 0, fontSize: 14, color: '#64748B' }}>
            Use your Aadhaar number as both username and password
          </p>
        </div>

        {/* Form */}
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#374151', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5 }}>
            Aadhaar Number
          </label>
          <input
            value={aadhaar}
            onChange={e => setAadhaar(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleLogin()}
            placeholder="e.g. 2535 4582 4811"
            style={{
              width: '100%', padding: '12px 14px', border: '2px solid #E2E8F0',
              borderRadius: 10, fontSize: 14, outline: 'none',
              boxSizing: 'border-box', color: '#1E293B'
            }}
          />
        </div>

        <div style={{ marginBottom: 24 }}>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#374151', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5 }}>
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleLogin()}
            placeholder="Enter your Aadhaar number as password"
            style={{
              width: '100%', padding: '12px 14px', border: '2px solid #E2E8F0',
              borderRadius: 10, fontSize: 14, outline: 'none',
              boxSizing: 'border-box', color: '#1E293B'
            }}
          />
          <p style={{ margin: '6px 0 0', fontSize: 12, color: '#94A3B8' }}>
            💡 Your password is the same as your Aadhaar number
          </p>
        </div>

        {error && (
          <div style={{
            background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 10,
            padding: '10px 14px', color: '#DC2626', fontSize: 13, marginBottom: 16
          }}>
            ⚠️ {error}
          </div>
        )}

        <button onClick={handleLogin} disabled={loading} style={{
          width: '100%', padding: '13px',
          background: loading ? '#94A3B8' : 'linear-gradient(135deg, #185FA5, #1a7a5e)',
          color: '#fff', border: 'none', borderRadius: 10,
          fontWeight: 700, fontSize: 15, cursor: loading ? 'not-allowed' : 'pointer',
          boxShadow: '0 4px 15px rgba(24,95,165,0.3)'
        }}>
          {loading ? 'Verifying…' : 'Login →'}
        </button>

        <p style={{ margin: '20px 0 0', textAlign: 'center', fontSize: 12, color: '#94A3B8' }}>
          ReliefScore India · Flood Relief Management System
        </p>
      </div>
    </div>
  )
}