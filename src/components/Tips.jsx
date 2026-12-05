import { TIPS } from '../data.js'

export default function Tips() {
  return (
    <div className="tips">
      {TIPS.map(([title, text]) => (
        <div key={title} className="box tip"><h3>{title}</h3><p className="muted">{text}</p></div>
      ))}
    </div>
  )
}
