export const AVATARS = ['🐻','🦊','🐸','🦁','🐼','🐨','🐰','🐯','🦄','🐙']
export const COLORS  = ['#FF6B6B','#4ECDC4','#FFD93D','#6BCB77','#4D96FF','#C77DFF','#FF9A3C','#F72585']

export function getChildren() {
  try {
    const s = localStorage.getItem('todem_children')
    if (s) return JSON.parse(s)
  } catch {}
  return [
    { id: 'child_1', name: 'Alex', age: 4, avatar: '🐻', color: '#FF6B6B' },
    { id: 'child_2', name: 'Mia',  age: 3, avatar: '🦊', color: '#4ECDC4' },
  ]
}

export function saveChildren(children) {
  localStorage.setItem('todem_children', JSON.stringify(children))
}

export function getProgress(childId) {
  try {
    const s = localStorage.getItem(`todem_prog_${childId}`)
    if (s) return JSON.parse(s)
  } catch {}
  return {
    numbers: { correct: 0, wrong: 0, sessions: [] },
    shapes:  { correct: 0, wrong: 0, sessions: [] },
    colors:  { correct: 0, wrong: 0, sessions: [] },
  }
}

export function saveAnswer(childId, game, isCorrect) {
  const prog = getProgress(childId)
  if (isCorrect) prog[game].correct += 1
  else prog[game].wrong += 1

  const today = new Date().toISOString().split('T')[0]
  const sessions = prog[game].sessions
  const entry = sessions.find(s => s.date === today)
  if (entry) {
    if (isCorrect) entry.correct = (entry.correct || 0) + 1
    else entry.wrong = (entry.wrong || 0) + 1
  } else {
    sessions.push({ date: today, correct: isCorrect ? 1 : 0, wrong: isCorrect ? 0 : 1 })
    if (sessions.length > 14) sessions.shift()
  }
  localStorage.setItem(`todem_prog_${childId}`, JSON.stringify(prog))
}


