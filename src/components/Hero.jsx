export default function Hero({ total, onGo }) {
  const stats = [[String(total).padStart(2, '0'), 'сценариев'], ['06', 'каналов атак'], ['03', 'уровня сложности']]
  return (
    <section className="hero">
      <div className="wrap herogrid">
        <div>
          <p className="lab">● Интерактивная лаборатория</p>
          <h1>Распознай <em>фишинг.</em> <span>До клика.</span></h1>
          <p className="lead">Разбирайте письма, SMS и чаты, замечайте уловки и проверяйте себя в безопасной среде.</p>
          <button className="btn" onClick={() => onGo('trainer')}>К тренировке</button> <button className="btn ghost" onClick={() => onGo('learn')}>Обучение</button>
        </div>
        <div className="scan" aria-hidden="true">
          <div className="scanbar lab">scanner / sandbox</div>
          <svg viewBox="0 0 200 200">
            <g fill="none" stroke="var(--accent)" strokeOpacity=".5">
              <circle cx="100" cy="100" r="30" /><circle cx="100" cy="100" r="60" /><circle cx="100" cy="100" r="90" />
              <path d="M10 100H190M100 10V190" />
            </g>
            <g className="sweep"><path d="M100 100L100 10A90 90 0 0 1 150 24Z" fill="var(--accent)" opacity=".3" /></g>
            <circle cx="70" cy="60" r="3" fill="var(--accent)" /><circle cx="140" cy="130" r="3" fill="var(--accent)" />
          </svg>
          <ul className="scanrows lab"><li>Отправитель <b>домен</b></li><li>Ссылки <b>адрес назначения</b></li><li>Содержание <b>контекст</b></li></ul>
        </div>
      </div>
      <div className="wrap stats">
        {stats.map(([n, t]) => (<div key={t}><b>{n}<i>.</i></b><span>{t}</span></div>))}
      </div>
    </section>
  )
}
