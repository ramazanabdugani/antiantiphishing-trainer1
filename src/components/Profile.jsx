import { useEffect, useState } from 'react'

export default function Profile({ name, onName, progress }) {
  const [value, setValue] = useState(name)
  const [error, setError] = useState('')

  useEffect(() => setValue(name), [name])

  function submit(event) {
    event.preventDefault()
    const clean = value.trim()
    if (clean.length < 2 || clean.length > 30) {
      setError('Имя должно содержать от 2 до 30 символов.')
      return
    }
    setError('')
    onName(clean)
  }

  return (
    <div className="box">
      <form onSubmit={submit} className="nameform">
        <label htmlFor="profile-name">Имя для сертификата</label>
        <div className="row">
          <input id="profile-name" value={value} maxLength="30" onChange={(event) => setValue(event.target.value)} />
          <button className="btn" type="submit">Сохранить</button>
        </div>
        {error && <p className="error" role="alert">{error}</p>}
      </form>
      <p>Уровень: <b>{progress.level}</b> · Баллы: <b>{progress.points}</b> · Точность: <b>{progress.accuracy}%</b></p>
      <div className="cert">
        <p className="lab">Сертификат участника</p>
        <h2>Антифишинг PRO</h2>
        <p>Подтверждает прохождение учебного тренажёра</p>
        <p className="big small">{progress.points}<i> баллов</i></p>
        <p>{name || 'Участник'}</p>
        <button className="btn noprint" onClick={() => window.print()}>Распечатать</button>
      </div>
      <p className="muted">Профиль и прогресс существуют только в этой вкладке.</p>
    </div>
  )
}
