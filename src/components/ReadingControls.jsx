export default function ReadingControls({ singleOpen, onModeChange, onExpand, onCollapse, hasResults }) {
  return (
    <aside className="reading-controls" aria-labelledby="reading-title">
      <h2 id="reading-title">Reading options</h2>
      <label className="mode">
        <input type="checkbox" checked={singleOpen}
          onChange={event => onModeChange(event.target.checked)}
          onKeyDown={event => {
            // Space is native. Also allow Enter to switch the checkbox.
            if (event.key === 'Enter') {
              event.preventDefault()
              onModeChange(!singleOpen)
            }
          }} />
        One answer at a time
      </label>
      <p>Expand all opens the questions in your current results.</p>
      <div className="bulk-actions">
        <button type="button" onClick={onExpand} disabled={!hasResults}>Expand all</button>
        <button type="button" onClick={onCollapse} disabled={!hasResults}>Collapse all</button>
      </div>
    </aside>
  )
}
