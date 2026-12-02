import React, { useEffect, useState } from 'react';
import { collection, getDocs, query, where, addDoc, serverTimestamp } from 'firebase/firestore';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, User } from 'firebase/auth';
import { auth, db } from './firebase';
import './App.css';

const classes = ['9th Class', '10th Class', '11th Class', '12th Class'];
const classCode = (value: string) => value.split(' ')[0];
const services = [
  { icon: '📚', title: 'Past Papers', desc: 'Five years examination papers' },
  { icon: '📖', title: 'Syllabus', desc: 'Class-wise updated syllabus' },
  { icon: '📝', title: 'Past MCQs', desc: 'Previous board paper MCQs' },
  { icon: '📕', title: 'PDF Books', desc: 'Download educational books' },
  { icon: '📗', title: 'Ethics Books', desc: 'Class-wise Ethics textbooks' },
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
  const [adminUser, setAdminUser] = useState<User | null>(null);
  const [adminEmail, setAdminEmail] = useState('khanbakhtawar508@gmail.com');
  const [adminPassword, setAdminPassword] = useState('');
  const [adminError, setAdminError] = useState('');
  const [adminBusy, setAdminBusy] = useState(false);
  const [studentSubject, setStudentSubject] = useState('');
  const [studentYear, setStudentYear] = useState('');
  const [materialSection, setMaterialSection] = useState('PAST_MCQ');
  const [materialClass, setMaterialClass] = useState('9th');
  const [materialTitle, setMaterialTitle] = useState('');
  const [materialSubject, setMaterialSubject] = useState('');
  const [materialYear, setMaterialYear] = useState('');
  const [materialUrl, setMaterialUrl] = useState('');
  const [saveMessage, setSaveMessage] = useState('');

  useEffect(() => onAuthStateChanged(auth, user => setAdminUser(user)), []);

  const openBoard = () => window.open(boardUrl, '_blank', 'noopener,noreferrer');
  const chooseService = (title: string) => {
    setSelected('');
    setStudentSubject('');
    setStudentYear('');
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
    const sectionByPage: Record<string, string> = {
      MCQs: 'PAST_MCQ', 'Past Papers': 'PAST_PAPER', Syllabus: 'SYLLABUS',
      'PDF Books': 'PDF_BOOK', 'Ethics Books': 'ETHICS_BOOK', 'E-Books Library': 'EBOOK'
    };
    const section = sectionByPage[page];
    if (!section) return;

    let active = true;
    setLoading(true);
    setLoadError('');
    getDocs(query(collection(db, 'study_materials'), where('published', '==', true)))
      .then(snapshot => {
        if (!active) return;
        const allRecords = snapshot.docs.map(item => ({ id: item.id, ...item.data() })) as CloudRecord[];
        const wantedClass = classCode(selected);
        setRecords(allRecords.filter(item => item.className === wantedClass && item.section === section));
        setStudentSubject('');
        setStudentYear('');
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

  const handleAdminLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    setAdminBusy(true);
    setAdminError('');
    try {
      await signInWithEmailAndPassword(auth, adminEmail.trim(), adminPassword);
      setAdminPassword('');
    } catch (error: any) {
      setAdminError(error?.message || 'Login nahi ho saka. Email aur password check karein.');
    } finally {
      setAdminBusy(false);
    }
  };

  const handleAddMaterial = async (event: React.FormEvent) => {
    event.preventDefault();
    setAdminError(''); setSaveMessage('');
    if (!adminUser) { setAdminError('Pehle Admin Login karein.'); return; }
    if (!materialTitle.trim() || !materialSubject.trim() || !materialUrl.trim()) { setAdminError('Title, subject aur Google Drive PDF link lazmi fill karein.'); return; }
    setAdminBusy(true);
    try {
      await addDoc(collection(db, 'study_materials'), {
        section: materialSection, className: materialClass, title: materialTitle.trim(),
        subject: materialSubject.trim(), examYear: materialYear.trim() || 'General',
        fileName: materialTitle.trim(), pdfUrl: materialUrl.trim(),
        localFileName: '', fileSizeLabel: 'Google Drive link',
        published: true, uploadedByUid: adminUser.uid,
        createdAt: serverTimestamp(), updatedAt: serverTimestamp()
      });
      setSaveMessage('Book ka link cloud mein save aur publish ho gaya!');
      setMaterialTitle(''); setMaterialSubject(''); setMaterialYear(''); setMaterialUrl('');
    } catch (error: any) {
      setAdminError(error?.message || 'PDF link save nahi hua. Firestore rules check karein.');
    } finally { setAdminBusy(false); }
  };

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
          <p className="intro-description">Access past papers, MCQ paper PDFs, syllabus and subject-wise educational resources in one place.</p>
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
              <button onClick={() => { setPage('Admin'); setAdminError(''); }} style={{ marginLeft: 9, marginTop: 8, padding: '12px 18px', border: '1px solid #ffffff80', borderRadius: 25, background: '#ffffff20', color: '#fff', fontWeight: 700 }}>🔐 Admin Login</button>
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

        {page === 'Admin' && (
          <section className="panel">
            <button className="primary-btn" onClick={() => setPage('Home')}>← Back to Home</button>
            <h2 style={{ marginTop: 18 }}>🔐 BISE Mardan Admin Panel</h2>
            {!adminUser ? (
              <form onSubmit={handleAdminLogin} style={{ display: 'grid', gap: 12 }}>
                <p>Admin email aur password se login karein.</p>
                <input type="email" value={adminEmail} onChange={e => setAdminEmail(e.target.value)} placeholder="Admin email" required style={fieldStyle} />
                <input type="password" value={adminPassword} onChange={e => setAdminPassword(e.target.value)} placeholder="Admin password" required style={fieldStyle} />
                <button className="get-started" type="submit" disabled={adminBusy} style={{ margin: 0, background: '#08783f', color: '#fff' }}>{adminBusy ? 'Logging in...' : 'Login'}</button>
              </form>
            ) : (
              <>
                <p>Logged in: {adminUser.email}</p>
                <form onSubmit={handleAddMaterial} style={{ display: 'grid', gap: 12, marginTop: 18 }}>
                  <h3 style={{ color: '#08783f' }}>📄 Upload / Add PDF Link</h3>
                  <p>Google Drive mein PDF upload karein aur General Access “Anyone with the link” Viewer set karke link yahan paste karein.</p>
                  <select value={materialSection} onChange={e => setMaterialSection(e.target.value)} style={fieldStyle}>
                    <option value="PAST_MCQ">Past MCQs (Previous 5 Years PDF)</option>
                    <option value="PAST_PAPER">Past Papers (Previous 5 Years)</option>
                    <option value="SYLLABUS">Syllabus</option>
                    <option value="PDF_BOOK">PDF Books</option>
                    <option value="ETHICS_BOOK">Ethics Books</option>
                    <option value="EBOOK">E-Books Library</option>
                  </select>
                  <select value={materialClass} onChange={e => setMaterialClass(e.target.value)} style={fieldStyle}>
                    <option value="9th">9th Class</option><option value="10th">10th Class</option><option value="11th">11th Class</option><option value="12th">12th Class</option>
                  </select>
                  <input value={materialSubject} onChange={e => setMaterialSubject(e.target.value)} placeholder="Subject (e.g. Biology, Physics, English)" required style={fieldStyle} />
                  <input value={materialYear} onChange={e => setMaterialYear(e.target.value)} placeholder="Year (e.g. 2022, 2023) — optional" style={fieldStyle} />
                  <input value={materialTitle} onChange={e => setMaterialTitle(e.target.value)} placeholder="PDF / Paper title" required style={fieldStyle} />
                  <input value={materialUrl} onChange={e => setMaterialUrl(e.target.value)} placeholder="Google Drive share link (https://...)" type="url" required style={fieldStyle} />
                  <button className="get-started" type="submit" disabled={adminBusy} style={{ margin: 0, background: '#08783f', color: '#fff' }}>{adminBusy ? 'Saving...' : 'Save & Publish PDF'}</button>
                </form>
                {saveMessage && <p className="notice">{saveMessage}</p>}
                <button onClick={() => signOut(auth)} className="primary-btn" style={{ marginTop: 16 }}>Logout</button>
              </>
            )}
            {adminError && <p className="notice" style={{ color: '#a32626' }}>{adminError}</p>}
          </section>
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

        {['Past Papers', 'Syllabus', 'PDF Books', 'Ethics Books', 'E-Books Library', 'MCQs'].includes(page) && (
          <section className="panel">
            <h2>{page === 'MCQs' ? '📝 Past MCQs' : page === 'Past Papers' ? '📚 Past Papers' : page === 'Syllabus' ? '📖 Class-wise Syllabus' : page === 'PDF Books' ? '📕 PDF Books' : page === 'Ethics Books' ? '📗 Ethics Books' : '🌐 E-Books Library'}</h2>
            <p>Select class and subject to view or download PDF files. Past MCQs are previous board-paper MCQ PDFs, not online tests.</p>
            {renderClassOptions()}
            {selected && (
              <div className="cloud-results">
                <h3>{selected}</h3>
                {renderCloudStatus()}
                {records.length > 0 && <div style={{ display: 'grid', gap: 10 }}>
                  <select value={studentSubject} onChange={e => setStudentSubject(e.target.value)} style={fieldStyle}>
                    <option value="">All Subjects</option>{Array.from(new Set(records.map(item => item.subject).filter(Boolean))).sort().map(subject => <option key={subject} value={subject}>{subject}</option>)}
                  </select>
                  <select value={studentYear} onChange={e => setStudentYear(e.target.value)} style={fieldStyle}>
                    <option value="">All Years</option>{Array.from(new Set(records.map(item => String(item.examYear || '')).filter(Boolean))).sort().reverse().map(year => <option key={year} value={year}>{year}</option>)}
                  </select>
                </div>}
                {records.filter(item => (!studentSubject || item.subject === studentSubject) && (!studentYear || String(item.examYear || '') === studentYear)).map(item => (
                  <article key={item.id} style={{ background: 'linear-gradient(135deg, #ffffff, #effbf3)', border: '1px solid #cfe9d7', borderRadius: 15, padding: 16, boxShadow: '0 5px 14px rgba(8,120,63,.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                    <div style={{ minWidth: 0 }}>
                      <strong style={{ display: 'block', color: '#145b35', fontSize: 15, marginBottom: 5 }}>{item.title || item.fileName || 'Study Material'}</strong>
                      <span style={{ color: '#64796c', fontSize: 12 }}>{item.subject || ''}{item.examYear ? ' • ' + item.examYear : ''}</span>
                    </div>
                    {item.pdfUrl && <a href={item.pdfUrl} target="_blank" rel="noreferrer" style={{ flexShrink: 0, display: 'inline-block', background: '#08783f', color: '#fff', textDecoration: 'none', fontWeight: 700, fontSize: 12, padding: '10px 14px', borderRadius: 22 }}>View PDF ↗</a>}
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
            setPage(item.name); setSelected(''); setStudentSubject(''); setStudentYear(''); setRecords([]); setLoadError('');
          }}>
            <span>{item.icon}</span><small>{item.name === 'Past Papers' ? 'Papers' : item.name}</small>
          </button>
        ))}
      </nav>
    </div>
  );
}

const fieldStyle: React.CSSProperties = {
  width: '100%',
  padding: '13px 14px',
  border: '1px solid #cfe2d4',
  borderRadius: 10,
  background: '#fbfefc',
  color: '#173d29',
  fontSize: 15
};
