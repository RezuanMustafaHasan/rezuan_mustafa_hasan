export const email = 'hasanideal2002@gmail.com'
export const phone = '+8801748855331'
export const linkedin = 'https://www.linkedin.com/in/rezuan-mustafa-hasan-ab0ab9242/'
export const github = 'https://github.com/RezuanMustafaHasan'
export const paper =
  'https://github.com/tasmirz/jagoo-bahee/blob/HEAD/output/pdf/2056.pdf'
const ownRepo = (name) => github + '/' + name

export const projects = [
  {
    id: 'bangla-punctuation',
    name: 'Bangla Punctuation Restoration',
    category: 'ML & NLP',
    featured: true,
    description:
      'Restoring punctuation in Bangla text with fine-tuned BanglaBERT and a fastText–BiLSTM baseline.',
    detail:
      'A React interface sends unpunctuated text to an Express API and a Python inference worker. Both models use the same decoder, making it possible to compare how they handle individual punctuation marks.',
    tech: ['BanglaBERT', 'PyTorch', 'React'],
    repo: ownRepo('BERT-BiLSTM-PucntuationRestoration'),
  },
  {
    id: 'jagoo-bahee',
    name: 'Jagoo Bahee',
    category: 'Distributed systems',
    featured: true,
    description:
      'A federated community forum that keeps posts moving when internet connections break.',
    detail:
      'A collaborative research prototype. Forum servers record signed posts locally and synchronize them when a network path becomes available. Our accompanying manuscript evaluates delivery across direct and relayed connections in a controlled testbed.',
    tech: ['Federation', 'Networking', 'Docker'],
    repo: 'https://github.com/tasmirz/jagoo-bahee',
    additional: { url: paper, label: 'Read manuscript' },
  },
  {
    id: 'newsbit',
    name: 'NewsBit',
    category: 'Mobile engineering',
    description:
      'An iPhone news reader with story discussions, saved articles, and a Spring Boot backend.',
    detail:
      'Readers can browse by category, follow other readers, and share stories in direct messages. The SwiftUI client uses Firebase for accounts and social features. A companion Spring Boot service supplies articles and an admin dashboard.',
    tech: ['SwiftUI', 'Firebase', 'Spring Boot'],
    repo: ownRepo('NewsBit'),
    additional: { url: ownRepo('NewsBitAPI'), label: 'Backend repository' },
  },
  {
    id: 'photon',
    name: 'Photon',
    category: 'AI engineering',
    featured: true,
    description:
      'A physics study app for Bangladeshi HSC students, with guided explanations in Bangla and English.',
    detail:
      'The FastAPI tutor uses LangChain to answer questions with the current lesson and conversation history. An early LangGraph prototype saved conversation state in checkpoints. Students can resume lessons and take topic-based quizzes. A separate admin portal manages lessons and images.',
    tech: ['LangChain', 'LangGraph', 'FastAPI', 'React', 'MongoDB'],
    repo: ownRepo('Photon'),
  },
  {
    id: 'mini-marketplace',
    name: 'Mini Marketplace',
    category: 'Web engineering',
    description:
      'A marketplace with separate workflows for buyers, sellers, and administrators.',
    detail:
      'Buyers can browse products, check out, and leave reviews. Sellers manage listings and orders, while administrators manage categories and accounts.',
    tech: ['Spring Boot', 'Thymeleaf', 'PostgreSQL'],
    repo: ownRepo('mini-marketplace'),
  },
  {
    id: 'bloomfolio',
    name: 'Bloomfolio',
    category: 'Web engineering',
    description:
      'A Dhaka Stock Exchange research dashboard and simulated trading platform.',
    detail:
      'Investor and admin portals share market data from a FastAPI service. The interface brings company quotes, price histories, and a simulated portfolio into one place.',
    tech: ['React', 'Express', 'MongoDB', 'FastAPI'],
    repo: ownRepo('Bloomfolio'),
  },
  {
    id: 'bangla-preference',
    name: 'Bangla Preference Dataset',
    category: 'ML & NLP',
    description:
      'A Bangla preference-learning workspace for ranking model responses, training adapters, and comparing their answers under blinded labels.',
    tech: ['QLoRA', 'ORPO', 'DPO', 'Firestore'],
    private: true,
  },
  {
    id: 'wanderlust',
    name: 'Wanderlust',
    category: 'Web engineering',
    description:
      'A rental listing app with photo uploads, property maps, and guest reviews.',
    tech: ['Node.js', 'Express', 'MongoDB'],
    repo: ownRepo('Wanderlust'),
  },
  {
    id: 'parcel-sorting',
    name: 'Parcel Sorting Conveyor',
    category: 'Graphics',
    description:
      'A 3D simulation of a warehouse conveyor, scanner, and sorting gate.',
    tech: ['C++', 'OpenGL'],
    repo: ownRepo('ParcelSortingCoveyorOpenGL'),
  },
  {
    id: 'shologuti',
    name: 'SholoGuti',
    category: 'Game AI',
    description:
      'The traditional Bead 16 board game with three search algorithms and an interactive decision tree.',
    tech: ['React', 'Node.js', 'Game AI'],
    repo: ownRepo('SholoGuti'),
  },
  {
    id: 'stock-analyzer',
    name: 'Stock Analyzer',
    category: 'Web engineering',
    description:
      'A database project for exploring Dhaka Stock Exchange prices, sectors, and market summaries.',
    tech: ['React', 'Express', 'MySQL'],
    repo: ownRepo('Stock-Analyzer'),
  },
  {
    id: 'compiler-ast',
    name: 'Mini Language Interpreter',
    category: 'Compilers',
    description:
      'A compiler lab project that parses a small language into an abstract syntax tree and executes it.',
    tech: ['C', 'Flex', 'Bison'],
    repo: ownRepo('CompilerProjectAST'),
  },
  {
    id: 'therapeia',
    name: 'Therapeia',
    category: 'Web engineering',
    description:
      'An online pharmacy platform with an integrated conversational assistant.',
    tech: ['React', 'Node.js', 'Gemini'],
    repo: 'https://github.com/rezwanahammad/Therapeia',
  },
]
