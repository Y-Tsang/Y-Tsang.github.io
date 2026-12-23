import thumbnail1 from './material/thumbnail_1.png';
import thumbnail2 from './material/thumbnail_2.png';
import thumbnail3 from './material/thumbnail_3.png';
import thesis from './material/CityUHK_Thesis.pdf';
import poster from './material/CityUHK_Poster.pdf';
import demo from './material/UIST_Demo.pdf';
import logo from '../../../assets/images/logos/cityuhk.png';

const project = {
  date: '2026-04',
  selected: true,
  categories: ['expression', 'infrastructure'],
  name: 'CityGaze',
  title: 'An Ambient Social Layer for Situated Sharing on Smart Glasses',
  authors: ['Yuhan Zeng', 'Shengdong Zhao'],
  thumbnails: [thumbnail1, thumbnail2, thumbnail3],
  keywords: ['Head-Mounted Display', 'Social Media', 'Wearable AI Assistant'],
  awards: ['Final Year Project Best Poster Award'],
  links: {
    Thesis: thesis,
    Poster: poster,
    Demo: demo,
  },
  venue: {
    name: 'CityUHK 2026',
    logo,
  },
};

export default project;
