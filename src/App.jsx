import { useState } from 'react'
import HelpHeader from './components/HelpHeader'
import ReadingControls from './components/ReadingControls'
import FaqList from './components/FaqList'
import { faqs } from './data/faqs'
import './App.css'

export default function App() {
  const [query, setQuery] = useState('')
  const [singleOpen, setSingleOpen] = useState(true)
  const [openIds, setOpenIds] = useState([])
  const [notice, setNotice] = useState('')

  const term = query.trim().toLowerCase()
  const results = faqs.filter(faq =>
    faq.question.toLowerCase().includes(term) || faq.answer.toLowerCase().includes(term)
  )

  function toggleQuestion(id) {
    setNotice('')
    setOpenIds(previous => {
      if (previous.includes(id)) return previous.filter(openId => openId !== id)
      if (singleOpen) return [id]
      return [...previous, id]
    })
  }

  function changeMode(checked) {
    setSingleOpen(checked)
    setNotice('')
    if (checked) {
      // Keep the first visible open question in reading order, if there is one.
      const first = results.find(faq => openIds.includes(faq.id))
      setOpenIds(first ? [first.id] : [])
    }
  }

  function expandAll() {
    const visibleIds = results.map(faq => faq.id)
    if (singleOpen && visibleIds.length === 1) {
      setOpenIds(visibleIds)
      return
    }
    if (singleOpen && visibleIds.length > 1) {
      setSingleOpen(false)
      setNotice('Multiple answers can now stay open.')
    }
    setOpenIds(previous => [...new Set([...previous, ...visibleIds])])
  }

  function collapseAll() {
    const visibleIds = results.map(faq => faq.id)
    setOpenIds(previous => previous.filter(id => !visibleIds.includes(id)))
    setNotice('')
  }

  function search(value) {
    setQuery(value)
    setNotice('')
  }

  return (
    <>
      <HelpHeader query={query} onSearch={search} />
      <main className="wrap layout">
        <ReadingControls singleOpen={singleOpen} onModeChange={changeMode}
          onExpand={expandAll} onCollapse={collapseAll} hasResults={results.length > 0} />
        <FaqList results={results} openIds={openIds} onToggle={toggleQuestion} />
      </main>
      <span className="sr-only" role="status">{notice}</span>
      <footer className="wrap footer">PolicyFAQ <span>Sample health insurance help page</span></footer>
    </>
  )
}
