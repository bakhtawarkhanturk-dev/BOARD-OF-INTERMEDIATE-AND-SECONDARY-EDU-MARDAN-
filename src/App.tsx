import React, { useEffect, useState } from 'react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from './firebase';
import './App.css';

const classes = ['9th Class', '10th Class', '11th Class', '12th Class'];
const classCode = (value: string) => value.split(' ')[0];
const services = [
  { icon: '📚', title: 'Past Papers', desc: 'Five years examination papers' },
  { icon: '📖', title: 'Syllabus', desc: 'Class-wise updated syllabus' },
  { icon: '📝', title: 'Past MCQs', desc: 'Previous board paper MCQs' },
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
  Results: 'https://result.bisemdn.edu.pk/',
  'Roll Number Slips': 'https://rollno.bisemdn.edu.pk/'
};
type CloudRecord = { id: string; [key: string]: any };

function BoardLogo({ className }: { className: string }) {
  return <img src="/logo.png" alt="BISE Mardan Official Logo" className={className} />;
}

export default function App() {
  const [started, setStarted] = useState(false);
  const [page, setPage] = useState('Home');
  const [selected, setSelected] = useState('');
  const [records, setRecords] = useState<CloudRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState('');

  const openBoard = () => window.open(boardUrl, '_blank', 'noopener,noreferrer');
  const chooseService = (title: string) => {
    setSelected('');
    setRecords([]);
    setLoadError('');
    if (officialLinks[title]) {
      window.open(officialLinks[title], '_blank', 'noopener,noreferrer');
    } else if (title === 'Date Sheets' || title === 'Notifications') {
      openBoard();
    } else if (title === 'Past MCQs') {
      setPage('MCQs');
    } else if (title === 'About Board') {
      setPage('Introduction');
    } else {
      setPage(title);
    }
  };

  useEffect(() => {
    if (!selected) {
      setRecords([]);
      setLoadError('');
      return;
    }
    const isMcqPage = page === 'MCQs';
    const sectionByPage: Record<string, string> = {
      'Past Papers': 'PAST_PAPER',
      Syllabus: 'SYLLABUS',
      'PDF Books': 'PDF_BOOK',
      'E-Books Library': 'EBOOK'
    };
    const section = sectionByPage[page];
    if (!isMcqPage && !section) return;

    let active = true;
    setLoading(true);
    setLoadError('');
    const collectionName = isMcqPage ? 'past_mcqs' : 'study_materials';

    getDocs(query(collection(db, collectionName), where('published', '==', true)))
      .then(snapshot => {
        if (!active) return;
        const allRecords = snapshot.docs.map(item => ({ id: item.id, ...item.data() })) as CloudRecord[];
        const wantedClass = classCode(selected);
        setRecords(allRecords.filter(item =>
          item.className === wantedClass && (isMcqPage || item.section === section)
        ));
      })
      .catch(error => {
        console.error('Firestore read failed:', error);
        if (active) setLoadError('Cloud data load nahi ho saka. Firebase Firestore rules aur connection check karein.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, [page, selected]);

  const renderClassOptions = () => (
    <div className="class-grid">
      {classes.map(c => (
        <button className="class-card" key={c} onClick={() => setSelected(c)}>
          <span>🎓</span><strong>{c}</strong><small>Explore {c}</small>
        </button>
      ))}
    </div>
  );

  const renderCloudStatus = () => (
    <>
      {loading && <p className="notice">Cloud se data load ho raha hai...</p>}
      {loadError && <p className="notice">{loadError}</p>}
      {!loading && !loadError && records.length === 0 && (
        <p className="notice">Abhi is class ka data upload nahi hua. Published records add hone par woh yahan nazar aayenge.</p>
      )}
    </>
  );

  if (!started) {
    return (
      <div className="intro-screen">
        <div className="intro-content">
          <BoardLogo className="intro-logo" />
          <div className="intro-tag">OFFICIAL EDUCATION PORTAL</div>
          <h1>BISE MARDAN</h1>
          <h2>Welcome to BISE Mardan</h2>
          <p>Your Complete Student Companion</p>
          <p className="intro-description">Access examination resources, past papers, syllabus, MCQs and educational services in one place.</p>
          <button className="get-started" onClick={() => setStarted(true)}>Get Started <span>→</span></button>
          <small>Powered by Bakhtawar Khan</small>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-logo"><BoardLogo className="board-logo" /></div>
        <div><h1>BISE MARDAN</h1><p>Education & Examination Portal</p></div>
      </header>
      <main className="content">
        {page === 'Home' && (
          <>
            <section className="welcome">
              <span className="welcome-tag">STUDENT PORTAL</span>
              <h2>Welcome, Students!</h2>
              <p>Your learning journey starts here.</p>
              <button onClick={openBoard} className="website-btn">Official Website ↗</button>
            </section>
            <h2 className="section-heading">Explore Services</h2>
            <div className="service-grid">
              {services.map(item => (
                <button className="service-card" key={item.title} onClick={() => chooseService(item.title)}>
                  <span className="service-icon">{item.icon}</span>
                  <strong>{item.title}</strong><small>{item.desc}</small>
                </button>
              ))}
            </div>
          </>
        )}

        {page === 'Introduction' && (
          <section className="panel">
            <BoardLogo className="board-logo" />
            <h2>About BISE Mardan</h2>
            <p>Board of Intermediate and Secondary Education Mardan provides examination and educational services for students and institutions.</p>
            <p>Explore board resources, examination information, syllabus and learning materials through this portal.</p>
            <button className="primary-btn" onClick={openBoard}>Visit Official Website ↗</button>
          </section>
        )}

        {['Past Papers', 'Syllabus', 'PDF Books', 'E-Books Library', 'MCQs'].includes(page) && (
          <section className="panel">
            <h2>{page === 'MCQs' ? '📝 Past MCQs' : page === 'Past Papers' ? '📚 Past Papers' : page === 'Syllabus' ? '📖 Class-wise Syllabus' : page === 'PDF Books' ? '📕 PDF Books' : '🌐 E-Books Library'}</h2>
            <p>{page === 'MCQs' ? 'Select class to explore Part-I MCQs from previous board papers.' : 'Select your class to view available study material.'}</p>
            {renderClassOptions()}
            {selected && (
              <div className="cloud-results">
                <h3>{selected}</h3>
                {renderCloudStatus()}
                {page === 'MCQs' && records.map((item, index) => (
                  <article className="notice" key={item.id}>
                    <strong>{index + 1}. {item.subject || 'General'} {item.examYear ? '• ' + item.examYear : ''}</strong>
                    <p>{item.question}</p>
                    {Array.isArray(item.options) && item.options.map((option: string, i: number) => (
                      <p key={i}>{String.fromCharCode(65 + i)}. {option}</p>
                    ))}
                    <p><strong>Correct Answer: {item.correctAnswer || 'Not provided'}</strong></p>
                    {item.explanation && <p>Explanation: {item.explanation}</p>}
                  </article>
                ))}
                {page !== 'MCQs' && records.map(item => (
                  <article className="notice" key={item.id}>
                    <strong>{item.title || item.fileName}</strong>
                    <p>{item.subject || ''} {item.examYear ? '• ' + item.examYear : ''}</p>
                    {item.pdfUrl && <a href={item.pdfUrl} target="_blank" rel="noreferrer">Open / Download PDF ↗</a>}
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {page === 'Video Tutorials' && <section className="panel"><h2>🎥 Video Tutorials</h2><p>Educational video resources will be added here.</p></section>}
        {page === 'Help Center' && <section className="panel"><h2>💡 Student Help Center</h2><p>For official assistance, visit the BISE Mardan website.</p><button className="primary-btn" onClick={openBoard}>Open Board Website</button></section>}
        {page === 'About Board' && <section className="panel"><h2>ℹ️ About BISE Mardan</h2><p>Board of Intermediate and Secondary Education Mardan.</p><button className="primary-btn" onClick={openBoard}>Official Website</button></section>}
      </main>
      <footer>
        <strong>BISE MARDAN</strong><p>Education • Excellence • Success</p>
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
          <button key={item.name} className={page === item.name ? 'active' : ''} onClick={() => {
            setPage(item.name); setSelected(''); setRecords([]); setLoadError('');
          }}>
            <span>{item.icon}</span><small>{item.name === 'Past Papers' ? 'Papers' : item.name}</small>
          </button>
        ))}
      </nav>
    </div>
  );
}
