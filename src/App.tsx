
import React, { useState } from 'react';
import './App.css';

const classes = [
  '9th Class',
  '10th Class',
  '11th Class',
  '12th Class'
];

const services = [
  { icon: '📚', title: 'Past Papers', desc: 'Five years examination papers' },
  { icon: '📖', title: 'Syllabus', desc: 'Class-wise updated syllabus' },
  { icon: '📝', title: 'MCQs Tests', desc: 'Practice and online tests' },
  { icon: '📕', title: 'PDF Books', desc: 'Download educational books' },
  { icon: '📊', title: 'Results', desc: 'Check examination results' },
  { icon: '📅', title: 'Date Sheets', desc: 'Examination schedules' },
  { icon: '🎫', title: 'Roll Number Slips', desc: 'Student examination slips' },
  { icon: '🌐', title: 'E-Books Library', desc: 'Digital learning library' },
  { icon: '📢', title: 'Notifications', desc: 'Latest board announcements' },
  { icon: '🎥', title: 'Video Tutorials', desc: 'Educational video lessons' },
  { icon: '💡', title: 'Help Center', desc: 'Student support and guidance' },
  { icon: 'ℹ️', title: 'About Board', desc: 'About BISE Mardan' }
];

const boardUrl = 'https://web.bisemdn.edu.pk/';

const officialLinks: Record<string, string> = {
  'Results': 'https://result.bisemdn.edu.pk/',
  'Roll Number Slips': 'https://rollno.bisemdn.edu.pk/'
};

function BoardLogo({ className }: { className: string }) {
  const [logoSource, setLogoSource] = useState(
    'https://web.bisemdn.edu.pk/favicon.ico'
  );

  return (
    <img
      src={logoSource}
      alt="BISE Mardan Official Logo"
      className={className}
      onError={() => {
        if (logoSource !== '/logo.png') {
          setLogoSource('/logo.png');
        }
      }}
    />
  );
}

