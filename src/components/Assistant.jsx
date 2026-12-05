import { useState } from 'react'

function answerQuestion(question) {
  if (/код|парол|cvv|кар[тт]/i.test(question)) {
    return 'Не сообщайте коды подтверждения, пароли, CVV/CVC и полные данные карты по звонку или в переписке. Если уже сообщили — свяжитесь с банком по номеру на карте и смените пароль на официальном сайте.'
  }
  if (/ссылк|сайт|домен|qr/i.test(question)) {
    return 'Не открывайте ссылку из подозрительного сообщения. Сверьте домен посимвольно и зайдите на сервис через официальное приложение или сохранённую закладку. QR-код тоже может вести на поддельный сайт.'
  }
  if (/письм|sms|сообщен|мошенн|фишинг/i.test(question)) {
    return 'Остановитесь и проверьте отправителя по независимому каналу. Срочность, угрозы, неожиданные вложения и просьбы о секрете — тревожные сигналы. Не отвечайте на само подозрительное сообщение.'
  }
  return 'Не торопитесь выполнять просьбу. Проверьте отправителя через официальный канал, не передавайте секретные коды и не вводите пароль по ссылке из сообщения. При сомнении обратитесь в службу поддержки по контактам с официального сайта.'
}

export default function Assistant() {
  const [question, setQuestion] = useState('')
  const [messages, setMessages] = useState([])

  function submit(event) {
    event.preventDefault()
    const text = question.trim()
    if (!text) return
    setMessages((items) => [...items, { question: text, answer: answerQuestion(text) }])
    setQuestion('')
  }

  return (
    <div className="box">
      <p className="muted">Учебный помощник отвечает по локальным правилам. Не вводите в чат пароли, коды или личные данные.</p>
      <div className="chat" aria-live="polite">
        {messages.map((item, index) => (
          <div key={`${index}-${item.question}`}>
            <p className="bubble me">{item.question}</p>
            <p className="bubble bot">{item.answer}</p>
          </div>
        ))}
        {messages.length === 0 && <p className="bubble bot">Опишите ситуацию без персональных данных — подскажу безопасный следующий шаг.</p>}
      </div>
      <form onSubmit={submit}>
        <label htmlFor="assistant-question">Ваш вопрос</label>
        <textarea id="assistant-question" rows="3" maxLength="1000" value={question} onChange={(event) => setQuestion(event.target.value)} />
        <button className="btn" type="submit">Спросить</button>
      </form>
    </div>
  )
}
