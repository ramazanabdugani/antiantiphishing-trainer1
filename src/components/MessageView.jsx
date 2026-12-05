import { CHANNELS, LEVELS } from '../data.js'

export default function MessageView({ s, answer, reveal, mode, onAnswer, onNext, hasNext }) {
  const answered = answer !== undefined
  const ok = answer === s.ph
  return (
    <article className="box msg">
      <div className="msgbar lab"><span>Учебное сообщение · {CHANNELS[s.ch]}</span><span>{LEVELS[s.lvl]} · {s.time}</span></div>
      <div className="msgbody">
        <p><b>От:</b> {s.from}</p>
        {s.subj && <p><b>Тема:</b> {s.subj}</p>}
        <p className="text">{s.body}</p>
        {s.btn && <span className="fake">{s.btn}</span>}
        <small>Учебная симуляция. Ссылки неактивны.</small>
      </div>
      {!answered ? (
        <div className="ask">
          <p>Как вы оцениваете это сообщение?</p>
          <button className="btn bad" onClick={() => onAnswer(true)}>Это фишинг</button>{' '}
          <button className="btn" onClick={() => onAnswer(false)}>Это настоящее</button>
        </div>
      ) : (
        <div className={'ask ' + (reveal ? (ok ? 'good' : 'wrong') : '')} role="status">
          {reveal ? (
            <>
              <h4>{ok ? 'Верно' : 'Неверно'}: {s.ph ? 'это фишинг' : 'это настоящее сообщение'}</h4>
              <p className="lab">Признаки</p>
              <ul>{s.signs.map((t) => <li key={t}>{t}</li>)}</ul>
              <p><b>Что делать:</b> {s.act}</p>
            </>
          ) : <p>Ответ принят. Разбор будет после завершения экзамена.</p>}
          {hasNext && <button className="btn" onClick={onNext}>Следующее</button>}
        </div>
      )}
    </article>
  )
}
