
const directLinks: Record<string, string> = {
  'Results': 'https://result.bisemdn.edu.pk/',
  'Roll Number Slips': 'https://rollno.bisemdn.edu.pk/',
  'Past Papers': 'https://web.bisemdn.edu.pk/student?cat=mp',
  'Syllabus': 'https://web.bisemdn.edu.pk/student?cat=ss'
};

const choose = (title: string) => {
  const url = directLinks[title];

  if (url) {
    window.open(url, '_blank');
    return;
  }

  setSelected('');
  setPage(title);
};
