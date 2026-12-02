export const DEADLINE = new Date('2027-01-15T23:59:59')
export const daysLeft = () => Math.max(0, Math.ceil((DEADLINE - new Date()) / 86400000))
export const dateKey = (date = new Date()) => {
  const d = new Date(date); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`
}
export const minutesOf = task => Math.max(0, Number(task.duration) || 0)
export const formatHours = mins => `${Math.floor(mins/60)}س ${mins%60 ? `${mins%60}د` : ''}`.trim()
export const completedLessons = lessons => Object.values(lessons || {}).flat().filter(x => x.status === 'done').length
export const totalLessons = lessons => Object.values(lessons || {}).flat().length
export function streakFromSessions(sessions) {
  const days = new Set((sessions || []).filter(s => s.minutes > 0).map(s => s.date))
  let streak = 0, d = new Date()
  if (!days.has(dateKey(d))) d.setDate(d.getDate()-1)
  while (days.has(dateKey(d))) { streak++; d.setDate(d.getDate()-1) }
  return streak
}
export function taskMinutesForDate(tasks, date) {
  return tasks.filter(t => t.date === date && t.completed).reduce((n,t) => n + minutesOf(t), 0)
}