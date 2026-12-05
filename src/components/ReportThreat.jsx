import { useState } from 'react'
import { REPORT_TYPES } from '../data.js'

export default function ReportThreat({ onSubmit }) {
  const [type, setType] = useState('link')
  const [value, setValue] = useState('')
  const [details, setDetails] = useState('')
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  function submit(event) {
    event.preventDefault()
    const reportedValue = value.trim()
    if (!reportedValue) {
      setError('Добавьте адрес, номер или краткое описание угрозы.')
      return
    }
    onSubmit({
      id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
      type,
      value: reportedValue,
      details: details.trim(),
      status: 'new',
      createdAt: new Date().toISOString(),
    })
    setValue('')
    setDetails('')
    setError('')
    setSent(true)
  }

  return (
    <div className="box">
      <p className="muted">Это демонстрационная форма: запись останется только в памяти этой страницы и никуда не отправится.</p>
      <form onSubmit={submit}>
        <label htmlFor="report-type">Тип угрозы</label>
        <select id="report-type" value={type} onChange={(event) => setType(event.target.value)}>
          {Object.entries(REPORT_TYPES).map(([id, title]) => <option key={id} value={id}>{title}</option>)}
        </select>
        <label htmlFor="report-value">Адрес, номер или краткое описание</label>
        <input id="report-value" value={value} maxLength="300" required onChange={(event) => { setValue(event.target.value); setSent(false); setError('') }} />
        <label htmlFor="report-details">Дополнительные детали (необязательно)</label>
        <textarea id="report-details" rows="4" maxLength="1000" value={details} onChange={(event) => setDetails(event.target.value)} />
        <button className="btn" type="submit">Добавить в демо-список</button>
      </form>
      {error && <p className="error" role="alert">{error}</p>}
      {sent && <p className="done" role="status">Запись добавлена в локальный демо-список.</p>}
    </div>
  )
}
