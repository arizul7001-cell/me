import { UserProfile, ServiceItem, ProjectItem, TestimonialItem, QuizQuestion } from '../types';

export const heroBgAsset = '/src/assets/images/hero_background_1786073555163.jpg';
export const profileAvatarAsset = '/src/assets/images/boy_avatar_ariunjin_1786074006603.jpg';

export const initialProfile: UserProfile = {
  name: 'ARIUNJIN',
  fullName: 'Б. Ариунжин',
  title: 'JUNIOR CODER & GAME DEVELOPER',
  slogan: 'СУР. БҮТЭЭ. ТОГЛО.',
  subSlogan: 'Сайн уу! Намайг Б. Ариунжин гэдэг. Би 11 настай, сурагч хүү бөгөөд код бичих, тоглоом хөгжүүлэх дуртай. Хичээлийнхээ хажуугаар Street Fighter веб тоглоом, интерактив төслүүд, Roblox Studio ба React ашиглан сонирхолтой бүтээлүүд хийдэг.',
  bio: 'Би Street Fighter (Vibe Fighter) болон бусад интерактив веб тоглоомуудыг JavaScript, Canvas, Python, React ашиглан бүтээдэг 11 настай сэргэлэн кодчин хүү юм. Шинэ технологи хурдан сурдаг, ирээдүйн программ хангамжийн инженер.',
  age: 11,
  experienceYear: 3,
  hobbies: ['RobloxStudio & Minecraft', 'Street Fighter тоглоом хөгжүүлэлт', 'Сагсан бөмбөг', 'Аниме (Naruto, Pokémon)', 'Lego ба Робот угсрах'],
  favoriteMusic: ['Anime Openings', 'Street Fighter OST & Lofi Beats', 'Imagine Dragons', 'A-Sound'],
  favoriteMoviesAnime: ['Naruto Shippuden', 'Street Fighter II', 'Pokémon', 'Teenage Mutant Ninja Turtles', 'Spider-Man'],
  skills: [
    'Street Fighter (2D Canvas Game)',
    'Scratch & Python',
    'HTML, CSS & JS (Vercel Deploy)',
    'React & Tailwind',
    'Roblox Studio Lua',
    '2D Game Physics & Audio'
  ],
  stats: {
    experience: '2023 оноос',
    projectsCount: '15+',
    studentsCount: '30+',
    satisfactionRate: '100%'
  },
  contact: {
    email: 'ariunjin.coder@gmail.com',
    phone: '+976 8811-9988',
    location: 'Улаанбаатар хот, Монгол улс',
    github: 'https://github.com',
    facebook: 'https://facebook.com',
    linkedin: 'https://linkedin.com',
    telegram: 'https://t.me'
  }
};

export const defaultServices: ServiceItem[] = [
  {
    id: 's1',
    title: 'Веб Хөгжүүлэлт & UI/UX Design',
    subtitle: 'Өндөр борлуулалт, конверстой дижитал нүүр хуудас',
    description: 'Орчин үеийн хэрэглэгчийн зан төлөвт тохирсон, маш хурдан ажиллагаатай, бүх төхөөрөмжид тохирсон (Responsive) вебсайт ба веб аппликейшн бүтээх үйлчилгээ.',
    iconName: 'Layout',
    features: [
      'Конверс өндөрLanding Page систем',
      'Pixel-perfect Figma-аас кодонд шилжүүлэх',
      'SEO & Хурдны оновчлол (95+ Lighthouse Score)',
      'Төлбөрийн систем & API холболт'
    ],
    highlightTag: 'Хамгийн эрэлттэй'
  },
  {
    id: 's2',
    title: 'Full-stack & Мэдээллийн Систем',
    subtitle: 'Найдвартай Backend, Өгөгдлийн сан ба AI боломжууд',
    description: 'Бизнесийн процессуудыг автоматжуулах, өгөгдлийн аюулгүй байдлыг хангасан сервер, бааз ба Gemini AI загвар интеграци.',
    iconName: 'Cpu',
    features: [
      'Node.js / TypeScript REST & GraphQL API',
      'Firebase & SQL өгөгдлийн сангийн архитектур',
      'Gemini AI болон Chatbot интеграци',
      'Автоматжуулалт ба Cloud хөгжүүлэлт'
    ]
  },
  {
    id: 's3',
    title: 'Codely Academy - Сургалт ба Менторшип',
    subtitle: 'Ирээдүйн программист ба хүүхдүүдэд зориулсан хөтөлбөр',
    description: 'Програмчлалын сэтгэлгээг бага наснаас нь хөгжүүлэх, практик дээр суурилсан кодчилолын сургалт ба карьерын зөвлөгөө.',
    iconName: 'GraduationCap',
    features: [
      'Хүүхэд багачуудад зориулсан Logic & Coding',
      'Junior-оос Senior хүртэлх менторшип',
      'Бодит төсөл дээр ажиллах дадлага',
      'CV & Ярилцлагын бэлтгэл'
    ]
  }
];

