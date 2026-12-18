import repositories from './repositories.json' with { type: 'json' }

export function sourceUrl(id, path = 'README.md', revision) {
  const { repo, commit } = repositories[id]
  return (
    'https://github.com/' +
    repo +
    '/blob/' +
    (revision ?? commit) +
    '/' +
    path.split('/').map(encodeURIComponent).join('/')
  )
}

// Each row links skills to a source and can pin an earlier revision.
export const evidence = [
  ['Programming', 'bangla-punctuation', 'bert/model.py', ['Python']],
  ['Programming', 'compiler-ast', 'parser_runtime.c', ['C']],
  ['Programming', 'parcel-sorting', 'src/FactorySimulation.cpp', ['C++']],
  [
    'Programming',
    'mini-marketplace',
    'src/main/java/com/hasan/marketplace/service/impl/OrderServiceImpl.java',
    ['Java', 'Object-oriented programming'],
  ],
  ['Programming', 'newsbit', 'NewsBit/NewsFeedService.swift', ['Swift']],
  ['Programming', 'wanderlust', 'controllers/listing.js', ['JavaScript']],
  ['Programming', 'stock-analyzer', 'backend2/schema.sql', ['SQL']],
  ['Programming', 'bangla-punctuation', 'client/index.html', ['HTML']],
  ['Programming', 'bangla-punctuation', 'client/src/styles.css', ['CSS']],
  [
    'Language models',
    'bangla-punctuation',
    'bert/train.py',
    ['NumPy', 'scikit-learn'],
  ],
  [
    'Language models',
    'bangla-punctuation',
    'bert/model.py',
    ['BanglaBERT', 'PyTorch', 'Hugging Face Transformers', 'Subword alignment'],
  ],
  [
    'Language models',
    'bangla-punctuation',
    'bilstm/README.md',
    ['fastText', 'BiLSTM'],
  ],
  [
    'Language models',
    'bangla-preference',
    'preference_finetuning/train_orpo.py',
    ['ORPO', 'QLoRA', 'PEFT', 'TRL', '4-bit quantization'],
  ],
  [
    'Language models',
    'bangla-preference',
    'tigerllm_recovery/train_dpo.py',
    ['DPO'],
  ],
  ['Language models', 'therapeia', 'README.md', ['Gemini API integration']],
  [
    'Language models',
    'photon',
    'docs/ARCHITECTURE.md',
    ['LangChain', 'Lesson-grounded generation'],
  ],
  [
    'Language models',
    'photon',
    'FastAPI/graph/simple_graph.py',
    ['LangGraph'],
    '54624cf567efcbc6786a7ffb51f96b382792bf05',
  ],
  [
    'Evaluation & algorithms',
    'bangla-preference',
    'README.md',
    ['Blinded preference annotation', 'Pairwise agreement'],
  ],
  [
    'Evaluation & algorithms',
    'bangla-punctuation',
    'README.md',
    ['Macro-F1 evaluation', 'Sequence labeling'],
  ],
  [
    'Evaluation & algorithms',
    'shologuti',
    'backend/src/ai/minimax.js',
    ['Minimax', 'Alpha-beta pruning'],
  ],
  [
    'Evaluation & algorithms',
    'shologuti',
    'backend/src/ai/mcts.js',
    ['Monte Carlo tree search'],
  ],
  [
    'Evaluation & algorithms',
    'shologuti',
    'backend/src/ai/iddfs.js',
    ['Iterative deepening'],
  ],
  [
    'Web & mobile',
    'photon',
    'docs/ARCHITECTURE.md',
    ['React', 'Vite', 'Node.js', 'Express', 'FastAPI'],
  ],
  [
    'Web & mobile',
    'newsbit',
    'NewsBit/NewsFeedService.swift',
    ['SwiftUI', 'Combine'],
  ],
  [
    'Web & mobile',
    'newsbit-api',
    'README.md',
    ['Spring Boot', 'Spring Security', 'REST APIs'],
  ],
  ['Web & mobile', 'photon', 'FastAPI/main.py', ['Pydantic']],
  ['Web & mobile', 'mini-marketplace', 'README.md', ['Thymeleaf', 'Bootstrap']],
  [
    'Web & mobile',
    'wanderlust',
    'README.md',
    ['EJS', 'Mapbox', 'Passport', 'Joi'],
  ],
  [
    'Data & storage',
    'mini-marketplace',
    'README.md',
    ['PostgreSQL', 'Spring Data JPA', 'H2'],
  ],
  [
    'Data & storage',
    'stock-analyzer',
    'backend2/services/stockScraper.js',
    ['Web scraping', 'Cheerio'],
  ],
  [
    'Data & storage',
    'stock-analyzer',
    'backend2/schema.sql',
    ['MySQL', 'Relational schema design'],
  ],
  [
    'Data & storage',
    'wanderlust',
    'README.md',
    ['MongoDB', 'Mongoose', 'Cloudinary'],
  ],
  [
    'Data & storage',
    'newsbit',
    'README.md',
    ['Cloud Firestore', 'Firebase Authentication'],
  ],
  [
    'Data & storage',
    'bloomfolio',
    'services/market-data/provider.py',
    ['Market-data integration', 'Response caching'],
  ],
  [
    'Graphics & systems',
    'parcel-sorting',
    'README.md',
    ['OpenGL', 'GLFW', 'GLM', 'Shadow mapping'],
  ],
  ['Graphics & systems', 'parcel-sorting', 'shaders/basic.frag', ['GLSL']],
  [
    'Graphics & systems',
    'compiler-ast',
    'README.md',
    ['Flex', 'Bison', 'Abstract syntax trees'],
  ],
  [
    'Graphics & systems',
    'jagoo-bahee',
    'final-paper/IEEE-conference-template-062824/iccit2026-paper-camera-ready.tex',
    [
      'Federated systems',
      'Network emulation',
      'Latency measurement',
      'gRPC federation',
    ],
  ],
  [
    'Testing & delivery',
    'photon',
    'e2e/workflows.spec.mjs',
    ['Playwright', 'End-to-end testing'],
  ],
  [
    'Testing & delivery',
    'mini-marketplace',
    'README.md',
    ['Docker', 'Docker Compose', 'Maven', 'Render'],
  ],
  [
    'Testing & delivery',
    'mini-marketplace',
    '.github/workflows/ci.yml',
    ['GitHub', 'GitHub Actions'],
  ],
  ['Testing & delivery', 'bangla-punctuation', 'README.md', ['Git', 'Git LFS']],
  ['Testing & delivery', 'parcel-sorting', 'CMakeLists.txt', ['CMake']],
  [
    'Testing & delivery',
    'bangla-preference',
    'preference_finetuning/README.md',
    ['Google Compute Engine', 'Cloud Storage'],
  ],
]

export const skillGroups = new Map()
for (const [group, id, path, skills, revision] of evidence) {
  if (!skillGroups.has(group)) skillGroups.set(group, [])
  for (const name of skills) {
    skillGroups.get(group).push({ name, id, path, revision })
  }
}

export function skillsCSV() {
  const rows = [
    [
      'Category',
      'Skill',
      'Repository',
      'Evidence file',
      'Revision',
      'Access',
      'Source URL',
    ],
  ]
  for (const [category, id, path, names, revision] of evidence) {
    const { repo, commit } = repositories[id]
    for (const skill of names)
      rows.push([
        category,
        skill,
        repo,
        path,
        revision ?? commit,
        id === 'bangla-preference' ? 'Private' : 'Public',
        sourceUrl(id, path, revision),
      ])
  }
  return (
    rows
      .map((row) =>
        row.map((value) => '"' + value.replaceAll('"', '""') + '"').join(','),
      )
      .join('\r\n') + '\r\n'
  )
}
