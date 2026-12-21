import profilePlaceholder from '../assets/profile-placeholder.svg';

// Hero section copy kept separate from JSX
// TODO: Drop your real photo at `public/profile.jpg` (also supports .jpeg, .png, .webp)
export const HERO_DATA = {
  greeting: "Hi, I'm",
  name: 'Abdulla Anas',
  role: 'Frontend Developer | Aspiring MERN Stack Developer',
  intro:
    'I am a B.Tech Computer Science graduate based in Kerala, India, with hands-on experience building responsive web applications using HTML, CSS, JavaScript, and React. I am currently pursuing MERN Stack Development training at Luminar Technolab and looking for an opportunity to grow as a Frontend or MERN Stack Developer.',
  availability: 'Open to frontend & MERN Stack opportunities',
  profileImage: {
    fallbackSrc: profilePlaceholder,
    candidatePaths: [
      '/profile.jpg',
      '/profile.jpeg',
      '/profile.png',
      '/profile.webp',
    ],
    alt: 'Abdulla Anas — MERN Stack Developer',
    badgeTop: 'MERN Stack',
    badgeBottom: 'Kerala, India',
  },
};