export const defaultProjects: ProjectItem[] = [
  {
    id: 'p-sf',
    title: 'Street Fighter (Vibe Fighter) 2D Live Game',
    category: 'Game',
    description: 'Vercel дээр байршсан 2 тоглогчийн тулаант 2D Street Fighter веб тоглоом. Төрөл бүрийн цохилт, комбо, үсрэлт, цусны оноо тоолох физик хөдөлгүүртэй.',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000&auto=format&fit=crop',
    tags: ['JavaScript', 'Canvas 2D', 'Fighting Game', 'Vercel'],
    demoUrl: 'https://vibe-fighter-lake.vercel.app/',
    isPremium: true,
    metrics: 'Live Playable'
  },
  {
    id: 'p3',
    title: 'Anime & Manga Emoji Guesser Game',
    category: 'Game',
    description: 'Аниме сонирхогчдод зориулсан Emoji таавар, 15 секундын хугацаат интерактив mini-game аппликейшн.',
    image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=1000&auto=format&fit=crop',
    tags: ['React', 'Interactive', 'Tailwind', 'Quiz'],
    demoUrl: '#games',
    metrics: '1,000+ Тоглосон'
  },
  {
    id: 'p1',
    title: 'Interactive Discovery - Lithos Earth',
    category: 'Landing Page',
    description: '3D интерактив ба уран сайхны анимац бүхий байгаль орчны дижитал платформ.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop',
    tags: ['Three.js', 'React', 'Tailwind', 'Motion'],
    isPremium: true,
    metrics: '+180% идэвх'
  },
  {
    id: 'p2',
    title: 'Vanguard World-Class Digital Collective',
    category: 'Design',
    description: 'Гэйминг ба веб3 брэндэд зориулсан кинематик, бараан сэдэвт дижитал агентлаг.',
    image: heroBgAsset,
    tags: ['UI/UX Design', '3D Graphics', 'Dark Theme'],
    isPremium: true,
    metrics: 'Design Award'
  },
  {
    id: 'p4',
    title: 'Clarity Core Analytics Platform',
    category: 'App',
    description: 'Бизнесийн аналитик, дата визуалчлал ба AI тайлан үүсгэгч веб апп.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop',
    tags: ['React', 'TypeScript', 'Recharts', 'Express'],
    isPremium: true,
    metrics: '99.9% Uptime'
  },
  {
    id: 'p5',
    title: 'Prisma Visual Identity Platform',
    category: 'Landing Page',
    description: 'Мэргэжлийн дижитал бүтээгчдэд зориулсан портфолио систем.',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1000&auto=format&fit=crop',
    tags: ['Fullstack', 'SEO Engine', 'Stripe'],
    metrics: '$50k+ борлуулалт'
  }
];

export const defaultTestimonials: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Г. Мөнх-Эрдэнэ',
    role: 'Үүсгэн байгуулагч & CEO',
    company: 'TechFlow Mongolia',
    comment: 'Баясгалан бидний веб платформыг шинэчилснээр манай борлуулалтын шилжилт (Conversion rate) шууд 42%-иар өссөн. Мэргэжлийн өндөр түвшинд, цагтаа чанартай гүйцэтгэсэн!',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
    rating: 5
  },
  {
    id: 't2',
    name: 'Б. Номин-Эрдэнэ',
    role: 'Codely Academy Сурагчийн Аав',
    company: 'Эцэг эхийн төлөөлөл',
    comment: 'Хүү маань Баясгалан багшийн кодчилолын сургалтад сууснаас хойш цахим тоглоом тоглох биш, өөрөө тоглоом хийж эхэлсэн! Хүүхдэд урам зориг өгөх чадвар нь гайхалтай.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    rating: 5
  },
  {
    id: 't3',
    name: 'А. Батзориг',
    role: 'Product Lead',
    company: 'Nomad Digital Studio',
    comment: 'UI/UX мэдрэмж, кодын цэвэр бүтэц, хурдан хариу үйлдэл. Баясгалан бол техникийн болон дизайны талыг хоёуланг нь гүн ойлгодог ховор инженер.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
    rating: 5
  }
];

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "The Witcher зохиол ба тоглоомын төв баатар болох Геральт аль сургуулийн (School) витчер вэ?",
    options: ["School of the Wolf (Cпө)", "School of the Cat (Муур)", "School of the Viper (Могой)", "School of the Bear (Бавгай)"],
    correctIndex: 0,
    hint: "Биедээ чонын толгойтой сахиус зүүдэг!",
    category: "Gaming"
  },
  {
    id: 2,
    question: "Naruto аниме дээр Коноха тосгоны 4-р Хокагэ Минато-гийн чихэнд чимэг болсон хамгийн хурдан техник юу вэ?",
    options: ["Rasengan", "Flying Raijin (Нисдэг Райжин)", "Chidori", "Shadow Clone"],
    correctIndex: 1,
    hint: "Шар гялбаа нэрээрээ алдартай!",
    category: "Anime"
  },
  {
    id: 3,
    question: "React карцад хувьсагчийн өөрчлөлтийг хянаж UI-г дахин сануулах үндсэн Hook юу вэ?",
    options: ["useEffect", "useMemo", "useState", "useRef"],
    correctIndex: 2,
    hint: "Төлөв хадгалах хамгийн анхны hook!",
    category: "Tech"
  },
  {
    id: 4,
    question: "Teenage Mutant Ninja Turtles (Нинжа яст мэлхийнүүд)-ийн мастер буюу хархны нэрийг хэн гэдэг вэ?",
    options: ["Shredder", "Splinter (Сплинтер)", "Donatello", "Krang"],
    correctIndex: 1,
    hint: "Ухаантай, тулааны урлагийн мастер харх!",
    category: "Anime"
  },
  {
    id: 5,
    question: "TypeScript хэл дээр JavaScript-ээс ялгарах хамгийн гол давуу тал юу вэ?",
    options: ["Static Type Checking (Тогтмол төрөл шалгах)", "Зөвхөн браузер дээр ажиллах", "CSS хурдан бичих", "Бааз руу шууд холбогдох"],
    correctIndex: 0,
    hint: "Алдааг код ажиллахаас өмнө илрүүлдэг!",
    category: "Tech"
  }
];
