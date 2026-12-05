import { useEffect, useState } from 'react'
import Home from './components/Home.jsx'
import Learn from './components/Learn.jsx'
import Settings from './components/Settings.jsx'
import Trainer from './components/Trainer.jsx'
import Report from './components/Report.jsx'
import LinkScanner from './components/LinkScanner.jsx'
import MessageAnalyzer from './components/MessageAnalyzer.jsx'
import Assistant from './components/Assistant.jsx'
import ReportThreat from './components/ReportThreat.jsx'
import Stats from './components/Stats.jsx'
import Profile from './components/Profile.jsx'
import Guide from './components/Guide.jsx'
import Admin from './components/Admin.jsx'
import { COLLECTIONS, PAGES, ARTICLES } from './data.js'
import { calcProgress } from './utils/progress.js'

const THEMES = ['lime', 'green']

export default function App() {
  // --- данные сценариев (fetch) ---
  const [scenarios, setScenarios] = useState([])
  const [status, setStatus] = useState('loading') // loading | error | empty | ok
  const [attempt, setAttempt] = useState(0)
  // --- интерфейс ---
  const [page, setPage] = useState('home')
  const [theme, setTheme] = useState('lime')
  // --- тренажёр ---
  const [session, setSession] = useState(null)
  const [message, setMessage] = useState('')
  // --- общий прогресс пользователя (живёт, пока открыта страница) ---
  const [name, setName] = useState('')
  const [history, setHistory] = useState([])
  const [linkCount, setLinkCount] = useState(0)
  const [msgCount, setMsgCount] = useState(0)
  const [reports, setReports] = useState([])
  const [articles, setArticles] = useState(ARTICLES)

  useEffect(() => {
    setStatus('loading')
    fetch(`${import.meta.env.BASE_URL}scenarios.json`)
      .then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json() })
      .then((d) => { setScenarios(d); setStatus(d.length ? 'ok' : 'empty') })
      .catch(() => setStatus('error'))
  }, [attempt])

  useEffect(() => { document.documentElement.dataset.theme = theme }, [theme])

  function startSession(cfg) {
    const col = COLLECTIONS.find((c) => c.id === cfg.collection)
    const list = scenarios.filter(
      (s) => col.test(s) && (cfg.level === 'all' || String(s.lvl) === cfg.level) && (cfg.channel === 'all' || s.ch === cfg.channel)
    )
    if (!list.length) { setSession(null); setMessage('По этим настройкам заданий нет. Измените фильтры.'); return }
    setMessage('')
    setSession({ list, mode: cfg.mode, index: 0, answers: {} })
    setTimeout(() => document.getElementById('session')?.scrollIntoView({ behavior: 'smooth' }), 50)
  }

  function answer(id, value) {
    setSession((s) => ({ ...s, answers: { ...s.answers, [id]: value } }))
    const sc = scenarios.find((s) => s.id === id)
    setHistory((h) => [...h, { id, ch: sc.ch, correct: value === sc.ph }]) // для статистики и профиля
  }
  const go = (index) => setSession((s) => ({ ...s, index }))
  const nextTheme = () => setTheme(THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length])
  const openPage = (id) => { setPage(id); window.scrollTo({ top: 0 }) }
  const setReportStatus = (id, st) => setReports(reports.map((r) => (r.id === id ? { ...r, status: st } : r)))

  const progress = calcProgress({ history, linkCount, msgCount, reports })

  function trainerView() {
    if (status === 'loading') return <p className="state">Загружаем сценарии…</p>
    if (status === 'error') {
      return (
        <div className="state">
          <p>Не удалось загрузить сценарии. Проверьте подключение.</p>
          <button className="btn" onClick={() => setAttempt(attempt + 1)}>Повторить загрузку</button>
        </div>
      )
    }
    if (status === 'empty') return <p className="state">Сценариев пока нет.</p>
    return (
      <>
        <Settings scenarios={scenarios} onStart={startSession} message={message} />
        {session && <Trainer session={session} onAnswer={answer} onGo={go} />}
        <div id="results" style={{ marginTop: 28 }}>
          <h3 className="lab">Результаты сессии</h3>
          <Report session={session} name={name} onName={setName} />
        </div>
      </>
    )
  }

  const views = {
    learn: <Learn articles={articles} />,
    trainer: trainerView(),
    links: <LinkScanner onCheck={() => setLinkCount((c) => c + 1)} />,
    messages: <MessageAnalyzer onAnalyze={() => setMsgCount((c) => c + 1)} />,
    assistant: <Assistant />,
    report: <ReportThreat onSubmit={(r) => setReports([...reports, r])} />,
    stats: <Stats scenarios={scenarios} history={history} linkCount={linkCount} msgCount={msgCount} reports={reports} progress={progress} />,
    profile: <Profile name={name} onName={setName} progress={progress} />,
    guide: <Guide />,
    admin: <Admin reports={reports} onStatus={setReportStatus} onAddArticle={(a) => setArticles([...articles, a])} />,
  }
  const current = PAGES.find((p) => p[0] === page)

  return (
    <>
      <header className="nav">
        <div className="wrap navin">
          <button className="logo linkbtn" onClick={() => openPage('home')}>АНТИФИШИНГ<span>.</span> <small>PRO</small></button>
          <span className="pts">{progress.level} · {progress.points} б.</span>
          <button className="icon" onClick={nextTheme} aria-label="Сменить цветовую тему">◐</button>
        </div>
        <nav className="menu wrap" aria-label="Разделы сайта">
          {PAGES.map(([id, label], i) => (
            <button key={id} className={page === id ? 'on' : ''} onClick={() => openPage(id)}>
              <i>{String(i + 1).padStart(2, '0')}</i> {label}
            </button>
          ))}
        </nav>
      </header>

      <main>
        {page === 'home' ? (
          <Home total={scenarios.length} onGo={openPage} />
        ) : (
          <section className="wrap sec">
            <h2>[ {current[1]} ]</h2>
            <p className="muted">{current[2]}</p>
            {views[page]}
          </section>
        )}
      </main>
      <footer className="wrap foot">Учебный проект. Все бренды, адреса и данные вымышлены. Ссылки в сценариях неактивны.</footer>
    </>
  )
}
