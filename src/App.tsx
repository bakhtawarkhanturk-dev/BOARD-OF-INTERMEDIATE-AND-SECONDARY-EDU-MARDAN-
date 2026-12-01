
import React from 'react';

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

const links: Record<string, string> = {
  'Results': 'https://web.bisemdn.edu.pk/',
  'Roll Number Slips': 'https://web.bisemdn.edu.pk/',
  'Student Registration': 'https://web.bisemdn.edu.pk/',
  'Date Sheets': 'https://web.bisemdn.edu.pk/',
  'Notifications': 'https://web.bisemdn.edu.pk/',
  'Downloads': 'https://web.bisemdn.edu.pk/',
  'About BISE Mardan': 'https://web.bisemdn.edu.pk/'
};

export default function App() {
  const openSection = (title: string) => {
    const url = links[title];
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      alert(title + ' section will be available soon.');
    }
  };

  return (
    <div className="app">
      <header className="header">
        <div className="logo">
  <img src="/bisemardan-logo.png" alt="BISE Mardan Logo" />
</div>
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
