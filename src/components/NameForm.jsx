import { useState } from 'react'

export default function NameForm({ onSubmit }) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')

  function validate(v) {
    const t = v.trim()
    if (t.length < 2) return 'Введите минимум 2 символа.'
    if (t.length > 20) return 'Не больше 20 символов.'
    if (!/^[A-Za-zА-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі\s-]+$/.test(t)) return 'Только буквы, пробел и дефис.'
    return ''
  }

  function handleSubmit(e) {
    e.preventDefault()
    const msg = validate(value)
    setError(msg)
    if (!msg) onSubmit(value.trim())
  }

  return (
    <form className="nameform" onSubmit={handleSubmit} noValidate>
      <label htmlFor="name">Подпишите результат своим именем</label>
      <div className="row">
        <input id="name" value={value} placeholder="Например, Айдана" aria-invalid={!!error}
          onChange={(e) => { setValue(e.target.value); if (error) setError(validate(e.target.value)) }} />
        <button className="btn" type="submit">Сохранить имя</button>
      </div>
      {error && <p className="error" role="alert">{error}</p>}
    </form>
  )
}
