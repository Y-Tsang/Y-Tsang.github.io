import thumbnail from './material/thumbnail.png';
import poster from './material/UIST_Poster.pdf';
import posterDesign from './material/UIST_Poster_Design.pdf';
import logo from './material/uist2026.svg';

const project = {
  date: '2026-11',
  selected: true,
  categories: ['expression', 'negotiation'],
  name: 'AdaptiveCue',
  title: 'Team-Customized Cue Tags for Live Collaborative Planning',
  authors: ['Yuhan Zeng', 'Shiwei Wu', 'Nuwan Janaka', 'Hei Ching Iu', 'Fiona Nah', 'Jiannan Li'],
  thumbnails: [thumbnail],
  keywords: ['Intelligent Collaborative Systems', 'Proactive AI', 'Large Language Models', 'Social Dynamics', 'Decision-Making', 'Intent-Centered Computing'],
  links: {
    Poster: poster,
    'Poster Design': posterDesign,
  },
  venue: {
    name: 'ACM UIST Adjunct 2026',
    fullName: 'The ACM Symposium on User Interface Software and Technology',
    logo,
  },
};

export default project;
