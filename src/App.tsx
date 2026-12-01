
import React, { useState } from 'react';
import './App.css';

const logo = '/logo.png';

const classes = ['9th Class', '10th Class', '11th Class', '12th Class'];

const services = [
  'Past Papers',
  'Syllabus',
  'MCQs Practice',
  'Results',
  'Date Sheets',
  'Roll Number Slips',
  'Model Papers',
  'Online Books',
  'Video Tutorials',
  'Help & Contact',
  'About BISE Mardan'
];

export default function App() {
  const [started, setStarted] = useState(false);
  const [page, setPage] = useState('Home');
  const [selectedClass, setSelectedClass] = useState('9th Class');

  return (
    <div className="app-container">

      {!started ? (
        <div className="welcome-screen">
          <img src={logo} alt="BISE Mardan Logo" className="welcome-logo" />

          <h1>WELCOME TO</h1>
          <h2>BISE MARDAN</h2>

          <p>
            Board of Intermediate and Secondary Education Mardan
          </p>

          <button
            className="get-started-btn"
            onClick={() => setStarted(true)}
          >
            GET STARTED
          </button>

          <div className="powered">
            Powered by Bakhtawar Khan
          </div>
        </div>
      ) : (
        <>
          <header className="app-header">
            <img src={logo} alt="BISE Mardan Logo" className="header-logo" />
            <div>
              <h2>BISE MARDAN</h2>
              <p>Official Education Portal</p>
            </div>
          </header>

          <main className="main-content">

            {page === 'Home' && (
              <>
                <div className="hero-card">
                  <h2>Welcome Students!</h2>
                  <p>
                    Your Educational Portal for BISE Mardan
                  </p>
                </div>

                <h3 className="section-title">Educational Services</h3>

                <div className="services-grid">
                  {services.map((service) => (
                    <button
                      className="service-card"
                      key={service}
                      onClick={() => setPage(service)}
                    >
                      <span className="service-icon">✦</span>
                      <span>{service}</span>
                    </button>
                  ))}
                </div>
              </>
            )}

            {page === 'Past Papers' && (
              <section className="content-panel">
                <h2>Past Papers</h2>
                <p>Select your class</p>

                {classes.map((item) => (
                  <button
                    className="class-button"
                    key={item}
                    onClick={() => setSelectedClass(item)}
                  >
                    {item}
                  </button>
                ))}

                <h3>{selectedClass} Past Papers</h3>
                <p>Class-wise and subject-wise past papers will be added here.</p>
                <p>Five years of papers can be organized here.</p>
              </section>
            )}

            {page === 'Syllabus' && (
              <section className="content-panel">
                <h2>Class Wise Syllabus</h2>

                {classes.map((item) => (
                  <button
                    className="class-button"
                    key={item}
                    onClick={() => setSelectedClass(item)}
                  >
                    {item}
                  </button>
                ))}

                <h3>{selectedClass} Syllabus</h3>
                <p>Subject-wise syllabus will be available here.</p>
              </section>
            )}

            {page === 'MCQs Practice' && (
              <section className="content-panel">
                <h2>Online MCQs Practice</h2>

                {classes.map((item) => (
                  <button
                    className="class-button"
                    key={item}
                    onClick={() => setSelectedClass(item)}
                  >
                    {item}
                  </button>
                ))}

                <h3>{selectedClass} MCQs</h3>
                <p>Online subject-wise tests will be added here.</p>
              </section>
            )}

            {page !== 'Home' &&
              page !== 'Past Papers' &&
              page !== 'Syllabus' &&
              page !== 'MCQs Practice' && (
                <section className="content-panel">
                  <h2>{page}</h2>
                  <p>BISE Mardan {page} Services</p>

                  <a
                    className="official-link"
                    href="https://web.bisemdn.edu.pk/student"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open Official Student Corner
                  </a>
                </section>
              )}

            {page !== 'Home' && (
              <button
                className="class-button"
                onClick={() => setPage('Home')}
              >
                ← Back to Home
              </button>
            )}

          </main>

          <nav className="bottom-nav">
            <button onClick={() => setPage('Home')}>
              ⌂<span>Home</span>
            </button>

            <button onClick={() => setPage('Past Papers')}>
              ▤<span>Papers</span>
            </button>

            <button
              className="mcq-nav"
              onClick={() => setPage('MCQs Practice')}
            >
              ✦<span>MCQs</span>
            </button>

            <button onClick={() => setPage('Syllabus')}>
              ▣<span>Syllabus</span>
            </button>

            <button onClick={() => setPage('Results')}>
              ◉<span>Results</span>
            </button>
          </nav>

          <footer className="app-footer">
            Powered by Bakhtawar Khan
          </footer>
        </>
      )}
    </div>
  );
}
