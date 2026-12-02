import { NavLink } from 'react-router-dom'
import { Activity, Award, BookOpen, CalendarDays, ClipboardList, LayoutDashboard, Settings, X } from 'lucide-react'
const links = [
  ['/', 'لوحة التحكم', LayoutDashboard],
  ['/schedule', 'الجدول الدراسي', CalendarDays],
  ['/subjects', 'المواد والدروس', BookOpen],
  ['/exams', 'الاختبارات والنتائج', ClipboardList],
  ['/achievements', 'الإنجازات', Award],
  ['/settings', 'الإعدادات والنسخ الاحتياطي', Settings]
]
export default function Sidebar({ open, onClose }) {
  return <><div className={`scrim ${open?'show':''}`} onClick={onClose}/><aside className={`sidebar ${open?'open':''}`}>
    <div className="brand"><div className="brand-mark"><img src="/logo.svg" alt="شعار رحلتي إلى الطب"/></div><div><b>رحلتي إلى الطب</b><small>خطوة أقرب لحلمك</small></div><button className="icon-btn close-menu" onClick={onClose}><X/></button></div>
    <div className="side-label">مساحة المذاكرة</div>
    <nav>{links.map(([to,label,Icon])=><NavLink key={to} to={to} end={to==='/'} onClick={onClose} className={({isActive})=>isActive?'nav-link active':'nav-link'}><Icon size={19}/><span>{label}</span></NavLink>)}</nav>
    <div className="sidebar-bottom"><div className="focus-card"><div className="focus-icon"><Activity size={18}/></div><b>كل يوم يصنع فرقًا</b><p>الاستمرارية أهم من المثالية. ابدأ بخطوة صغيرة اليوم.</p></div><small>الإصدار 1.0 · يعمل محليًا</small></div>
  </aside></>
}