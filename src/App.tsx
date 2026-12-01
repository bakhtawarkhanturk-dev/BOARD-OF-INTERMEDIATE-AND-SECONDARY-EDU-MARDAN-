
import React from 'react';
import { portalLinks } from '../services/portalLinks';

const sections = [
  { icon: '📄', title: 'Five Years Past Papers' },
  { icon: '📚', title: 'Syllabus' },
  { icon: '📖', title: 'PDF Books' },
  { icon: '📘', title: 'Ethics Book' },
  { icon: '🌐', title: 'E-Books Library' },
  { icon: '📊', title: 'Results' },
  { icon: '📅', title: 'Date Sheets' },
  { icon: '🎫', title: 'Roll Number Slips' },
  { icon: '📝', title: 'Student Registration' },
  { icon: '📢', title: 'Notifications' },
  { icon: '⬇️', title: 'Downloads' },
  { icon: '▶️', title: 'YouTube Tutorials' },
  { icon: '💡', title: 'Student Help Center' },
  { icon: 'ℹ️', title: 'About BISE Mardan' }
];

export default function App() {
  const openSection = (title: string) => {
    const url = portalLinks[title];

    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      alert(title + ' section will be available after content setup.');
    }
  };

  return (
    <div className="app">
      <header className="header">
        <div className="logo">BISE</div>
        <div>
          <h1>BISE MARDAN</h1>
          <p>Education & Examination Portal</p>
        </div>
      </header>

      <section className="welcome">
        <span className="welcome-tag">STUDENT PORTAL</span>
        <h2>Welcome to BISE Mardan</h2>
        <p>Your Complete Student Companion</p>
      </section>

      <main className="content">
        <h2>Explore Services</h2>
        <div className="service-grid">
          {sections.map((item) => (
            <button
              className="service-card"
              key={item.title}
              onClick={() => openSection(item.title)}
            >
              <span className="service-icon">{item.icon}</span>
              <span>{item.title}</span>
            </button>
          ))}
        </div>
      </main>

      <footer>
        Powered by <strong>Bakhtawar Khan</strong>
      </footer>
    </div>
  );
}
