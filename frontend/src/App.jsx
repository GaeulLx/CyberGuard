const milestones = [
  { number: '01', title: 'Answer a short checkup', detail: 'Review everyday security habits across your accounts and devices.', state: 'Current milestone' },
  { number: '02', title: 'Understand your results', detail: 'See a clear score, the areas that need attention, and why they matter.', state: 'Planned' },
  { number: '03', title: 'Make steady improvements', detail: 'Follow a practical checklist and track the steps you complete.', state: 'Planned' },
];

function App() {
  return (
    <main className="page-shell">
      <nav className="topbar" aria-label="Main navigation">
        <a className="brand" href="/" aria-label="CyberGuard home">
          <span className="brand-mark" aria-hidden="true">C</span>
          <span>Cyber<span className="brand-light">Guard</span></span>
        </a>
        <span className="version-tag">PERSONAL SECURITY CHECKUP</span>
      </nav>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> YOUR SECURITY, MADE CLEAR</p>
          <h1>A safer digital life starts with <span>one checkup.</span></h1>
          <p className="intro">CyberGuard will help you understand your everyday security habits and choose a few useful next steps. No security jargon required.</p>
          <a className="primary-button" href="#how-it-works">Explore the first milestone <span aria-hidden="true">→</span></a>
          <p className="privacy-note"><span aria-hidden="true">◈</span> Built around practical advice and privacy by design.</p>
        </div>
        <div className="score-card" aria-label="Preview of a future security score">
          <div className="card-topline"><span>CHECKUP PREVIEW</span><span className="preview-pill">COMING SOON</span></div>
          <div className="score-ring"><div><strong>—</strong><span>YOUR SCORE</span></div></div>
          <p className="score-caption">Your personal security picture will appear here.</p>
          <div className="score-divider" />
          <div className="preview-row"><span className="mini-icon blue">◎</span><span>Account protection</span><span className="row-placeholder" /></div>
          <div className="preview-row"><span className="mini-icon mint">⌁</span><span>Device basics</span><span className="row-placeholder short" /></div>
          <div className="preview-row"><span className="mini-icon purple">◇</span><span>Privacy habits</span><span className="row-placeholder" /></div>
        </div>
      </section>

      <section className="milestones" id="how-it-works">
        <div className="section-heading"><div><p className="eyebrow">SMALL STEPS, REAL PROGRESS</p><h2>How CyberGuard will work</h2></div><span className="milestone-count">V1 ROADMAP</span></div>
        <div className="milestone-grid">
          {milestones.map((item) => (
            <article className="milestone-card" key={item.number}>
              <span className="milestone-number">{item.number}</span>
              <div><h3>{item.title}</h3><p>{item.detail}</p></div>
              <span className={item.number === '01' ? 'card-state current' : 'card-state'}>{item.state}</span>
            </article>
          ))}
        </div>
      </section>

      <footer><span>CYBERGUARD <span className="footer-light">· EARLY BUILD</span></span><span>Useful security advice for everyday life.</span></footer>
    </main>
  );
}

export default App;
