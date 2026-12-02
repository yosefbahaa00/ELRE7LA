import { curriculum } from '../data/curriculum.js'

const pad = n => String(n).padStart(2, '0')
const key = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`
const lesson = (name, index) => ({
  id: `curriculum-${index}-${name.length}`,
  name,
  status: 'todo',
  mastery: 0,
  checks: { explanation: false, review: false, textbook: false, assessments: false },
  errors: '',
  notes: ''
})

export function seedCurriculum(lessons = {}) {
  const next = { ...lessons }
  for (const [subjectId, names] of Object.entries(curriculum)) {
    if (!Array.isArray(next[subjectId]) || next[subjectId].length === 0) {
      next[subjectId] = names.map((name, i) => lesson(name, i))
    }
  }
  return next
}

export function createInitialTasks() {
  const start = new Date(2026, 11, 1)
  const end = new Date(2027, 0, 14)
  const dates = []
  for (const d = new Date(start); d <= end; d.setDate(d.getDate()+1)) {
    if (d.getDay() !== 5) dates.push(new Date(d)) // الجمعة راحة من المذاكرة الذاتية
  }

  const cursors = { physics: 0, arabic: 0, history: 0, arabicNovel: 0, englishNovel: 0 }
  const tasks = []
  dates.forEach((date, dayIndex) => {
    const dateString = key(date)
    const take = (list, cursorKey) => {
      const i = cursors[cursorKey]++
      return list[i] || null
    }
    const physics = take(curriculum.physics, 'physics')
    const arabic = take(curriculum.arabic, 'arabic')
    const history = take(curriculum['national-history'], 'history')
    const novel = dayIndex % 2 === 0
      ? take(curriculum['arabic-novel'], 'arabicNovel')
      : take(curriculum['english-novel'], 'englishNovel')
    const dayTasks = [
      { title: physics ? `فيزياء: ${physics}` : 'فيزياء: مراجعة وحل مسائل على الدروس السابقة', subject: 'physics', duration: 120 },
      { title: arabic ? `عربي: ${arabic}` : 'عربي: مراجعة النصوص والقواعد والتدريب', subject: 'arabic', duration: 90 },
      { title: 'إنجليزي: قراءة وفهم ومفردات وقواعد وتدريبات من كتاب المدرسة والتقييمات', subject: 'english', duration: 90 },
      { title: history ? `تاريخ: ${history}` : 'تاريخ: مراجعة وربط الأحداث وحل أسئلة', subject: 'national-history', duration: 60 },
      { title: novel ? `رواية: ${novel}` : 'روايات: مراجعة الشخصيات والأحداث والأسئلة', subject: dayIndex % 2 === 0 ? 'arabic-novel' : 'english-novel', duration: 60 },
      { title: 'حل أسئلة كتاب المدرسة والتقييمات + تسجيل الأخطاء ومراجعتها', subject: '', duration: 60 }
    ]
    dayTasks.forEach((task, i) => tasks.push({
      ...task,
      id: `plan-${dateString}-${i}`,
      date: dateString,
      kind: i === 5 ? 'review' : 'self',
      completed: false,
      createdAt: new Date(2026, 11, 1).getTime(),
      seeded: true
    }))
  })
  return tasks
}
