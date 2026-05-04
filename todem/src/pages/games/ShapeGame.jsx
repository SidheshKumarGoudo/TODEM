import { useState, useCallback } from 'react'
import GameLayout from '../../components/GameLayout'
import Celebration from '../../components/Celebration'
import { useAuth } from '../../context/AuthContext'
import { saveAnswer } from '../../utils/progress'

const SHAPES = [
  { name:'Circle',    svg:<circle cx="75" cy="75" r="60" />, viewBox:"0 0 150 150" },
  { name:'Square',    svg:<rect x="15" y="15" width="120" height="120" rx="4"/>, viewBox:"0 0 150 150" },
  { name:'Triangle',  svg:<polygon points="75,10 140,140 10,140" />, viewBox:"0 0 150 150" },
  { name:'Rectangle', svg:<rect x="5" y="30" width="140" height="90" rx="4"/>, viewBox:"0 0 150 150" },
  { name:'Star',      svg:<polygon points="75,5 91,55 145,55 101,85 118,140 75,108 32,140 49,85 5,55 59,55"/>, viewBox:"0 0 150 150" },
  { name:'Heart',     svg:<path d="M75 130 C75 130 15 85 15 45 C15 25 35 10 55 20 C65 25 75 35 75 35 C75 35 85 25 95 20 C115 10 135 25 135 45 C135 85 75 130 75 130Z"/>, viewBox:"0 0 150 150" },
  { name:'Diamond',   svg:<polygon points="75,5 145,75 75,145 5,75"/>, viewBox:"0 0 150 150" },
  { name:'Oval',      svg:<ellipse cx="75" cy="75" rx="70" ry="45"/>, viewBox:"0 0 150 150" },
]

function randomQ() {
  const idx = Math.floor(Math.random() * SHAPES.length)
  const answer = SHAPES[idx]
  const choices = new Set([answer.name])
  while (choices.size < 4) choices.add(SHAPES[Math.floor(Math.random() * SHAPES.length)].name)
  return { answer, choices: [...choices].sort(() => Math.random() - 0.5) }
}

const COLORS = ['#7C3AED','#EC4899','#0EA5E9','#10B981','#F59E0B','#EF4444']

export default function ShapeGame() {
  const { activeChild } = useAuth()
  const [q, setQ] = useState(randomQ)
  const [score, setScore] = useState(0)
  const [color] = useState(() => COLORS[Math.floor(Math.random() * COLORS.length)])
  const [celebration, setCelebration] = useState(null)
  const [answered, setAnswered] = useState(false)
  const [shapeColor, setShapeColor] = useState(color)

  const next = useCallback(() => {
    setQ(randomQ())
    setAnswered(false)
    setCelebration(null)
    setShapeColor(COLORS[Math.floor(Math.random() * COLORS.length)])
  }, [])

  const answer = (name) => {
    if (answered) return
    setAnswered(true)
    const correct = name === q.answer.name
    if (correct) setScore(s => s + 1)
    if (activeChild) saveAnswer(activeChild.id, 'shapes', correct)
    setCelebration(correct ? 'correct' : 'wrong')
  }

  return (
    <GameLayout title="Shape Explorer" emoji="🔷" color="#0EA5E9" score={score}>
      {celebration && <Celebration type={celebration} onDone={next} />}

      <div style={{ textAlign:'center', maxWidth:600, width:'100%' }}>
        <p style={{ color:'#6B7280', fontWeight:700, fontSize:20, marginBottom:24 }}>What shape is this? 🤔</p>

        {/* Shape display */}
        <div style={{ background:'#fff', borderRadius:28, padding:'40px', marginBottom:32, boxShadow:'0 8px 32px rgba(14,165,233,0.1)', border:'3px solid #E0F2FE', display:'flex', justifyContent:'center' }}>
          <svg viewBox={q.answer.viewBox} width={180} height={180} style={{ fill:shapeColor, filter:'drop-shadow(0 4px 12px rgba(0,0,0,0.12))', animation:'shapePop 0.4s cubic-bezier(0.34,1.56,0.64,1)' }}>
            {q.answer.svg}
          </svg>
        </div>

        {/* Choices */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
          {q.choices.map(name => (
            <button key={name} onClick={() => answer(name)} style={{
              background: answered ? (name === q.answer.name ? '#D1FAE5' : '#FEE2E2') : '#fff',
              border: `3px solid ${answered ? (name === q.answer.name ? '#10B981' : '#FCA5A5') : '#E0F2FE'}`,
              borderRadius:18, padding:'18px',
              fontWeight:800, fontSize:18,
              color: answered ? (name === q.answer.name ? '#059669' : '#DC2626') : '#0EA5E9',
              cursor: answered ? 'default' : 'pointer',
              transition:'transform 0.15s',
              fontFamily:"'Baloo 2',sans-serif",
            }}
            onMouseEnter={e => { if (!answered) e.currentTarget.style.transform='scale(1.05)' }}
            onMouseLeave={e => { e.currentTarget.style.transform='scale(1)' }}
            >{name}</button>
          ))}
        </div>
      </div>
      <style>{`@keyframes shapePop { from{transform:scale(0) rotate(-20deg)} to{transform:scale(1) rotate(0)} }`}</style>
    </GameLayout>
  )
}
