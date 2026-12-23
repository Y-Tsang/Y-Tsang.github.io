import barcelona from '../assets/images/photo/Barcelona_Spain.JPG';
import bergen from '../assets/images/photo/Bergen_Norway.JPG';
import chi2025 from '../assets/images/photo/CHI2025.JPG';
import chi2026 from '../assets/images/photo/CHI2026.jpg';
import copenhagen from '../assets/images/photo/Copenhagen_Denmark.JPG';
import cscw2025 from '../assets/images/photo/CSCW2025.JPG';
import helsinki from '../assets/images/photo/Helsinki_Finland.JPG';
import kamakura from '../assets/images/photo/Kamakura_Japan.jpg';
import lund from '../assets/images/photo/Lund_Sweden.JPG';
import reykjavik from '../assets/images/photo/Reykjavik_Iceland.JPG';
import stockholm from '../assets/images/photo/Stockholm_Sweden.JPG';
import tokyo from '../assets/images/photo/Tokyo_Japan.jpg';
import uist2026 from '../assets/images/photo/UIST2026.jpg';
import yokohama from '../assets/images/photo/Yokohama_Japan.jpg';

const showcase = {
  games: {
    intro: 'I enjoy video games for the way they let me step inside imagined worlds and feel their atmosphere through interaction. Here are a few that have stayed with me.',
    items: [
      { title: 'Clash Royale', creator: 'Supercell', link: 'https://clashroyale.com/' },
      { title: 'Minecraft', creator: 'Mojang Studios', link: 'https://www.minecraft.net/' },
      { title: 'OPUS', creator: 'SIGONO', link: 'https://www.sigono.com/' },
    ],
  },
  books: {
    intro: 'I recommend these books to anyone beginning their journey into HCI, or into research more broadly. In quiet but lasting ways, they changed how I understand the world.',
    items: [
      { title: 'Design Methods', creator: 'Amy J. Ko', link: 'https://faculty.washington.edu/ajko/books/design-methods/' },
      { title: 'Dear Data', creator: 'Giorgia Lupi, Stefanie Posavec', link: 'https://www.dear-data.com/theproject' },
      { title: 'Navigate the World of HCI Research', creator: 'Shengdong Zhao', link: 'https://www.shengdongzhao.com/book/' },
    ],
  },
  music: {
    intro: 'Some melodies stay longer than the moments they belong to. Here are a few I return to again and again.',
    spotifyIds: ['7Jartabvap5nlDW9IGXrPd', '3V5K580G9CVnn6h2q6B0PV', '4cktbXiXOapiLBMprHFErI'],
  },
  photos: {
    intro: 'I wander through the world with a camera in hand, collecting glimpses of places, journeys, and moments along the way.',
    items: [
      { place: 'Barcelona, Spain', image: barcelona },
      { place: 'Bergen, Norway', image: bergen },
      { place: 'Copenhagen, Denmark', image: copenhagen },
      { place: 'Helsinki, Finland', image: helsinki },
      { place: 'Kamakura, Japan', image: kamakura },
      { place: 'Lund, Sweden', image: lund },
      { place: 'Reykjavik, Iceland', image: reykjavik },
      { place: 'Stockholm, Sweden', image: stockholm },
      { place: 'Tokyo, Japan', image: tokyo },
      { place: 'Yokohama, Japan', image: yokohama },
      { place: 'Detroit, MI, USA', image: uist2026 },
      { place: 'Barcelona, Spain', image: chi2026 },
      { place: 'Yokohama, Japan', image: chi2025 },
      { place: 'Bergen, Norway', image: cscw2025 },
    ],
  },
};

export default showcase;
