export default function FaqItem({ faq, isOpen, onToggle }) {
  const panelId = 'answer-' + faq.id

  return (
    <div className="faq-item">
      <h4>
        <button type="button" className="question" aria-expanded={isOpen}
          aria-controls={panelId} onClick={() => onToggle(faq.id)}>
          {faq.question}
          <span className="toggle-sign" aria-hidden="true">{isOpen ? '−' : '+'}</span>
        </button>
      </h4>
      {/* The same boolean sets the button state and the answer visibility. */}
      <div id={panelId} className="answer" hidden={!isOpen}>
        <p>{faq.answer}</p>
      </div>
    </div>
  )
}
