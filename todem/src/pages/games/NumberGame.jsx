import { useState, useCallback } from 'react'
import GameLayout from '../../components/GameLayout'
import Celebration from '../../components/Celebration'
import { useAuth } from '../../context/AuthContext'
import { saveAnswer } from '../../utils/progress'

function randomQ() {
  const answer = Math.floor(Math.random() * 10) + 1
  const emojis = ['🍎','🌟','🐸','🎈','🍕','🦋','🐶','🌈','🍦','🎉']
  const emoji = emojis[Math.floor(Math.random() * emojis.length)]
  const choices = new Set([answer])
  while (choices.size < 4) choices.add(Math.floor(Math.random() * 10) + 1)
  return { answer, emoji, choices: [...choices].sort(() => Math.random() - 0.5) }
}

export default function NumberGame() {
  const { activeChild } = useAuth()
  const [q, setQ] = useState(randomQ)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [celebration, setCelebration] = useState(null)
  const [answered, setAnswered] = useState(false)

  const next = useCallback(() => {
    setQ(randomQ())
    setAnswered(false)
    setCelebration(null)
  }, [])

  const answer = (n) => {
    if (answered) return
    setAnswered(true)
    const correct = n === q.answer
    if (correct) { setScore(s => s + 1); setStreak(s => s + 1) }
    else setStreak(0)
    if (activeChild) saveAnswer(activeChild.id, 'numbers', correct)
    setCelebration(correct ? 'correct' : 'wrong')
  }

  return (
    <GameLayout title="Number Fun" emoji="🔢" color="#7C3AED" score={score}>
      {celebration && <Celebration type={celebration} onDone={next} />}

      <div style={{ textAlign:'center', maxWidth:640, width:'100%' }}>
        {/* Question */}
        <div style={{ background:'#fff', borderRadius:28, padding:'40px', marginBottom:32, boxShadow:'0 8px 32px rgba(124,58,237,0.1)', border:'3px solid #EDE9FE' }}>
          <p style={{ color:'#6B7280', fontWeight:700, fontSize:18, marginBottom:20 }}>How many {q.emoji} do you see?</p>
          <div style={{ display:'flex', flexWrap:'wrap', justifyContent:'center', gap:8, fontSize:52, marginBottom:16, minHeight:120, alignItems:'center' }}>
            {Array.from({ length: q.answer }, (_, i) => (
              <span key={i} style={{ animation:`popIn 0.3s ${i*0.05}s both` }}>{q.emoji}</span>
            ))}
          </div>
        </div>

        {/* Streak */}
        {streak >= 2 && (
          <div style={{ background:'#FEF3C7', borderRadius:14, padding:'8px 20px', marginBottom:20, display:'inline-block', fontWeight:800, color:'#92400E', fontSize:15 }}>
            🔥 {streak} in a row!
          </div>
        )}

        {/* Choices */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
          {q.choices.map(n => (
            <button key={n} onClick={() => answer(n)} style={{
              background: answered ? (n === q.answer ? '#D1FAE5' : '#FEE2E2') : '#fff',
              border: `3px solid ${answered ? (n === q.answer ? '#10B981' : '#FCA5A5') : '#EDE9FE'}`,
              borderRadius:20, padding:'24px', fontSize:40, fontWeight:900,
              color: answered ? (n === q.answer ? '#059669' : '#DC2626') : '#7C3AED',
              cursor: answered ? 'default' : 'pointer',
              transition:'transform 0.15s, background 0.2s',
              fontFamily:"'Baloo 2',sans-serif",
            }}
            onMouseEnter={e => { if (!answered) e.currentTarget.style.transform='scale(1.06)' }}
            onMouseLeave={e => { e.currentTarget.style.transform='scale(1)' }}
            >{n}</button>
          ))}
        </div>
      </div>

      <style>{`@keyframes popIn { from{transform:scale(0)} to{transform:scale(1)} }`}</style>
    </GameLayout>
  )
}
