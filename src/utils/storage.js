import { initialState } from '../data/subjects.js'
import { seededLessons, seededTasks } from '../data/seedPlan.js'
const KEY = 'rahilati-v1'
const PLAN_VERSION = 2

export function loadState() {
  try {
    const saved = localStorage.getItem(KEY)
    if (!saved) {
      return {
        ...structuredClone(initialState),
        lessons: structuredClone(seededLessons),
        tasks: structuredClone(seededTasks),
        planSeedVersion: PLAN_VERSION
      }
    }
    const parsed = JSON.parse(saved)
    const mergedLessons = { ...structuredClone(seededLessons), ...(parsed.lessons || {}) }
    for (const [subjectId, seededList] of Object.entries(seededLessons)) {
      const savedList = Array.isArray(parsed.lessons?.[subjectId]) ? parsed.lessons[subjectId] : []
      const savedIds = new Set(savedList.map(lesson => lesson.id))
      mergedLessons[subjectId] = [...savedList, ...seededList.filter(lesson => !savedIds.has(lesson.id))]
    }
    for (const [subjectId, list] of Object.entries(mergedLessons)) {
      if (!Array.isArray(list) || list.length === 0) mergedLessons[subjectId] = structuredClone(seededLessons[subjectId] || [])
    }
    const oldTasks = Array.isArray(parsed.tasks) ? parsed.tasks : []
    const tasks = parsed.planSeedVersion >= PLAN_VERSION
      ? oldTasks
      : [...oldTasks, ...seededTasks.filter(t => !oldTasks.some(old => old.id === t.id))].map(task => {
          const updatedSeed = seededTasks.find(seed => seed.id === task.id)
          // Replace only the old generic Arabic placeholders; keep completion and user data.
          if (updatedSeed && task.subject === 'arabic' && task.title === 'حل تدريبات كتاب المدرسة والتقييمات') {
            return { ...task, title: updatedSeed.title, duration: updatedSeed.duration }
          }
          return task
        })
    return {
      ...structuredClone(initialState),
      ...parsed,
      tasks,
      lessons: mergedLessons,
      planSeedVersion: PLAN_VERSION,
      settings: { ...initialState.settings, ...(parsed.settings || {}) }
    }
  } catch {
    return {
      ...structuredClone(initialState),
      lessons: structuredClone(seededLessons),
      tasks: structuredClone(seededTasks),
      planSeedVersion: PLAN_VERSION
    }
  }
}
export function saveState(state) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); return true } catch { return false }
}
export function exportState(state) {
  const blob = new Blob([JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), data: state }, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a'); a.href = url; a.download = `rahilati-backup-${new Date().toISOString().slice(0,10)}.json`; a.click()
  URL.revokeObjectURL(url)
}
export async function importState(file) {
  const raw = JSON.parse(await file.text())
  const data = raw.data || raw
  if (!data || typeof data !== 'object' || !Array.isArray(data.tasks) || !data.lessons) throw new Error('ملف النسخة الاحتياطية غير صالح')
  return { ...structuredClone(initialState), ...data, settings: { ...initialState.settings, ...(data.settings || {}) } }
}
