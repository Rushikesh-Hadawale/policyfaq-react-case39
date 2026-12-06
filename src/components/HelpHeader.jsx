import policyIndex from '../assets/policy-index.webp'

export default function HelpHeader({ query, onSearch }) {
  return (
    <>
      <header className="masthead">
        <div className="wrap masthead-inner">
          <span className="wordmark"><i className="brand-mark" aria-hidden="true" />PolicyFAQ</span>
          <span className="masthead-caption">Health insurance help</span>
        </div>
      </header>
      <section className="hero" aria-labelledby="page-title">
        <div className="hero-copy">
          <p className="eyebrow">Member help centre</p>
          <h1 id="page-title">Your policy questions,<br /><em>answered.</em></h1>
          <p className="hero-intro">Find answers about claims, renewal and coverage.</p>
          <label className="search">
            <span className="magnifier" aria-hidden="true" />
            <span className="sr-only">Search questions and answers</span>
            <input type="search" placeholder="Search questions and answers" value={query}
              onChange={event => onSearch(event.target.value)} />
          </label>
        </div>
        <img className="hero-art" src={policyIndex} alt="" />
      </section>
    </>
  )
}
