import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, HeartPulse } from 'lucide-react'
import Sidebar from './Sidebar'
import { useAppState } from '../hooks/useAppState'

const hourlyQuotes = [
  'كل ساعة مذاكرة تقرّبك خطوة من سماعة الطبيب.',
  'مش لازم تكون الأسرع؛ المهم تفضل مكمل.',
  'الطب حلم كبير، وكل إنجاز صغير بيبني طريقه.',
  'افهم النهارده، واثق في نفسك بكرة.',
  'تعب المذاكرة مؤقت، وأثر العلم بيفضل.',
  'ابدأ باللي تقدر عليه، وهتتفاجئ باللي تقدر توصله.',
  'كل سؤال بتحله بيقوّي أساسك كطبيب المستقبل.',
  'الاستمرار وقت الزحمة هو اللي بيصنع الفرق.',
  'خليك فخور بكل صفحة خلصتها وكل فكرة فهمتها.',
  'مش مطلوب الكمال؛ مطلوب خطوة ثابتة كل يوم.',
  'أنت بتبني علمك من دلوقتي، مش مستني يوم الكلية.',
  'التركيز في ساعة واحدة أحسن من ساعات من غير هدف.',
  'خد نفس، رتّب أفكارك، وارجع لهدفك.',
  'كل مرة بتحاول فيها تاني، أنت بتتقدم.',
  'طريق الطب طويل، فخليه خطوات صغيرة وواضحة.',
  'ذاكر عشان تفهم وتتعلم، والنتيجة هتيجي مع السعي.',
  'الإنجاز مش إنك تخلص كل حاجة مرة واحدة؛ الإنجاز إنك تبدأ.',
  'خلي حلمك سبب للاستمرار، مش سبب للضغط على نفسك.',
  'مستقبلك بيتبني بعاداتك الصغيرة النهارده.',
  'حتى لو اليوم مش مثالي، تقدر تنقذ منه خطوة مفيدة.',
  'اسأل، افهم، جرّب، وصحّح؛ دي طريقة التعلّم الحقيقي.',
  'الراحة جزء من الخطة، مش عكس النجاح.',
  'كل درس بتتقنه بيقربك من هدفك.',
  'افتكر حلمك، واشتغل عليه بهدوء وثبات.'
]
function randomQuote(previous = '') {
  const choices = hourlyQuotes.filter(item => item !== previous)
  return choices[Math.floor(Math.random() * choices.length)]
}

export default function Layout({ children }) {
  const [open,setOpen]=useState(false)
  const [quote,setQuote]=useState(() => randomQuote())
  const {state,update}=useAppState()
  useEffect(() => {
    const timer = window.setInterval(() => setQuote(previous => randomQuote(previous)), 5 * 60 * 1000)
    return () => window.clearInterval(timer)
  }, [])
  return <div className={state.settings.dark?'app-shell dark':'app-shell'} dir="rtl">
    <Sidebar open={open} onClose={()=>setOpen(false)}/>
    <main className="main-area">
      <header className="topbar">
        <button className="icon-btn menu-btn" onClick={()=>setOpen(true)}><Menu/></button>
        <div className="breadcrumb">مساحة التعلم <span>/</span> <b>رحلتي إلى الطب</b></div>
        <div className="top-actions"><span className="today-label">{new Intl.DateTimeFormat('ar-EG',{weekday:'long',day:'numeric',month:'long'}).format(new Date())}</span><button className="icon-btn" title="تبديل المظهر" onClick={()=>update(p=>({...p,settings:{...p.settings,dark:!p.settings.dark}}))}>{state.settings.dark?<Sun size={19}/>:<Moon size={19}/>}</button></div>
      </header>
      <div className="hourly-motivation" role="status" aria-live="polite"><span className="motivation-icon"><HeartPulse size={18}/></span><span><small>رسالة كل 5 دقائق</small><b>{quote}</b></span><i>✦</i></div>
      <div className="page-content">{children}</div>
    </main>
  </div>
}
