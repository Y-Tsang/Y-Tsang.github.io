export const conferenceSites = {
  'ACM CHI': (year) => `https://chi${year}.acm.org/`,
  'ACM IUI': (year) => `https://iui.acm.org/${year}/`,
  'ACM UIST': (year) => `https://uist.acm.org/${year}/`,
  'ACM CSCW': (year) => `https://cscw.acm.org/${year}/`,
};

const service = [
  {
    role: 'Programme Committee Member',
    conferences: [
      { name: 'ACM CHI', years: ['2026'], note: 'Poster-Track Associate Chair' },
      { name: 'ACM IUI', years: ['2027', '2026', '2025'] },
    ],
  },
  {
    role: 'Reviewer',
    conferences: [
      { name: 'ACM CHI', years: ['2027*', '2026'] },
      { name: 'ACM IUI', years: ['2027', '2026', '2025'] },
      { name: 'ACM UIST', years: ['2026'] },
    ],
    footnote: '* Special Recognitions for Outstanding Reviews',
  },
  {
    role: 'Student Volunteer',
    conferences: [
      { name: 'ACM UIST', years: ['2026'] },
      { name: 'ACM CSCW', years: ['2025'] },
    ],
  },
];

export default service;
