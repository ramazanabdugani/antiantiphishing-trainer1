import { useState } from 'react'
import { KNOWN_SEED, REPORT_TYPES } from '../data.js'

export default function Admin({ reports, onStatus, onAddArticle }) {
  const [title, setTitle] = useState('')
  const [text, setText] = useState('')
  const [added, setAdded] = useState(false)
  const [error, setError] = useState('')

  function addArticle(event) {
    event.preventDefault()
    const cleanTitle = title.trim()
    const cleanText = text.trim()
    if (!cleanTitle || !cleanText) {
      setError('Заполните заголовок и текст материала.')
      return
    }
    onAddArticle({ id: `custom-${Date.now().toString(36)}`, title: cleanTitle, text: cleanText })
    setTitle('')
    setText('')
    setError('')
    setAdded(true)
  }

  return (
    <div className="box">
      <p className="muted">Демонстрационная панель без авторизации и серверной базы. Изменения не сохраняются после перезагрузки.</p>
      <h3 className="lab">Образцы индикаторов</h3>
      <ul>{KNOWN_SEED.map((item) => <li key={item.id}>{item.type}: <code>{item.value}</code></li>)}</ul>
      <h3 className="lab">Локальные сообщения об угрозах ({reports.length})</h3>
      {reports.length === 0 && <p className="muted">Пока нет сообщений.</p>}
      {reports.map((report) => (
        <article className="adm" key={report.id}>
          <p><b>{REPORT_TYPES[report.type] || report.type}:</b> {report.value}</p>
          {report.details && <p>{report.details}</p>}
          <label htmlFor={`status-${report.id}`}>Статус</label>
          <select id={`status-${report.id}`} value={report.status} onChange={(event) => onStatus(report.id, event.target.value)}>
            <option value="new">Новая</option>
            <option value="review">Проверяется</option>
            <option value="done">Обработана</option>
          </select>
        </article>
      ))}
      <h3 className="lab">Добавить учебный материал</h3>
      <form onSubmit={addArticle}>
        <label htmlFor="article-title">Заголовок</label>
        <input id="article-title" value={title} maxLength="100" onChange={(event) => { setTitle(event.target.value); setAdded(false); setError('') }} />
        <label htmlFor="article-text">Текст</label>
        <textarea id="article-text" rows="4" maxLength="2000" value={text} onChange={(event) => { setText(event.target.value); setAdded(false); setError('') }} />
        <button className="btn" type="submit">Добавить материал</button>
      </form>
      {error && <p className="error" role="alert">{error}</p>}
      {added && <p className="done" role="status">Материал добавлен в текущую сессию.</p>}
    </div>
  )
}
