import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)
  const [isSignup, setIsSignup] = useState(false) // ⭐ NEW

  const { login, signup } = useAuth() // ⭐ UPDATED
  const nav = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    await new Promise(r => setTimeout(r, 500))

    const res = isSignup
      ? signup(email, password)   // ⭐ SIGNUP
      : login(email, password)    // ⭐ LOGIN

    setLoading(false)

    if (res.success) nav('/profiles')
    else setError(res.error)
  }

  const inputStyle = {
    width: '100%', padding: '14px 18px', fontSize: 16,
    border: '2px solid #E5E7EB', borderRadius: 14, outline: 'none',
    fontFamily: "'Nunito',sans-serif", transition: 'border 0.2s',
    background: '#FAFAFA',
  }

  const bubbles = [
    { size:180, top:'-60px', left:'-60px', color:'#EDE9FE' },
    { size:120, top:'40px',  right:'-30px', color:'#FEF3C7' },
    { size:90,  bottom:'80px', left:'-20px', color:'#D1FAE5' },
    { size:200, bottom:'-80px', right:'-80px', color:'#FCE7F3' },
  ]

  return (
    <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', background:'var(--bg)', position:'relative', overflow:'hidden' }}>
      
      {/* bubbles */}
      {bubbles.map((b,i) => (
        <div key={i} style={{ position:'absolute', width:b.size, height:b.size, borderRadius:'50%', background:b.color, top:b.top, left:b.left, right:b.right, bottom:b.bottom, zIndex:0 }} />
      ))}

      <div style={{ position:'relative', zIndex:1, width:'100%', maxWidth:440, background:'#fff', borderRadius:32, padding:'48px 40px', boxShadow:'0 20px 60px rgba(0,0,0,0.12)' }}>
        
        {/* Logo */}
        <div style={{ textAlign:'center', marginBottom:32 }}>
          <div style={{ fontSize:56, marginBottom:8 }}>🎓</div>
          <div style={{ fontFamily:"'Baloo 2',sans-serif", fontWeight:800, fontSize:38, color:'var(--todem-purple)' }}>
            Todem
          </div>
          <div style={{ color:'var(--text-mid)', fontSize:15, fontWeight:600 }}>
            Gamified Learning for Little Minds
          </div>
        </div>

        {/* Demo hint */}
        {!isSignup && (
          <div style={{ background:'#EDE9FE', borderRadius:14, padding:'12px 16px', marginBottom:24, fontSize:13, color:'#5B21B6', fontWeight:600 }}>
            <strong>Demo login:</strong> parent@todem.com / todem123
          </div>
        )}

        {/* Title */}
        <h2 style={{ textAlign:'center', marginBottom:20 }}>
          {isSignup ? "Create Account" : "Sign In"}
        </h2>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom:16 }}>
            <label style={{ display:'block', fontWeight:700, marginBottom:8 }}>Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="parent@todem.com"
              style={inputStyle}
              required
            />
          </div>

          <div style={{ marginBottom:24 }}>
            <label style={{ display:'block', fontWeight:700, marginBottom:8 }}>Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              style={inputStyle}
              required
            />
          </div>

          {error && (
            <div style={{ background:'#FEE2E2', borderRadius:12, padding:'10px 14px', color:'#DC2626', marginBottom:16 }}>
              {error}
            </div>
          )}

          <button type="submit" disabled={loading} style={{
            width:'100%', padding:'16px', fontSize:18, fontWeight:800,
            background: loading ? '#C4B5FD' : 'linear-gradient(135deg, #7C3AED, #A855F7)',
            color:'#fff', borderRadius:16, border:'none',
            cursor: loading ? 'not-allowed' : 'pointer',
          }}>
            {loading
              ? '✨ Processing...'
              : isSignup
                ? 'Sign Up →'
                : 'Sign In →'}
          </button>
        </form>

        {/* 🔁 TOGGLE */}
        <div
          style={{
            textAlign:'center',
            marginTop:20,
            cursor:'pointer',
            color:'#6B7280',
            fontWeight:600
          }}
          onClick={() => setIsSignup(!isSignup)}
        >
          {isSignup
            ? "Already have an account? Sign In"
            : "New parent? Create account"}
        </div>

        <div style={{ textAlign:'center', marginTop:20, fontSize:13 }}>
          Todem v1.0 · Safe learning for toddlers
        </div>
      </div>
    </div>
  )
}