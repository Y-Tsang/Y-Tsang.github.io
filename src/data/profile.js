import cityuhkLogo from '../assets/images/logos/cityuhk.png';
import hkustLogo from '../assets/images/logos/hkust.png';
import InlineLogo from '../components/ui/InlineLogo';
import Link from '../components/ui/Link';

const profile = {
  name: 'Yuhan Zeng (Tsang)',
  authorName: 'Yuhan Zeng',
  socials: [
    { label: 'Email', href: 'mailto:yhzeng3-c@my.cityu.edu.hk', icon: 'fas fa-envelope' },
    { label: 'Google Scholar', href: 'https://scholar.google.com/citations?hl=en&user=YUwnL1IAAAAJ', icon: 'ai ai-google-scholar' },
    { label: 'X', href: 'https://x.com/_YuhanZeng_', icon: 'fab fa-x-twitter' },
    { label: 'GitHub', href: 'https://github.com/Y-Tsang', icon: 'fab fa-github' },
  ],
  bio: (
    <>
      I am an incoming Master's student in the <Link link="https://cse.hkust.edu.hk/">Department of Computer Science and Engineering</Link> at <Link link="https://hkust.edu.hk/">HKUST</Link><InlineLogo src={hkustLogo} alt="HKUST logo" />. Before that, I did my undergraduate studies in the <Link link="https://www.cs.cityu.edu.hk/">Department of Computer Science</Link> at <Link link="https://www.cityu.edu.hk/">CityUHK</Link><InlineLogo src={cityuhkLogo} alt="CityUHK logo" />, where I was a <Link link="https://www.cityu.edu.hk/cityuhktiger/">Talents Programme</Link> student and was supervised by Prof. <Link link="https://shengdongzhao.com/">Shengdong Zhao</Link>. I am expected to obtain my degree with First Class Honours standing. I design intent-centered technologies that help people express their intent, negotiate it with one another, and ultimately build a more intelligent society together.
    </>
  ),
  openings: (
    <>
      I am actively seeking <strong>PhD positions (Fall 2028)</strong> and <strong>visiting opportunities</strong> to work on Human-Computer Interaction (HCI) and Artificial Intelligence (AI). I am also open to collaboration in either formal or informal settings. Please feel free to reach out if you are looking for students or open to collaboration!
    </>
  ),
  aboutName: 'I use both “Zeng” and “Tsang” as romanizations of my surname. “Zeng” follows Mandarin pinyin, while “Tsang” reflects Cantonese in my hometown Shenzhen and Hong Kong.',
};

export default profile;
