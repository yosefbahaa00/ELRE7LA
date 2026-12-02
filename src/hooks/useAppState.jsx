import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { loadState, saveState } from '../utils/storage'
const Ctx = createContext(null)
export function AppStateProvider({ children }) {
  const [state, setState] = useState(loadState)
  useEffect(() => { saveState(state) }, [state])
  const api = useMemo(() => ({
    state,
    update: fn => setState(prev => typeof fn === 'function' ? fn(prev) : ({ ...prev, ...fn })),
    addTask: task => setState(p => ({ ...p, tasks: [...p.tasks, { ...task, id: crypto.randomUUID(), completed: false, createdAt: Date.now() }] })),
    patchTask: (id, patch) => setState(p => ({ ...p, tasks: p.tasks.map(t => t.id === id ? { ...t, ...patch } : t) })),
    removeTask: id => setState(p => ({ ...p, tasks: p.tasks.filter(t => t.id !== id) })),
    addLesson: (subjectId, lesson) => setState(p => ({ ...p, lessons: { ...p.lessons, [subjectId]: [...(p.lessons[subjectId] || []), { ...lesson, id: crypto.randomUUID(), status: 'todo', mastery: 0, checks: { explanation: false, review: false, textbook: false, assessments: false }, errors: '', notes: '' }] } })),
    patchLesson: (subjectId, id, patch) => setState(p => ({ ...p, lessons: { ...p.lessons, [subjectId]: p.lessons[subjectId].map(l => l.id === id ? { ...l, ...patch } : l) } })),
    removeLesson: (subjectId, id) => setState(p => ({ ...p, lessons: { ...p.lessons, [subjectId]: p.lessons[subjectId].filter(l => l.id !== id) } })),
    addExam: exam => setState(p => ({ ...p, exams: [...p.exams, { ...exam, id: crypto.randomUUID() }] })),
    removeExam: id => setState(p => ({ ...p, exams: p.exams.filter(e => e.id !== id) }))
  }), [state])
  return <Ctx.Provider value={api}>{children}</Ctx.Provider>
}
export const useAppState = () => useContext(Ctx)