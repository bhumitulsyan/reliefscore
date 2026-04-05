export default function LandingPage({ onChoice }) {
  return (
    <div style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(135deg, #0f2044 0%, #185FA5 50%, #1a7a5e 100%)',
      fontFamily: "'Segoe UI', sans-serif", padding: 24
    }}>
      {/* Logo */}
      <div style={{ textAlign: 'center', marginBottom: 56 }}>
        <div style={{
          width: 72, height: 72, borderRadius: 20, margin: '0 auto 20px',
          background: 'rgba(255,255,255,0.15)',
          border: '2px solid rgba(255,255,255,0.3)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 8px 32px rgba(0,0,0,0.2)'
        }}>
          <span style={{ fontSize: 36 }}>🏠</span>
        </div>
        <h1 style={{ margin: '0 0 8px', fontSize: 32, fontWeight: 900, color: '#fff', letterSpacing: -0.5 }}>
          ReliefScore India
        </h1>
        <p style={{ margin: 0, fontSize: 16, color: 'rgba(255,255,255,0.65)' }}>
          AI-powered flood relief management system
        </p>
      </div>

      {/* Choice cards */}
      <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', justifyContent: 'center', width: '100%', maxWidth: 720 }}>

        {/* Citizen card */}
        <div
          onClick={() => onChoice('citizen-login')}
          style={{
            flex: 1, minWidth: 280, maxWidth: 320,
            background: 'rgba(255,255,255,0.1)',
            backdropFilter: 'blur(20px)',
            border: '2px solid rgba(255,255,255,0.25)',
            borderRadius: 24, padding: '40px 32px',
            cursor: 'pointer', textAlign: 'center',
            transition: 'all .25s',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.18)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
        >
          <div style={{ fontSize: 52, marginBottom: 16 }}>👤</div>
          <h2 style={{ margin: '0 0 10px', fontSize: 22, fontWeight: 800, color: '#fff' }}>
            I'm a Citizen
          </h2>
          <p style={{ margin: '0 0 28px', fontSize: 14, color: 'rgba(255,255,255,0.65)', lineHeight: 1.6 }}>
            Check your flood relief status, vulnerability score, and report any issues
          </p>
          <div style={{
            padding: '12px 24px', background: 'rgba(255,255,255,0.95)',
            borderRadius: 12, color: '#185FA5', fontWeight: 700, fontSize: 15,
            display: 'inline-block'
          }}>
            Enter Citizen Portal →
          </div>
        </div>

        {/* Government card */}
        <div
          onClick={() => onChoice('gov-login')}
          style={{
            flex: 1, minWidth: 280, maxWidth: 320,
            background: 'rgba(255,255,255,0.1)',
            backdropFilter: 'blur(20px)',
            border: '2px solid rgba(255,255,255,0.25)',
            borderRadius: 24, padding: '40px 32px',
            cursor: 'pointer', textAlign: 'center',
            transition: 'all .25s',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.18)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
        >
          <div style={{ fontSize: 52, marginBottom: 16 }}>🏛️</div>
          <h2 style={{ margin: '0 0 10px', fontSize: 22, fontWeight: 800, color: '#fff' }}>
            Government Official
          </h2>
          <p style={{ margin: '0 0 28px', fontSize: 14, color: 'rgba(255,255,255,0.65)', lineHeight: 1.6 }}>
            Access the relief distribution dashboard and manage citizen grievances
          </p>
          <div style={{
            padding: '12px 24px', background: 'rgba(255,255,255,0.95)',
            borderRadius: 12, color: '#185FA5', fontWeight: 700, fontSize: 15,
            display: 'inline-block'
          }}>
            Enter Gov Portal →
          </div>
        </div>
      </div>

      <p style={{ marginTop: 48, fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>
        National Disaster Management Authority · Government of India
      </p>
    </div>
  )
}