export const PROJECTS_SECTION_META = {
  label: '03 / PROJECTS',
  title: 'Featured Projects',
  subtitle: 'A selection of web applications, an academic safety project, and seminar research.',
};

export const PROJECT_CATEGORIES = ['All', 'Web', 'Academic'];

// Leave `live` or `github` empty when a project does not have a public link.
export const PROJECTS = [
  {
    id: 'recipe-planner',
    title: 'Recipe Planner',
    category: 'Web',
    featured: true,
    summary:
      'A recipe management web application with full CRUD workflows, keyword search, category filtering, and a favourites list backed by JSON Server.',
    image: '/recipe-planner-home.png',
    images: [
      '/recipe-planner-home.png',
      '/recipe-planner-recipes.png',
      '/recipe-planner-favorites.png',
      '/recipe-planner-add.png',
    ],
    stack: ['React', 'Tailwind CSS', 'Axios', 'JSON Server'],
    features: [
      'Add, edit, and delete recipes',
      'Search recipes by keyword',
      'Filter recipes by meal or dish category',
      'Save favourites with localStorage',
    ],
    role: 'Frontend Developer',
    learned:
      'Practiced React CRUD workflows, REST API integration with Axios, and localStorage persistence.',
    github: '',
    live: 'https://recipeplanner-crud.vercel.app/',
  },
  {
    id: 'foodiee',
    title: 'Foodiee',
    category: 'Web',
    featured: false,
    summary:
      'A complete food delivery website with a welcoming hero section, restaurant categories, popular restaurant cards, an about section, and a login interface.',
    image: '/foodiee-home.png',
    images: [
      '/foodiee-home.png',
      '/foodiee-categories.png',
      '/foodiee-about.png',
      '/foodiee-login.png',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    features: [
      'Responsive food delivery landing page',
      'Restaurant category and popular restaurant sections',
      'Promotional offers and restaurant listings',
      'Responsive layouts for different screen sizes',
    ],
    role: 'Frontend Developer',
    learned:
      'Practiced structuring a multi-section website with HTML and CSS and adapting layouts for different screen sizes.',
    github: '',
    live: 'https://abdhugit.github.io/fooddeliverypage_css_html_animation/',
  },
  {
    id: 'smart-helmet-alcohol-detection',
    title: 'Smart Helmet with Alcohol Detection',
    category: 'Academic',
    featured: false,
    summary:
      'An academic two-wheeler safety project focused on helmet-use monitoring and alcohol detection, with smart-lock and rider-alert concepts.',
    image: '/smart-helmet.png',
    stack: ['Embedded Systems', 'Helmet Monitoring', 'Alcohol Detection', 'Rider Safety'],
    features: [
      'Monitors helmet use as part of a rider-safety workflow',
      'Alcohol detection before the ride begins',
      'Smart-lock and alert concepts to discourage unsafe riding',
    ],
    role: 'Academic Project Contributor',
    learned:
      'Explored how helmet-use monitoring and alcohol detection can be applied to improve two-wheeler rider safety.',
    github: '',
    live: '',
  },
  {
    id: 'deepfake-video-detection',
    title: 'Deepfake Video Detection',
    category: 'Academic',
    featured: false,
    summary:
      'An academic seminar exploring deepfake video detection approaches that combine video-level vision transformers with facial feature analysis.',
    image: '/deepfake-detection.webp',
    stack: [
      'Video Vision Transformer',
      'Facial Landmark Patches',
      'Depthwise Separable Convolution',
      'Self-Attention',
    ],
    features: [
      'Studied Video Vision Transformer-based analysis',
      'Explored facial landmark patches for feature representation',
      'Reviewed depthwise separable convolution and self-attention methods',
    ],
    role: 'Academic Seminar Research',
    learned:
      'Studied visual feature extraction and attention-based methods for identifying manipulated video content.',
    github: '',
    live: '',
  },
  {
    id: 'rock-paper-scissors',
    title: 'Rock Paper Scissors',
    category: 'Web',
    featured: false,
    summary:
      'A responsive browser game where players compete against a randomly generated computer choice with live score tracking and clear round results.',
    image: '/rock-paper-scissors.png',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    features: [
      'Interactive Rock, Paper, and Scissors selection',
      'Random computer opponent choices',
      'Live win, loss, and draw score tracking',
      'Responsive and beginner-friendly game interface',
    ],
    role: 'Solo Frontend Developer',
    learned:
      'Practiced JavaScript game logic, DOM updates, random selection, and responsive UI design.',
    github: '',
    live: 'https://abdhugit.github.io/rock-paper-and-scissor/',
  },
];
