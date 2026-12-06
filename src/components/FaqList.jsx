import FaqItem from './FaqItem'

// Optional shortcuts move focus between the currently displayed question buttons.
function moveFocus(event) {
  if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return
  const buttons = Array.from(event.currentTarget.querySelectorAll('button[aria-controls]'))
  const position = buttons.indexOf(event.target)
  if (position === -1) return

  event.preventDefault()
  let next = position
  if (event.key === 'ArrowDown') next = (position + 1) % buttons.length
  if (event.key === 'ArrowUp') next = (position - 1 + buttons.length) % buttons.length
  if (event.key === 'Home') next = 0
  if (event.key === 'End') next = buttons.length - 1
  buttons[next].focus()
}

export default function FaqList({ results, openIds, onToggle }) {
  const categories = [...new Set(results.map(faq => faq.category))]

  return (
    <section className="question-index" aria-labelledby="questions-title">
      <div className="index-heading">
        <h2 id="questions-title">Question index</h2>
        <span className="result-count" role="status">
          {results.length} {results.length === 1 ? 'question' : 'questions'}
        </span>
      </div>
      {results.length === 0 && (
        <div className="empty"><h3>No matching questions</h3><p>Try another word or clear the search field.</p></div>
      )}
      <div onKeyDown={moveFocus}>
        {categories.map(category => (
          <section className="category" key={category}>
            <h3>{category}</h3>
            {results.filter(faq => faq.category === category).map(faq => (
              <FaqItem key={faq.id} faq={faq} isOpen={openIds.includes(faq.id)} onToggle={onToggle} />
            ))}
          </section>
        ))}
      </div>
    </section>
  )
}
