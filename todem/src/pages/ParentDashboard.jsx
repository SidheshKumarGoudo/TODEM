import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getChildren, getProgress } from '../utils/progress'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadialBarChart, RadialBar, Legend } from 'recharts'

const GAMES = [
  { id:'numbers', label:'Numbers', color:'#7C3AED', bg:'#EDE9FE', emoji:'🔢' },
  { id:'shapes',  label:'Shapes',  color:'#0EA5E9', bg:'#E0F2FE', emoji:'🔷' },
  { id:'colors',  label:'Colors',  color:'#EC4899', bg:'#FCE7F3', emoji:'🎨' },
]

function StatCard({ label, value, sub, color, emoji }) {
  return (
    <div style={{ background:'#fff', borderRadius:20, padding:'24px', boxShadow:'0 2px 12px rgba(0,0,0,0.06)', borderLeft:`4px solid ${color}` }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:8 }}>
        <span style={{ color:'#6B7280', fontSize:13, fontWeight:700, textTransform:'uppercase', letterSpacing:0.5 }}>{label}</span>
        <span style={{ fontSize:22 }}>{emoji}</span>
      </div>
      <div style={{ fontFamily:"'Baloo 2',sans-serif", fontSize:36, fontWeight:800, color:'#1E1B4B' }}>{value}</div>
      {sub && <div style={{ color:'#6B7280', fontSize:13, marginTop:4 }}>{sub}</div>}
    </div>
  )
}

