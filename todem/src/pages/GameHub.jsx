import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getProgress } from '../utils/progress'

const GAMES = [
  { id:'numbers', path:'/game/numbers', label:'Numbers', emoji:'🔢', color:'#7C3AED', bg:'#EDE9FE', desc:'Count and learn numbers 1–10', stars:8 },
  { id:'shapes',  path:'/game/shapes',  label:'Shapes',  emoji:'🔷', color:'#0EA5E9', bg:'#E0F2FE', desc:'Spot circles, squares & more', stars:6 },
  { id:'colors',  path:'/game/colors',  label:'Colors',  emoji:'🎨', color:'#EC4899', bg:'#FCE7F3', desc:'Discover the rainbow of colors', stars:7 },
]

export default function GameHub() {
  const nav = useNavigate()
  const { activeChild, logout } = useAuth()
  const progress = activeChild ? getProgress(activeChild.id) : null

  const accuracy = (game) => {
    if (!progress) return null
    const g = progress[game]
    const total = g.correct + g.wrong
    return total ? Math.round((g.correct / total) * 100) : null
  }

  return (
    <div style={{ minHeight:'100vh', background:'var(--bg)' }}>
      {/* Header */}
      <header style={{ background:'#fff', borderBottom:'2px solid #F3F4F6', padding:'16px 40px', display:'flex', alignItems:'center', justifyContent:'space-between', boxShadow:'0 2px 8px rgba(0,0,0,0.05)' }}>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <span style={{ fontSize:28 }}>🎓</span>
          <span style={{ fontFamily:"'Baloo 2',sans-serif", fontWeight:800, fontSize:26, color:'var(--todem-purple)' }}>Todem</span>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:16 }}>
          {activeChild && (
            <div style={{ display:'flex', alignItems:'center', gap:10, background:'#F9FAFB', borderRadius:14, padding:'8px 16px' }}>
              <div style={{ width:36, height:36, borderRadius:'50%', background:activeChild.color+'33', border:`2px solid ${activeChild.color}`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:20 }}>{activeChild.avatar}</div>
              <div>
                <div style={{ fontWeight:800, fontSize:15, color:'var(--text-dark)' }}>{activeChild.name}</div>
                <div style={{ fontSize:11, color:'var(--text-mid)' }}>Age {activeChild.age}</div>
              </div>
            </div>
          )}
          <button onClick={() => nav('/profiles')} style={{ background:'#F3F4F6', color:'#6B7280', border:'none', borderRadius:12, padding:'8px 16px', fontWeight:700, fontSize:13, cursor:'pointer' }}>Switch Profile</button>
          <button onClick={() => nav('/dashboard')} style={{ background:'var(--todem-purple-light)', color:'var(--todem-purple)', border:'none', borderRadius:12, padding:'8px 16px', fontWeight:700, fontSize:13, cursor:'pointer' }}>📊 Dashboard</button>
          <button onClick={logout} style={{ background:'#F3F4F6', color:'#6B7280', border:'none', borderRadius:12, padding:'8px 16px', fontWeight:700, fontSize:13, cursor:'pointer' }}>Sign Out</button>
        </div>
      </header>

      <div style={{ maxWidth:900, margin:'0 auto', padding:'48px 24px' }}>
        {/* Welcome */}
        <div style={{ textAlign:'center', marginBottom:56 }}>
          <div style={{ fontSize:52, marginBottom:12 }}>🎮</div>
          <h1 style={{ fontFamily:"'Baloo 2',sans-serif", fontSize:40, fontWeight:800, color:'var(--text-dark)' }}>
            {activeChild ? `Let's Play, ${activeChild.name}!` : "Choose a Game!"}
          </h1>
          <p style={{ color:'var(--text-mid)', fontSize:17, marginTop:8 }}>Pick a game and start learning</p>
        </div>

        {/* Game Cards */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:28 }}>
          {GAMES.map(g => {
            const acc = accuracy(g.id)
            const prog = progress?.[g.id]
            return (
              <button key={g.id} onClick={() => nav(g.path)} style={{
                background:'#fff', borderRadius:28, padding:'36px 24px',
                border:`3px solid ${g.color}22`,
                boxShadow:'0 4px 20px rgba(0,0,0,0.07)',
                cursor:'pointer', transition:'transform 0.2s, box-shadow 0.2s',
                display:'flex', flexDirection:'column', alignItems:'center', gap:16, textAlign:'center'
              }}
              onMouseEnter={e => { e.currentTarget.style.transform='translateY(-8px)'; e.currentTarget.style.boxShadow=`0 16px 48px ${g.color}33` }}
              onMouseLeave={e => { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='0 4px 20px rgba(0,0,0,0.07)' }}
              >
                <div style={{ width:100, height:100, borderRadius:'50%', background:g.bg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:52 }}>{g.emoji}</div>
                <div style={{ fontFamily:"'Baloo 2',sans-serif", fontWeight:800, fontSize:24, color:'var(--text-dark)' }}>{g.label}</div>
                <div style={{ color:'var(--text-mid)', fontSize:14, lineHeight:1.5 }}>{g.desc}</div>

                {prog && (
                  <div style={{ width:'100%', background:g.bg, borderRadius:12, padding:'10px 14px' }}>
                    <div style={{ display:'flex', justifyContent:'space-between', marginBottom:6, fontSize:12, fontWeight:700, color:g.color }}>
                      <span>Accuracy</span><span>{acc !== null ? `${acc}%` : 'Not played'}</span>
                    </div>
                    {acc !== null && (
                      <div style={{ background:'#fff', borderRadius:99, height:8, overflow:'hidden' }}>
                        <div style={{ width:`${acc}%`, height:'100%', background:g.color, borderRadius:99, transition:'width 0.5s' }} />
                      </div>
                    )}
                    <div style={{ display:'flex', justifyContent:'space-between', marginTop:8, fontSize:12, color:g.color }}>
                      <span>✅ {prog.correct} correct</span>
                      <span>❌ {prog.wrong} wrong</span>
                    </div>
                  </div>
                )}

                <div style={{ background:g.color, color:'#fff', borderRadius:14, padding:'10px 28px', fontWeight:800, fontSize:15, fontFamily:"'Baloo 2',sans-serif", width:'100%' }}>
                  Play Now →
                </div>
              </button>
            )
          })}
        </div>

        {/* Daily encouragement */}
        <div style={{ marginTop:48, background:'linear-gradient(135deg,#7C3AED,#A855F7)', borderRadius:24, padding:'28px 36px', color:'#fff', display:'flex', alignItems:'center', gap:24 }}>
          <span style={{ fontSize:48 }}>🌟</span>
          <div>
            <div style={{ fontFamily:"'Baloo 2',sans-serif", fontWeight:800, fontSize:20 }}>Keep it up!</div>
            <div style={{ fontSize:15, opacity:0.9, marginTop:4 }}>Every game you play makes you smarter. You're amazing!</div>
          </div>
        </div>
      </div>
    </div>
  )
}
