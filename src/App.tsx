
import React, { useState } from 'react';
import './App.css';

const classes = ['9th Class', '10th Class', '11th Class', '12th Class'];

const services = [
  { icon: '📚', title: 'Past Papers', desc: 'Five Years Papers' },
  { icon: '📖', title: 'Syllabus', desc: 'Class Wise Syllabus' },
  { icon: '📝', title: 'MCQs', desc: 'Online Tests & Practice' },
  { icon: '📕', title: 'PDF Books', desc: 'Digital Textbooks' },
  { icon: '📊', title: 'Results', desc: 'Check Examination Results' },
  { icon: '📅', title: 'Date Sheets', desc: 'Examination Schedule' },
  { icon: '🎫', title: 'Roll Number Slips', desc: 'Download Slips' },
  { icon: '🌐', title: 'E-Books Library', desc: 'Digital Library' },
  { icon: '📢', title: 'Notifications', desc: 'Latest Board Updates' },
  { icon: '🎥', title: 'Video Tutorials', desc: 'Learning Videos' },
  { icon: '💡', title: 'Help Center', desc: 'Student Assistance' },
  { icon: 'ℹ️', title: 'About Board', desc: 'About BISE Mardan' }
];

const boardUrl = 'https://web.bisemdn.edu.pk/';

export default function App() {
  const [started, setStarted] = useState(false);
  const [page, setPage] = useState('Home');
  const [selected, setSelected] = useState('');

  const openBoard = () => window.open(boardUrl, '_blank');

  const choose = (title: string) => {
    if (['Results', 'Date Sheets', 'Roll Number Slips', 'Notifications'].includes(title)) {
      openBoard();
      return;
    }
    setSelected('');
    setPage(title);
  };

  const classGrid = () => (
    <div className="class-grid">
      {classes.map(c => (
        <button className="class-card" key={c}
          onClick={() => setSelected(c)}>
          <span>🎓</span>
          <strong>{c}</strong>
          <small>Open {c}</small>
        </button>
      ))}
    </div>
  );

  if (!started) {
    return (
      <div className="intro-screen">
        <div className="intro-content">
          <img src="/bisemardan-logo.png" alt="BISE Mardan Logo"
            onError={e => (e.currentTarget.style.display = 'none')} />
          <div className="intro-tag">OFFICIAL EDUCATION PORTAL</div>
          <h1>BISE MARDAN</h1>
          <h2>Welcome to BISE Mardan</h2>
          <p>Your Complete Student Companion</p>
          <p className="intro-description">
            Access examination resources, past papers, syllabus,
            MCQs and educational services in one place.
          </p>
          <button className="get-started"
            onClick={() => setStarted(true)}>
            GET STARTED →
          </button>
          <small>Powered by Bakhtawar Khan</small>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-logo">
          <img src="/bisemardan-logo.png" alt="BISE Logo"
            onError={e => (e.currentTarget.style.display = 'none')} />
        </div>
        <div>
          <h1>BISE MARDAN</h1>
          <p>Education & Examination Portal</p>
        </div>
      </header>

      <main className="content">
        {page === 'Home' && (
          <>
            <section className="welcome">
              <span className="welcome-tag">STUDENT PORTAL</span>
              <h2>Welcome, Students!</h2>
              <p>Your learning journey starts here.</p>
              <button className="website-btn" onClick={openBoard}>
                Official Website ↗
              </button>
            </section>

            <h2 className="section-heading">Explore Services</h2>
            <div className="service-grid">
              {services.map(item => (
                <button className="service-card" key={item.title}
                  onClick={() => choose(item.title)}>
                  <span className="service-icon">{item.icon}</span>
                  <strong>{item.title}</strong>
                  <small>{item.desc}</small>
                </button>
              ))}
            </div>
          </>
        )}

        {page === 'Introduction' && (
          <section className="panel">
            <h2>About BISE Mardan</h2>
            <p>
              Board of Intermediate and Secondary Education Mardan
              provides examination and educational services for students
              and educational institutions.
            </p>
            <p>Explore examination information, syllabus, learning
              resources and student services through this portal.</p>
            <button className="primary-btn" onClick={openBoard}>
              Official Website ↗
            </button>
          </section>
        )}

        {page === 'Past Papers' && (
          <section className="panel">
            <h2>📚 Five Years Past Papers</h2>
            <p>Select your class.</p>
            {classGrid()}
            {selected && (
              <div className="notice">
                <h3>{selected}</h3>
                Select a subject to access past papers.
                <p>PDF papers will be added through Cloud Database.</p>
              </div>
            )}
          </section>
        )}

        {page === 'Syllabus' && (
          <section className="panel">
            <h2>📖 Class Wise Syllabus</h2>
            <p>Select your class.</p>
            {classGrid()}
            {selected && (
              <div className="notice">
                <h3>{selected}</h3>
                Subject-wise syllabus and PDF files will be available here.
              </div>
            )}
          </section>
        )}

        {page === 'MCQs' && (
          <section className="panel">
            <h2>📝 MCQs & Online Tests</h2>
            <p>Select your class to start practice.</p>
            {classGrid()}
            {selected && (
              <div className="notice">
                <h3>{selected} MCQs</h3>
                Select your subject. Questions will be managed through Cloud.
              </div>
            )}
          </section>
        )}

        {page === 'PDF Books' && (
          <section className="panel">
            <h2>📕 PDF Books</h2>
            {classGrid()}
            {selected && <div className="notice">{selected} books will appear here.</div>}
          </section>
        )}

        {page === 'E-Books Library' && (
          <section className="panel">
            <h2>🌐 E-Books Library</h2>
            {classGrid()}
          </section>
        )}

        {page === 'Video Tutorials' && (
          <section className="panel">
            <h2>🎥 Video Tutorials</h2>
            <p>Educational video resources will be added here.</p>
          </section>
        )}

        {page === 'Help Center' && (
          <section className="panel">
            <h2>💡 Student Help Center</h2>
            <p>For official assistance, visit BISE Mardan website.</p>
            <button className="primary-btn" onClick={openBoard}>Open Website</button>
          </section>
        )}

        {page === 'About Board' && (
          <section className="panel">
            <h2>ℹ️ About BISE Mardan</h2>
            <p>Board of Intermediate and Secondary Education Mardan.</p>
            <button className="primary-btn" onClick={openBoard}>Official Website</button>
          </section>
        )}
      </main>

      <footer>
        <strong>BISE MARDAN</strong>
        <p>Education • Excellence • Success</p>
        <p>Powered by <strong>Bakhtawar Khan</strong></p>
      </footer>

      <nav className="bottom-nav">
        {[
          { icon: '⌂', name: 'Home' },
          { icon: '📚', name: 'Past Papers' },
          { icon: '📝', name: 'MCQs' },
          { icon: '📖', name: 'Syllabus' },
          { icon: 'ℹ️', name: 'Introduction' }
        ].map(item => (
          <button key={item.name}
            className={page === item.name ? 'active' : ''}
            onClick={() => {
              setPage(item.name);
              setSelected('');
            }}>
            <span>{item.icon}</span>
            <small>{item.name === 'Past Papers' ? 'Papers' : item.name}</small>
          </button>
        ))}
      </nav>
    </div>
  );
}
