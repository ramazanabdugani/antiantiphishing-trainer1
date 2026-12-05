import { CHANNELS } from '../data.js'

export default function Stats({ scenarios, history, linkCount, msgCount, reports, progress }) {
  const channelCounts = Object.keys(CHANNELS).map((id) => ({
    id,
    label: CHANNELS[id],
    count: history.filter((item) => item.ch === id).length,
  }))
  const maxCount = Math.max(1, ...channelCounts.map((item) => item.count))

  return (
    <div className="box">
      <div className="stats">
        <div><b>{progress.points}<i>.</i></b><span>баллов</span></div>
        <div><b>{progress.accuracy}<i>%</i></b><span>точность ответов</span></div>
        <div><b>{history.length}<i>.</i></b><span>ответов</span></div>
      </div>
      <p>Уровень: <b>{progress.level}</b></p>
      <p className="muted">В базе: {scenarios.length} сценариев · Проверок ссылок: {linkCount} · Анализов сообщений: {msgCount} · Демо-жалоб: {reports.length}</p>
      <h3 className="lab">Ответы по каналам</h3>
      {channelCounts.map((item) => (
        <div className="hbar" key={item.id}>
          <span>{item.label}</span>
          <div><i style={{ width: `${(item.count / maxCount) * 100}%` }} /></div>
          <b>{item.count}</b>
        </div>
      ))}
      <p className="muted">Статистика хранится только до закрытия или перезагрузки страницы.</p>
    </div>
  )
}
