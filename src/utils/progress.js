export function calcProgress({ history, linkCount, msgCount, reports }) {
  const correct = history.filter((item) => item.correct).length
  const answered = history.length
  const points = correct * 10 + linkCount * 2 + msgCount * 2 + reports.length
  const level = points >= 200 ? 'Эксперт' : points >= 80 ? 'Практик' : points >= 20 ? 'Ученик' : 'Новичок'

  return {
    points,
    level,
    correct,
    answered,
    accuracy: answered ? Math.round((correct / answered) * 100) : 0,
  }
}
