import { useState } from 'react'
import { COLLECTIONS, CHANNELS, LEVELS } from '../data.js'

export default function Settings({ scenarios, onStart, message }) {
  const [cfg, setCfg] = useState({ collection: 'all', mode: 'train', level: 'all', channel: 'all' })
  const set = (k, v) => setCfg({ ...cfg, [k]: v })

  return (
    <>
      <div className="box">
        <h3 className="lab">Подборки сценариев</h3>
        <div className="cols">
          {COLLECTIONS.map((c) => (
            <button key={c.id} className={'col' + (cfg.collection === c.id ? ' on' : '')} onClick={() => set('collection', c.id)}>
              <b>{c.name}</b><em>{String(scenarios.filter(c.test).length).padStart(2, '0')}</em><small>{c.note}</small>
            </button>
          ))}
        </div>
      </div>
      <div className="box">
        <h3 className="lab">Настройки новой сессии</h3>
        <div className="fields">
          <label>Режим
            <select value={cfg.mode} onChange={(e) => set('mode', e.target.value)}>
              <option value="train">Тренировка</option><option value="exam">Экзамен</option>
            </select>
          </label>
          <label>Сложность
            <select value={cfg.level} onChange={(e) => set('level', e.target.value)}>
              <option value="all">Все уровни</option>
              {LEVELS.map((l, i) => <option key={l} value={i}>{l}</option>)}
            </select>
          </label>
          <label>Канал
            <select value={cfg.channel} onChange={(e) => set('channel', e.target.value)}>
              <option value="all">Все каналы</option>
              {Object.entries(CHANNELS).map(([id, l]) => <option key={id} value={id}>{l}</option>)}
            </select>
          </label>
          <button className="btn" onClick={() => onStart(cfg)}>Новая сессия</button>
        </div>
        <p className="muted">{cfg.mode === 'train' ? 'Разбор доступен после каждого ответа.' : 'Экзамен без подсказок: разбор появится в конце.'}</p>
        {message && <p className="error" role="alert">{message}</p>}
      </div>
    </>
  )
}
