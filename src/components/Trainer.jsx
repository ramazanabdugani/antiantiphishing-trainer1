import MessageView from './MessageView.jsx'
import { CHANNELS } from '../data.js'

export default function Trainer({ session, onAnswer, onGo }) {
  const { list, index, answers, mode } = session
  const count = list.filter((s) => s.id in answers).length
  const finished = count === list.length
  const s = list[index]

  return (
    <div id="session">
      <p className="lab prog">● {mode === 'train' ? 'Тренировка' : 'Экзамен'} <span>{count} / {list.length} ответов</span></p>
      <div className="bar"><i style={{ width: (count / list.length) * 100 + '%' }} /></div>
      {finished && <p className="done">Сессия завершена. <a href="#results">Смотреть результаты</a></p>}
      <div className="split">
        <aside className="box inbox">
          <h3 className="lab">Входящие <span>{list.length}</span></h3>
          <ul>
            {list.map((m, i) => {
              const a = m.id in answers
              const mark = !a ? '○' : mode === 'train' || finished ? (answers[m.id] === m.ph ? '✓' : '✗') : '●'
              return (
                <li key={m.id}>
                  <button className={i === index ? 'on' : ''} onClick={() => onGo(i)}>
                    <span className="mark">{mark}</span>
                    <span><b>{CHANNELS[m.ch]}</b><small>{m.from.split('<')[0]}</small></span>
                  </button>
                </li>
              )
            })}
          </ul>
        </aside>
        <MessageView
          key={s.id} s={s} answer={answers[s.id]} mode={mode} reveal={mode === 'train' || finished}
          onAnswer={(v) => onAnswer(s.id, v)} onNext={() => onGo(index + 1)} hasNext={index < list.length - 1}
        />
      </div>
    </div>
  )
}
