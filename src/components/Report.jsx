import NameForm from './NameForm.jsx'
import { CHANNELS, REC } from '../data.js'

export default function Report({ session, name, onName }) {
  const done = session ? session.list.filter((s) => s.id in session.answers) : []
  if (done.length === 0) return <p className="state">Результатов пока нет. Пройдите сессию в тренажёре.</p>

  const wrong = done.filter((s) => session.answers[s.id] !== s.ph)
  const pct = Math.round(((done.length - wrong.length) / done.length) * 100)
  const level = pct >= 90 ? 'Эксперт' : pct >= 60 ? 'Уверенный пользователь' : 'Новичок'
  const chans = [...new Set(wrong.map((s) => s.ch))]
  const finished = done.length === session.list.length

  return (
    <div className="box rep">
      <p className="big">{pct}<i>%</i></p>
      <p className="muted">{name ? name + ': ' : ''}{done.length - wrong.length} из {done.length} верно · уровень «{level}»{finished ? '' : ' (сессия не завершена)'}</p>
      {session.mode === 'exam' && !finished ? (
        <p>Разбор ошибок появится после завершения экзамена.</p>
      ) : wrong.length === 0 ? (
        <p>Ошибок нет. Попробуйте более сложный уровень.</p>
      ) : (
        <>
          <h3 className="lab">Разбор ошибок</h3>
          <ul>{wrong.map((s) => <li key={s.id}><b>{CHANNELS[s.ch]}, {s.from.split('<')[0]}:</b> {s.act}</li>)}</ul>
          <h3 className="lab">Рекомендации</h3>
          <ul>{chans.map((c) => <li key={c}>{REC[c]}</li>)}</ul>
        </>
      )}
      <NameForm onSubmit={onName} />
    </div>
  )
}
