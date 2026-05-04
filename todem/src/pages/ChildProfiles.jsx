import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getChildren, saveChildren, AVATARS, COLORS } from '../utils/progress'

export default function ChildProfiles() {
  const { user, logout, selectChild } = useAuth()
  const nav = useNavigate()
  const [children, setChildren] = useState(getChildren)
  const [adding, setAdding] = useState(false)
  const [newName, setNewName] = useState('')
  const [newAge, setNewAge] = useState(3)
  const [newAvatar, setNewAvatar] = useState('🐻')
  const [newColor, setNewColor] = useState('#FF6B6B')

  const pick = (child) => {
    selectChild(child)
    nav('/hub')
  }

  const addChild = () => {
    if (!newName.trim()) return
    const child = { id: `child_${Date.now()}`, name: newName.trim(), age: newAge, avatar: newAvatar, color: newColor }
    const updated = [...children, child]
    setChildren(updated)
    saveChildren(updated)
    setAdding(false)
    setNewName('')
  }

  return (
    <div style={{ minHeight:'100vh', background:'var(--bg)' }}>
      {/* Top bar */}
      <header style={{ background:'#fff', borderBottom:'2px solid #F3F4F6', padding:'16px 40px', display:'flex', alignItems:'center', justifyContent:'space-between', boxShadow:'0 2px 8px rgba(0,0,0,0.05)' }}>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <span style={{ fontSize:28 }}>🎓</span>
          <span style={{ fontFamily:"'Baloo 2',sans-serif", fontWeight:800, fontSize:26, color:'var(--todem-purple)' }}>Todem</span>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:16 }}>
          <span style={{ color:'var(--text-mid)', fontWeight:600 }}>👤 {user?.name}</span>
          <button onClick={() => nav('/dashboard')} style={{ background:'var(--todem-purple-light)', color:'var(--todem-purple)', border:'none', borderRadius:12, padding:'8px 18px', fontWeight:700, fontSize:14, cursor:'pointer' }}>📊 Dashboard</button>
          <button onClick={logout} style={{ background:'#F3F4F6', color:'#6B7280', border:'none', borderRadius:12, padding:'8px 18px', fontWeight:700, fontSize:14, cursor:'pointer' }}>Sign Out</button>
        </div>
      </header>

      <div style={{ maxWidth:900, margin:'0 auto', padding:'48px 24px' }}>
        <div style={{ textAlign:'center', marginBottom:48 }}>
          <div style={{ fontSize:48, marginBottom:12 }}>👶</div>
          <h1 style={{ fontFamily:"'Baloo 2',sans-serif", fontSize:36, fontWeight:800, color:'var(--text-dark)' }}>Who's learning today?</h1>
          <p style={{ color:'var(--text-mid)', fontSize:16, marginTop:8 }}>Select a child profile to start playing</p>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))', gap:24, marginBottom:32 }}>
          {children.map(child => (
            <button key={child.id} onClick={() => pick(child)} style={{
              background:'#fff', borderRadius:28, padding:'32px 20px',
              border:`3px solid ${child.color}33`,
              boxShadow:'0 4px 20px rgba(0,0,0,0.07)',
              cursor:'pointer', transition:'transform 0.2s, box-shadow 0.2s',
              display:'flex', flexDirection:'column', alignItems:'center', gap:12,
            }}
            onMouseEnter={e => { e.currentTarget.style.transform='translateY(-6px)'; e.currentTarget.style.boxShadow=`0 12px 40px ${child.color}44` }}
            onMouseLeave={e => { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='0 4px 20px rgba(0,0,0,0.07)' }}
            >
              <div style={{ width:80, height:80, borderRadius:'50%', background:child.color+'22', border:`3px solid ${child.color}`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:40 }}>{child.avatar}</div>
              <div style={{ fontWeight:800, fontSize:20, color:'var(--text-dark)' }}>{child.name}</div>
              <div style={{ background: child.color+'22', color: child.color, borderRadius:8, padding:'3px 12px', fontWeight:700, fontSize:13 }}>Age {child.age}</div>
            </button>
          ))}

          {/* Add child button */}
          <button onClick={() => setAdding(true)} style={{
            background:'#F9FAFB', borderRadius:28, padding:'32px 20px',
            border:'2px dashed #D1D5DB', cursor:'pointer',
            display:'flex', flexDirection:'column', alignItems:'center', gap:12,
            transition:'border-color 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.borderColor='#7C3AED'}
          onMouseLeave={e => e.currentTarget.style.borderColor='#D1D5DB'}
          >
            <div style={{ width:80, height:80, borderRadius:'50%', background:'#EDE9FE', display:'flex', alignItems:'center', justifyContent:'center', fontSize:36 }}>+</div>
            <div style={{ fontWeight:700, fontSize:16, color:'#6B7280' }}>Add Child</div>
          </button>
        </div>

        {/* Add child modal */}
        {adding && (
          <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.4)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:999 }}>
            <div style={{ background:'#fff', borderRadius:28, padding:'40px', width:480, boxShadow:'0 20px 60px rgba(0,0,0,0.2)' }}>
              <h2 style={{ fontFamily:"'Baloo 2',sans-serif", fontSize:26, fontWeight:800, marginBottom:24 }}>New Child Profile</h2>
              <div style={{ marginBottom:16 }}>
                <label style={{ fontWeight:700, display:'block', marginBottom:6 }}>Name</label>
                <input value={newName} onChange={e => setNewName(e.target.value)} placeholder="Child's name"
                  style={{ width:'100%', padding:'12px 16px', borderRadius:12, border:'2px solid #E5E7EB', fontSize:16, fontFamily:'Nunito,sans-serif' }} />
              </div>
              <div style={{ marginBottom:16 }}>
                <label style={{ fontWeight:700, display:'block', marginBottom:6 }}>Age</label>
                <input type="number" value={newAge} onChange={e => setNewAge(Number(e.target.value))} min={1} max={8}
                  style={{ width:'100%', padding:'12px 16px', borderRadius:12, border:'2px solid #E5E7EB', fontSize:16, fontFamily:'Nunito,sans-serif' }} />
              </div>
              <div style={{ marginBottom:16 }}>
                <label style={{ fontWeight:700, display:'block', marginBottom:8 }}>Avatar</label>
                <div style={{ display:'flex', gap:10, flexWrap:'wrap' }}>
                  {AVATARS.map(a => (
                    <button key={a} onClick={() => setNewAvatar(a)} style={{ fontSize:28, background: newAvatar===a?'#EDE9FE':'#F9FAFB', border: newAvatar===a?'2px solid #7C3AED':'2px solid transparent', borderRadius:10, width:44, height:44, cursor:'pointer' }}>{a}</button>
                  ))}
                </div>
              </div>
              <div style={{ marginBottom:28 }}>
                <label style={{ fontWeight:700, display:'block', marginBottom:8 }}>Color</label>
                <div style={{ display:'flex', gap:10 }}>
                  {COLORS.map(c => (
                    <button key={c} onClick={() => setNewColor(c)} style={{ width:36, height:36, borderRadius:'50%', background:c, border: newColor===c?'3px solid #1E1B4B':'3px solid transparent', cursor:'pointer' }} />
                  ))}
                </div>
              </div>
              <div style={{ display:'flex', gap:12 }}>
                <button onClick={() => setAdding(false)} style={{ flex:1, padding:'14px', borderRadius:14, border:'2px solid #E5E7EB', background:'#fff', fontWeight:700, fontSize:16, cursor:'pointer' }}>Cancel</button>
                <button onClick={addChild} style={{ flex:1, padding:'14px', borderRadius:14, border:'none', background:'linear-gradient(135deg,#7C3AED,#A855F7)', color:'#fff', fontWeight:800, fontSize:16, cursor:'pointer', fontFamily:"'Baloo 2',sans-serif" }}>Add Profile</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

//or