export default function App() {
  const [started, setStarted] = useState(false);
  const [page, setPage] = useState('Home');
  const [selected, setSelected] = useState('');
  const [testStarted, setTestStarted] = useState(false);

  const openBoard = () => {
    window.open(boardUrl, '_blank', 'noopener,noreferrer');
  };

  const chooseService = (title: string) => {
    setSelected('');
    setTestStarted(false);

    if (officialLinks[title]) {
      window.open(
        officialLinks[title],
        '_blank',
        'noopener,noreferrer'
      );
    } else if (title === 'Date Sheets' || title === 'Notifications') {
      openBoard();
    } else if (title === 'MCQs Tests') {
      setPage('MCQs');
    } else if (title === 'About Board') {
      setPage('Introduction');
    } else {
      setPage(title);
    }
  };

  const renderClassOptions = () => (
    <div className="class-grid">
      {classes.map(c => (
        <button
          className="class-card"
          key={c}
          onClick={() => {
            setSelected(c);
            if (page === 'MCQs') {
              setTestStarted(true);
            }
          }}
        >
          <span>🎓</span>
          <strong>{c}</strong>
          <small>Explore {c}</small>
        </button>
      ))}
    </div>
  );

  if (!started) {
    return (
      <div className="intro-screen">
        <div className="intro-content">

          <BoardLogo className="intro-logo" />

          <div className="intro-tag">
            OFFICIAL EDUCATION PORTAL
          </div>

          <h1>BISE MARDAN</h1>
          <h2>Welcome to BISE Mardan</h2>

          <p>Your Complete Student Companion</p>

          <p className="intro-description">
            Access examination resources, past papers, syllabus,
            MCQs and educational services in one place.
          </p>

          <button
            className="get-started"
            onClick={() => setStarted(true)}
          >
            Get Started <span>→</span>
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
          <BoardLogo className="board-logo" />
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
              <span className="welcome-tag">
                STUDENT PORTAL
              </span>

              <h2>Welcome, Students!</h2>
              <p>Your learning journey starts here.</p>

              <button
                onClick={openBoard}
                className="website-btn"
              >
                Official Website ↗
              </button>
            </section>

            <h2 className="section-heading">
              Explore Services
            </h2>

            <div className="service-grid">
              {services.map(item => (
                <button
                  className="service-card"
                  key={item.title}
                  onClick={() => chooseService(item.title)}
                >
                  <span className="service-icon">
                    {item.icon}
                  </span>

                  <strong>{item.title}</strong>
                  <small>{item.desc}</small>
                </button>
              ))}
            </div>
          </>
        )}

        {page === 'Introduction' && (
          <section className="panel">
            <BoardLogo className="board-logo" />

            <h2>About BISE Mardan</h2>

            <p>
              Board of Intermediate and Secondary Education
              Mardan provides examination and educational
              services for students and institutions.
            </p>

            <p>
              Explore board resources, examination information,
              syllabus and learning materials through this portal.
            </p>

            <button
              className="primary-btn"
              onClick={openBoard}
            >
              Visit Official Website ↗
            </button>
          </section>
        )}

        {page === 'Past Papers' && (
          <section className="panel">
            <h2>📚 Past Papers</h2>
            <p>Select your class to explore five years of papers.</p>

            {renderClassOptions()}

            {selected.includes('Class') && (
              <p className="notice">
                {selected} papers will be available here
                when uploaded to the cloud library.
              </p>
            )}
          </section>
        )}

        {page === 'Syllabus' && (
          <section className="panel">
            <h2>📖 Class-wise Syllabus</h2>
            <p>Select your class.</p>

            {renderClassOptions()}

            {selected.includes('Class') && (
              <p className="notice">
                {selected} syllabus will appear here
                after cloud upload.
              </p>
            )}
          </section>
        )}

        {page === 'MCQs' && (
          <section className="panel">
            <h2>📝 MCQs Practice & Online Tests</h2>
            <p>Select a class to begin.</p>

            {renderClassOptions()}

            {testStarted && (
              <div className="notice">
                <h3>{selected}</h3>
                MCQs test content will be loaded
                from the cloud library.

                <p>
                  Please select a subject when
                  questions are uploaded.
                </p>
              </div>
            )}
          </section>
        )}

        {page === 'PDF Books' && (
          <section className="panel">
            <h2>📕 PDF Books</h2>
            {renderClassOptions()}
            <p className="notice">
              Books will appear here after upload.
            </p>
          </section>
        )}

        {page === 'E-Books Library' && (
          <section className="panel">
            <h2>🌐 E-Books Library</h2>
            {renderClassOptions()}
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

            <p>
              For official assistance, visit the
              BISE Mardan website.
            </p>

            <button
              className="primary-btn"
              onClick={openBoard}
            >
              Open Board Website
            </button>
          </section>
        )}

        {page === 'About Board' && (
          <section className="panel">
            <h2>ℹ️ About BISE Mardan</h2>

            <p>
              Board of Intermediate and Secondary Education Mardan.
            </p>

            <button
              className="primary-btn"
              onClick={openBoard}
            >
              Official Website
            </button>
          </section>
        )}

      </main>

      <footer>
        <strong>BISE MARDAN</strong>
        <p>Education • Excellence • Success</p>
        <p>
          Powered by <strong>Bakhtawar Khan</strong>
        </p>
      </footer>

      <nav className="bottom-nav">
        {[
          { icon: '⌂', name: 'Home' },
          { icon: '📚', name: 'Past Papers' },
          { icon: '📝', name: 'MCQs' },
          { icon: '📖', name: 'Syllabus' },
          { icon: 'ℹ️', name: 'Introduction' }
        ].map(item => (
          <button
            key={item.name}
            className={page === item.name ? 'active' : ''}
            onClick={() => {
              setPage(item.name);
              setSelected('');
              setTestStarted(false);
            }}
          >
            <span>{item.icon}</span>
            <small>
              {item.name === 'Past Papers'
                ? 'Papers'
                : item.name}
            </small>
          </button>
        ))}
      </nav>

    </div>
  );
}
