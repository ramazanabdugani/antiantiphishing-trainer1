export default function Learn({ articles }) {
  return (
    <div className="box">
      <p className="muted">Короткие материалы о типичных способах обмана и безопасных действиях.</p>
      {articles.map((article) => (
        <details className="acc" key={article.id}>
          <summary><b>{article.title}</b></summary>
          <p>{article.text}</p>
        </details>
      ))}
    </div>
  )
}
