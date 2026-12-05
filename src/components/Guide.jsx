import { SITUATIONS } from '../data.js'

export default function Guide() {
  return (
    <div className="box">
      <p className="muted">Если уже передали данные или деньги, действуйте быстро и свяжитесь с официальными службами.</p>
      {SITUATIONS.map((situation) => (
        <details className="acc" key={situation.id}>
          <summary><b>{situation.title}</b></summary>
          <ol>{situation.steps.map((step) => <li key={step}>{step}</li>)}</ol>
        </details>
      ))}
      <p>Если под угрозой банковская карта — звоните в банк по номеру на карте или с официального сайта.</p>
    </div>
  )
}
