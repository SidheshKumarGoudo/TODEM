import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function GameLayout({ title, emoji, color, children, score }) {
  const nav = useNavigate()
  const { activeChild } = useAuth()

  return (
    <div style={{ minHeight:'100vh', background:'var(--bg)', display:'flex', flexDirection:'column' }}>
      {/* Header */}
      <header style={{
        background:'#fff', borderBottom:'2px solid #F3F4F6',
        padding:'16px 32px', display:'flex', alignItems:'center', justifyContent:'space-between',
        boxShadow:'0 2px 8px rgba(0,0,0,0.06)'
      }}>
        <div style={{ display:'flex', alignItems:'center', gap:16 }}>
          <button onClick={() => nav('/hub')} style={{
            background:'#F3F4F6', border:'none', borderRadius:12,
            width:40, height:40, fontSize:20, cursor:'pointer',
            display:'flex', alignItems:'center', justifyContent:'center',
          }}>←</button>
          <div style={{ display:'flex', alignItems:'center', gap:10 }}>
            <span style={{ fontSize:32 }}>{emoji}</span>
            <span style={{ fontFamily:"'Baloo 2',sans-serif", fontWeight:700, fontSize:22, color:'var(--text-dark)' }}>{title}</span>
          </div>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:16 }}>
          {score !== undefined && (
            <div style={{
              background: color + '22', borderRadius:12, padding:'6px 18px',
              fontWeight:800, fontSize:18, color,
            }}>⭐ {score}</div>
          )}
          {activeChild && (
            <div style={{
              background:'#F9FAFB', borderRadius:12, padding:'6px 14px',
              display:'flex', alignItems:'center', gap:8, fontSize:14, fontWeight:700, color:'#374151'
            }}>
              <span style={{ fontSize:20 }}>{activeChild.avatar}</span>
              {activeChild.name}
            </div>
          )}
        </div>
      </header>

      {/* Content */}
      <main style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'32px 24px' }}>
        {children}
      </main>
    </div>
  )
}
