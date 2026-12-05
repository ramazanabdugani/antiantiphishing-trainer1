import { useState } from 'react'

const RULES = [
  ['Срочность или угроза', /срочно|немедленно|последн.{0,12}предупреждени|заблокир|через\s+\d+\s*(час|минут)/i],
  ['Запрос личных или платёжных данных', /парол|код из sms|cvv|cvc|номер карты|данные карты|подтвердите аккаунт/i],
  ['Ссылка или вложение', /https?:\/\/|www\.|вложени|файл|скачайте|перейдите по ссылке/i],
  ['Неожиданный выигрыш, возврат или подарок', /выигр|подар|возврат средств|приз|бонус/i],
]

export default function MessageAnalyzer({ onAnalyze }) {
  const [text, setText] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  function analyze(event) {
    event.preventDefault()
    const clean = text.trim()
    if (clean.length < 10) {
      setError('Добавьте сообщение длиной хотя бы 10 символов.')
      setResult(null)
      return
    }
    const findings = RULES.filter(([, pattern]) => pattern.test(clean)).map(([label]) => label)
    setError('')
    setResult(findings)
    onAnalyze()
  }

  return (
    <div className="box">
      <p className="muted">Проверка выполняется по простым локальным признакам. Не вставляйте сюда пароли, коды или другие секреты.</p>
      <form onSubmit={analyze}>
        <label htmlFor="message-check">Текст подозрительного сообщения</label>
        <textarea id="message-check" rows="6" maxLength="4000" value={text} onChange={(event) => setText(event.target.value)} placeholder="Вставьте текст без персональных данных" />
        <button className="btn" type="submit">Проанализировать</button>
      </form>
      {error && <p className="error" role="alert">{error}</p>}
      {result && (
        <div className={`result risk ${result.length > 1 ? 'high' : result.length ? 'mid' : 'low'}`} role="status">
          <h3>{result.length > 1 ? 'Обнаружено несколько тревожных признаков' : result.length ? 'Есть повод проверить сообщение' : 'Совпадений с простыми правилами нет'}</h3>
          {result.length
            ? <ul>{result.map((item) => <li key={item}>{item}</li>)}</ul>
            : <p>Это не подтверждает подлинность. Проверяйте отправителя независимым способом.</p>}
          <p className="muted">Текст не отправлялся на сервер; автоматический анализ может ошибаться.</p>
        </div>
      )}
    </div>
  )
}
