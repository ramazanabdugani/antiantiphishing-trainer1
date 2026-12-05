import Hero from './Hero.jsx'
import { PAGES } from '../data.js'

export default function Home({ total, onGo }) {
  return (
    <>
      <Hero total={total} onGo={onGo} />
      <section className="wrap sec">
        <p className="lab">Начните здесь</p>
        <h2>Проверяйте. Учитесь. Защищайтесь.</h2>
        <div className="mods">
          {PAGES.filter(([id]) => id !== 'home').map(([id, title, description], index) => (
            <button className="mod" key={id} onClick={() => onGo(id)}>
              <i>{String(index + 1).padStart(2, '0')}</i>
              <b>{title}</b>
              <small>{description}</small>
            </button>
          ))}
        </div>
      </section>
    </>
  )
}
