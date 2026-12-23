import thumbnail from './material/thumbnail.jpg';
import logo from './material/cscw2025.png';

const project = {
  date: '2025-10',
  selected: true,
  categories: ['expression'],
  name: 'ThingMoji',
  title: 'User-Captured Cut-Outs For In-Stream Visual Communication',
  authors: ['Erzhen Hu', 'Qian Wan', 'Changkong Zhou', 'Md Aashikur Rahman Azim', 'Piaohong Wang', 'Xingyi Hu', 'Yuhan Zeng', 'Zhicong Lu', 'Seongkook Heo'],
  thumbnails: [thumbnail],
  keywords: ['Live-Streaming', 'Video-Mediated Communication', 'One-To-Many Communication', 'Shared Narrative'],
  links: {
    Paper: 'https://dl.acm.org/doi/10.1145/3757676',
    GitHub: 'https://github.com/ecruhue/thingmoji',
  },
  venue: {
    name: 'ACM CSCW 2025',
    fullName: 'The ACM Conference on Computer-Supported Cooperative Work and Social Computing',
    logo,
  },
};

export default project;