export default function ParentDashboard() {
  const { user, logout } = useAuth()
  const nav = useNavigate()
  const children = getChildren()
  const [selectedId, setSelectedId] = useState(children[0]?.id || null)

  const child = children.find(c => c.id === selectedId)
  const prog = selectedId ? getProgress(selectedId) : null

  const totalCorrect = prog ? GAMES.reduce((s, g) => s + prog[g.id].correct, 0) : 0
  const totalWrong   = prog ? GAMES.reduce((s, g) => s + prog[g.id].wrong, 0) : 0
  const totalQ       = totalCorrect + totalWrong
  const overallAcc   = totalQ ? Math.round((totalCorrect / totalQ) * 100) : 0

  const gameStats = GAMES.map(g => {
    const data = prog?.[g.id] || { correct:0, wrong:0 }
    const total = data.correct + data.wrong
    return { ...g, correct: data.correct, wrong: data.wrong, total, acc: total ? Math.round((data.correct/total)*100) : 0 }
  })

  // Last 7 days activity for selected game
  const [activeGameId, setActiveGameId] = useState('numbers')
  const sessions = prog?.[activeGameId]?.sessions || []
  const last7 = [...Array(7)].map((_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (6 - i))
    const date = d.toISOString().split('T')[0]
    const s = sessions.find(x => x.date === date) || { correct:0, wrong:0 }
    return { day: d.toLocaleDateString('en',{weekday:'short'}), correct: s.correct||0, wrong: s.wrong||0 }
  })

  const radialData = gameStats.map(g => ({ name: g.label, value: g.acc, fill: g.color }))

  return (
    <div style={{ minHeight:'100vh', background:'var(--bg)' }}>
      {/* Header */}
      <header style={{ background:'#fff', borderBottom:'2px solid #F3F4F6', padding:'16px 40px', display:'flex', alignItems:'center', justifyContent:'space-between', boxShadow:'0 2px 8px rgba(0,0,0,0.05)' }}>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <span style={{ fontSize:28 }}>🎓</span>
          <span style={{ fontFamily:"'Baloo 2',sans-serif", fontWeight:800, fontSize:26, color:'var(--todem-purple)' }}>Todem</span>
          <span style={{ background:'#EDE9FE', color:'#7C3AED', borderRadius:8, padding:'3px 10px', fontSize:12, fontWeight:700, marginLeft:4 }}>Parent Dashboard</span>
        </div>
        <div style={{ display:'flex', gap:12 }}>
          <span style={{ color:'#6B7280', fontWeight:600, alignSelf:'center' }}>👤 {user?.name}</span>
          <button onClick={() => nav('/profiles')} style={{ background:'#EDE9FE', color:'#7C3AED', border:'none', borderRadius:12, padding:'8px 16px', fontWeight:700, fontSize:13, cursor:'pointer' }}>← Back to Profiles</button>
          <button onClick={logout} style={{ background:'#F3F4F6', color:'#6B7280', border:'none', borderRadius:12, padding:'8px 16px', fontWeight:700, fontSize:13, cursor:'pointer' }}>Sign Out</button>
        </div>
      </header>

      <div style={{ maxWidth:1100, margin:'0 auto', padding:'40px 24px' }}>
        <div style={{ marginBottom:32 }}>
          <h1 style={{ fontFamily:"'Baloo 2',sans-serif", fontSize:32, fontWeight:800, color:'var(--text-dark)' }}>📊 Learning Analytics</h1>
          <p style={{ color:'var(--text-mid)', marginTop:4 }}>Track your child's progress across all games</p>
        </div>

        {/* Child selector */}
        <div style={{ display:'flex', gap:12, marginBottom:36, flexWrap:'wrap' }}>
          {children.map(c => (
            <button key={c.id} onClick={() => setSelectedId(c.id)} style={{
              background: selectedId===c.id ? c.color : '#fff',
              color: selectedId===c.id ? '#fff' : '#374151',
              border: `2px solid ${selectedId===c.id ? c.color : '#E5E7EB'}`,
              borderRadius:16, padding:'10px 20px', fontWeight:700, fontSize:15,
              cursor:'pointer', display:'flex', alignItems:'center', gap:8, transition:'all 0.2s',
            }}>
              <span style={{ fontSize:22 }}>{c.avatar}</span>{c.name}
              <span style={{ background:'rgba(255,255,255,0.3)', borderRadius:8, padding:'1px 8px', fontSize:12 }}>Age {c.age}</span>
            </button>
          ))}
        </div>

        {child && prog && (
          <>
            {/* Summary stat cards */}
            <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:16, marginBottom:32 }}>
              <StatCard label="Total Questions" value={totalQ} emoji="📝" color="#7C3AED" sub="All games combined" />
              <StatCard label="Correct Answers" value={totalCorrect} emoji="✅" color="#10B981" sub={`${overallAcc}% accuracy`} />
              <StatCard label="Needs Practice" value={totalWrong} emoji="💪" color="#F59E0B" sub="Keep encouraging!" />
              <StatCard label="Overall Score" value={`${overallAcc}%`} emoji="🏆" color="#EC4899" sub={overallAcc >= 70 ? 'Excellent!' : overallAcc >= 50 ? 'Good progress' : 'Just starting!'} />
            </div>

            <div style={{ display:'grid', gridTemplateColumns:'1.6fr 1fr', gap:24, marginBottom:24 }}>
              {/* Bar chart - last 7 days */}
              <div style={{ background:'#fff', borderRadius:24, padding:'28px', boxShadow:'0 2px 12px rgba(0,0,0,0.06)' }}>
                <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:20 }}>
                  <h3 style={{ fontWeight:800, fontSize:17, color:'var(--text-dark)' }}>Daily Activity — Last 7 Days</h3>
                  <div style={{ display:'flex', gap:8 }}>
                    {GAMES.map(g => (
                      <button key={g.id} onClick={() => setActiveGameId(g.id)} style={{
                        background: activeGameId===g.id ? g.color : g.bg,
                        color: activeGameId===g.id ? '#fff' : g.color,
                        border:'none', borderRadius:10, padding:'4px 12px', fontSize:12, fontWeight:700, cursor:'pointer'
                      }}>{g.emoji} {g.label}</button>
                    ))}
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={last7} barGap={4}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                    <XAxis dataKey="day" tick={{ fontSize:12, fill:'#9CA3AF', fontWeight:600 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize:12, fill:'#9CA3AF' }} axisLine={false} tickLine={false} allowDecimals={false} />
                    <Tooltip contentStyle={{ borderRadius:12, border:'none', boxShadow:'0 4px 20px rgba(0,0,0,0.1)', fontFamily:'Nunito' }} />
                    <Bar dataKey="correct" name="Correct" fill="#10B981" radius={[6,6,0,0]} />
                    <Bar dataKey="wrong"   name="Wrong"   fill="#FCA5A5" radius={[6,6,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Radial accuracy chart */}
              <div style={{ background:'#fff', borderRadius:24, padding:'28px', boxShadow:'0 2px 12px rgba(0,0,0,0.06)' }}>
                <h3 style={{ fontWeight:800, fontSize:17, color:'var(--text-dark)', marginBottom:20 }}>Accuracy by Game</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <RadialBarChart cx="50%" cy="50%" innerRadius="20%" outerRadius="90%" data={radialData} startAngle={180} endAngle={0}>
                    <RadialBar minAngle={5} dataKey="value" cornerRadius={8} />
                    <Legend iconSize={10} formatter={(v, entry) => <span style={{ fontSize:12, fontWeight:700, color:'#374151' }}>{entry.payload.name}: {entry.payload.value}%</span>} />
                    <Tooltip formatter={(val) => `${val}%`} contentStyle={{ borderRadius:10, fontSize:13 }} />
                  </RadialBarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Per-game breakdown */}
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:16 }}>
              {gameStats.map(g => (
                <div key={g.id} style={{ background:'#fff', borderRadius:20, padding:'24px', boxShadow:'0 2px 12px rgba(0,0,0,0.06)', border:`2px solid ${g.bg}` }}>
                  <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:16 }}>
                    <div style={{ width:44, height:44, borderRadius:12, background:g.bg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:24 }}>{g.emoji}</div>
                    <div>
                      <div style={{ fontWeight:800, fontSize:16, color:'var(--text-dark)' }}>{g.label}</div>
                      <div style={{ fontSize:12, color:'var(--text-mid)' }}>{g.total} questions answered</div>
                    </div>
                  </div>
                  <div style={{ marginBottom:12 }}>
                    <div style={{ display:'flex', justifyContent:'space-between', marginBottom:6, fontSize:13, fontWeight:700 }}>
                      <span style={{ color:g.color }}>Accuracy</span>
                      <span style={{ color:g.color }}>{g.acc}%</span>
                    </div>
                    <div style={{ background:'#F3F4F6', borderRadius:99, height:10, overflow:'hidden' }}>
                      <div style={{ width:`${g.acc}%`, height:'100%', background:g.color, borderRadius:99, transition:'width 0.6s ease' }} />
                    </div>
                  </div>
                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 }}>
                    <div style={{ background:'#D1FAE5', borderRadius:10, padding:'8px', textAlign:'center' }}>
                      <div style={{ fontWeight:800, fontSize:18, color:'#059669' }}>{g.correct}</div>
                      <div style={{ fontSize:11, color:'#059669', fontWeight:600 }}>Correct ✅</div>
                    </div>
                    <div style={{ background:'#FEE2E2', borderRadius:10, padding:'8px', textAlign:'center' }}>
                      <div style={{ fontWeight:800, fontSize:18, color:'#DC2626' }}>{g.wrong}</div>
                      <div style={{ fontSize:11, color:'#DC2626', fontWeight:600 }}>Wrong ❌</div>
                    </div>
                  </div>
                  <div style={{ marginTop:12, background:g.bg, borderRadius:10, padding:'8px 12px', fontSize:12, color:g.color, fontWeight:700 }}>
                    {g.acc >= 80 ? '🌟 Excellent mastery!' : g.acc >= 60 ? '💪 Good progress!' : g.acc >= 30 ? '📚 Keep practising!' : '🎮 Just getting started!'}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {children.length === 0 && (
          <div style={{ textAlign:'center', padding:'60px 20px', color:'var(--text-mid)' }}>
            <div style={{ fontSize:48, marginBottom:16 }}>👶</div>
            <p style={{ fontSize:18, fontWeight:700 }}>No child profiles yet.</p>
            <button onClick={() => nav('/profiles')} style={{ marginTop:16, background:'var(--todem-purple)', color:'#fff', border:'none', borderRadius:14, padding:'12px 28px', fontWeight:700, fontSize:16, cursor:'pointer' }}>Add a Profile</button>
          </div>
        )}
      </div>
    </div>
  )
}


