import { FaCode, FaCss3Alt, FaServer } from 'react-icons/fa';
import {
  FiClock,
  FiRefreshCw,
  FiTool,
  FiUsers,
} from 'react-icons/fi';
import {
  SiBootstrap,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

export const SKILLS_SECTION_META = {
  label: '02 / SKILLS',
  title: 'Tech Stack & Skills',
  subtitle:
    'Frontend technologies, development fundamentals, and tools I use, alongside the backend skills I am currently developing.',
};

export const SKILL_GROUPS = [
  {
    category: 'Frontend',
    skills: [
      { name: 'React', icon: SiReact, level: 'comfortable' },
      { name: 'JavaScript (ES6+)', icon: SiJavascript, level: 'comfortable' },
      { name: 'HTML5', icon: SiHtml5, level: 'comfortable' },
      { name: 'CSS3', icon: FaCss3Alt, level: 'comfortable' },
      { name: 'Bootstrap', icon: SiBootstrap, level: 'comfortable' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, level: 'comfortable' },
      { name: 'Responsive Design, Flexbox & Grid', icon: FaCss3Alt, level: 'comfortable' },
    ],
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs, level: 'learning' },
      { name: 'Express.js', icon: SiExpress, level: 'learning' },
    ],
  },
  {
    category: 'APIs & JavaScript',
    skills: [
      { name: 'REST API Integration', icon: FaServer, level: 'comfortable' },
      { name: 'Fetch API & Axios', icon: SiJavascript, level: 'comfortable' },
      { name: 'CRUD Operations', icon: FaServer, level: 'comfortable' },
      { name: 'DOM Manipulation', icon: SiJavascript, level: 'comfortable' },
      { name: 'Promises & Async/Await', icon: SiJavascript, level: 'comfortable' },
      { name: 'Array Methods, Objects & Functions', icon: SiJavascript, level: 'comfortable' },
    ],
  },
  {
    category: 'Data & Storage',
    skills: [
      { name: 'MongoDB Fundamentals', icon: SiMongodb, level: 'learning' },
      { name: 'JSON Server', icon: FaServer, level: 'comfortable' },
      { name: 'SQL', icon: FaServer, level: 'learning' },
    ],
  },
  {
    category: 'Programming Languages',
    skills: [
      { name: 'C', icon: FaCode, level: 'comfortable' },
    ],
  },
  {
    category: 'Tools',
    skills: [
      { name: 'Git', icon: SiGit, level: 'comfortable' },
      { name: 'GitHub', icon: SiGithub, level: 'comfortable' },
      { name: 'VS Code', icon: VscVscode, level: 'comfortable' },
    ],
  },
  {
    category: 'Professional Skills',
    skills: [
      { name: 'Teamwork', icon: FiUsers, level: 'comfortable' },
      { name: 'Problem-Solving', icon: FiTool, level: 'comfortable' },
      { name: 'Time Management', icon: FiClock, level: 'comfortable' },
      { name: 'Adaptability', icon: FiRefreshCw, level: 'comfortable' },
    ],
  },
];
