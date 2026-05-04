import { useState, useCallback } from 'react'
import GameLayout from '../../components/GameLayout'
import Celebration from '../../components/Celebration'
import { useAuth } from '../../context/AuthContext'
import { saveAnswer } from '../../utils/progress'

const COLORS = [
  { name:'Red',    hex:'#EF4444' },
  { name:'Blue',   hex:'#3B82F6' },
  { name:'Green',  hex:'#22C55E' },
  { name:'Yellow', hex:'#EAB308' },
  { name:'Purple', hex:'#A855F7' },
  { name:'Orange', hex:'#F97316' },
  { name:'Pink',   hex:'#EC4899' },
  { name:'Teal',   hex:'#14B8A6' },
  { name:'Brown',  hex:'#92400E' },
  { name:'Gray',   hex:'#6B7280' },
]

function randomQ() {
  const idx = Math.floor(Math.random() * COLORS.length)
  const answer = COLORS[idx]
  const choices = new Set([answer.name])
  while (choices.size < 4) choices.add(COLORS[Math.floor(Math.random() * COLORS.length)].name)
  return { answer, choices: [...choices].sort(() => Math.random() - 0.5) }
}

export default function ColorGame() {
  const { activeChild } = useAuth()
  const [q, setQ] = useState(randomQ)
  const [score, setScore] = useState(0)
  const [celebration, setCelebration] = useState(null)
  const [answered, setAnswered] = useState(false)

  const next = useCallback(() => {
    setQ(randomQ())
    setAnswered(false)
    setCelebration(null)
  }, [])

  const answer = (name) => {
    if (answered) return
    setAnswered(true)
    const correct = name === q.answer.name
    if (correct) setScore(s => s + 1)
    if (activeChild) saveAnswer(activeChild.id, 'colors', correct)
    setCelebration(correct ? 'correct' : 'wrong')
  }

  const choiceColor = (name) => COLORS.find(c => c.name === name)?.hex || '#ccc'

  return (
    <GameLayout title="Color World" emoji="🎨" color="#EC4899" score={score}>
      {celebration && <Celebration type={celebration} onDone={next} />}

      <div style={{ textAlign:'center', maxWidth:600, width:'100%' }}>
        <p style={{ color:'#6B7280', fontWeight:700, fontSize:20, marginBottom:24 }}>What color is this? 🌈</p>

        {/* Color blob */}
        <div style={{ background:'#fff', borderRadius:28, padding:'48px 40px', marginBottom:32, boxShadow:'0 8px 32px rgba(236,72,153,0.1)', border:'3px solid #FCE7F3', display:'flex', justifyContent:'center', alignItems:'center' }}>
          <div style={{
            width:180, height:180, borderRadius:'50%',
            background: q.answer.hex,
            boxShadow: `0 12px 40px ${q.answer.hex}88`,
            animation: 'colorPop 0.4s cubic-bezier(0.34,1.56,0.64,1)',
          }} />
        </div>

        {/* Color name choices */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
          {q.choices.map(name => {
            const col = choiceColor(name)
            const isAnswer = name === q.answer.name
            return (
              <button key={name} onClick={() => answer(name)} style={{
                background: answered ? (isAnswer ? '#D1FAE5' : '#FEE2E2') : '#fff',
                border: `3px solid ${answered ? (isAnswer ? '#10B981' : '#FCA5A5') : '#FCE7F3'}`,
                borderRadius:18, padding:'16px 12px',
                display:'flex', alignItems:'center', justifyContent:'center', gap:12,
                fontWeight:800, fontSize:18,
                color: answered ? (isAnswer ? '#059669' : '#DC2626') : '#374151',
                cursor: answered ? 'default' : 'pointer',
                transition:'transform 0.15s',
                fontFamily:"'Baloo 2',sans-serif",
              }}
              onMouseEnter={e => { if (!answered) e.currentTarget.style.transform='scale(1.05)' }}
              onMouseLeave={e => { e.currentTarget.style.transform='scale(1)' }}
              >
                <div style={{ width:28, height:28, borderRadius:'50%', background:col, flexShrink:0, boxShadow:`0 2px 8px ${col}66` }} />
                {name}
              </button>
            )
          })}
        </div>
      </div>
      <style>{`@keyframes colorPop { from{transform:scale(0)} to{transform:scale(1)} }`}</style>
    </GameLayout>
  )
}
