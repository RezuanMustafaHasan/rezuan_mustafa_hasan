const paperDir = 'final-paper/IEEE-conference-template-062824/'
const report = 'Therapia/ISD_Project_Report[1].pdf'

export const figures = {
  gaps: [
    'word-gaps.webp',
    'The annotation scheme assigns punctuation to spaces between words, including the boundaries at the ends of a sentence.',
    'bangla-punctuation',
    'report/assets/gap_annotation.png',
  ],
  models: [
    'punctuation-models.webp',
    'Model architecture from the project report. Each model builds word representations before predicting punctuation at word boundaries.',
    'bangla-punctuation',
    'report/assets/model_architecture.png',
  ],
  federation: [
    'federation.webp',
    'Figure 1 from the camera-ready manuscript shows how a local write reaches the federation and how another server checks it.',
    'jagoo-bahee',
    paperDir + 'figures-v2/fig1-system-architecture-camera.pdf',
  ],
  study: [
    'preference-study.webp',
    'A simplified view of the three-response annotation task. Each assigned prompt keeps the same blinded mapping as the annotator saves and revisits it.',
    'bangla-preference',
    'README.md',
  ],
  feed: [
    '../newsbit-feed.jpg',
    'The iPhone feed combines article data from the news service with entry points for discussion and saving a story.',
    'newsbit',
    'images/news_home.png',
  ],
  tutor: [
    'photon.webp',
    'The lesson chat renders a worked physics example. This repository capture used a fixed test-provider response.',
    'photon',
    'docs/screenshots/chat-demo.png',
  ],
  market: [
    'marketplace-architecture.webp',
    'The repository’s architecture diagram situates the web interface, application logic, and database.',
    'mini-marketplace',
    'images/architecture-diagram.png',
  ],
  orders: [
    'marketplace-schema.webp',
    'The entity diagram connects accounts, products, orders, and order items. An order item records the price at purchase.',
    'mini-marketplace',
    'images/ER.png',
  ],
  quotes: [
    'bloomfolio.webp',
    'The stock-detail screen plots GP price history and shows which dates the data service actually returned.',
    'bloomfolio',
    'docs/screenshots/stock-details.png',
  ],
  stays: [
    'wanderlust.webp',
    'The catalog as rendered with the repository’s sample rental listings.',
    'wanderlust',
    'docs/screenshots/listings.png',
  ],
  conveyor: [
    'parcel-flow.webp',
    'The overhead view from the graphics report follows the conveyor through the sorting gate to its two exits.',
    'parcel-sorting',
    'docs/report/assets/top_flow.png',
  ],
  board: [
    'shologuti.webp',
    'The project’s board and analysis panel place the current position alongside the controls used to inspect a search.',
    'shologuti',
    'presentation_build/scratch/assets/sholo-guti-ai/board-and-panel-wide.png',
  ],
  sql: [
    'stock-schema.webp',
    'Selected relationships redrawn from schema.sql. A stock has one current market-information row and can have many annual earnings records.',
    'stock-analyzer',
    'backend2/schema.sql',
  ],
  tree: [
    'expression-tree.webp',
    'A worked example derived from the grammar. Multiplication binds more tightly, so the right child of the addition is a multiplication subtree.',
    'compiler-ast',
    'parser.y',
  ],
  pharmacy: [
    'therapeia-dataflow.webp',
    'The data-flow diagram from the team’s design report groups the customer, catalog, and order workflows.',
    'therapeia',
    report,
  ],
}

// Sources are relative to the reviewed revision. A third tuple entry identifies a companion repository.
export const notes = [
  {
    id: 'bangla-punctuation',
    kind: 'Research',
    title: 'Where does the punctuation go?',
    summary:
      'How two models predict marks at word boundaries, and what changes when every gap in a sentence has to be right.',
    sections: [
      [
        'Predicting the gap',
        'In unpunctuated Bangla text, the words are already present. The missing information is what comes before the first word, between two words, or after the last one. The project represents each of those gaps with up to four ordered punctuation slots. A stop label tells the renderer when the sequence is complete. This representation can keep more than one mark at the same boundary.',
        'gaps',
      ],
      [
        'Giving both models the same task',
        'BanglaBERT splits words into smaller tokens. Its encoder pools those pieces back to the word level. The baseline starts with frozen, 300-dimensional fastText word vectors and passes them through a bidirectional LSTM. Both produce gap predictions for a common decoder and renderer. That makes a comparison of their outputs easier to interpret.',
        'models',
      ],
      [
        'What the validation scores measure',
        'BanglaBERT reached 68.58% macro-F1, compared with 50.32% for the BiLSTM. Macro-F1 gives each punctuation class equal weight. When a sentence earned credit only if every gap matched the reference, the scores were 83.74% and 77.81%. The repository also reports results on a previously used benchmark. The validation figures here keep that exploratory comparison separate.',
      ],
    ],
    sources: [
      ['Evaluation table', 'README.md'],
      [
        'Model and training notes',
        'report_materials/report_materials/README.md',
      ],
      ['Word alignment implementation', 'bert/model.py'],
    ],
  },
  {
    id: 'jagoo-bahee',
    kind: 'Research',
    title: 'What happens to a forum post when the route disappears?',
    summary:
      'A route-cut experiment measured delivery over a direct connection and then through a relay in the same running testbed.',
    sections: [
      [
        'An experiment with two routes',
        'A partial outage can leave a community server reachable inside its own network even after it loses a direct route to another server. The question in Islands of Reach was whether a post accepted locally would still arrive at its destination. The co-authors used Jagoo Bahee and a single-host Docker testbed so the source and destination shared a clock.',
        'federation',
      ],
      [
        'Following a dependency chain',
        'Each trial introduced a fresh author certificate, a community record, and a signed post. The receiving server needed the preceding records to interpret the post. The researchers sent 20 chains with the direct route intact, cut that route, and sent 20 new chains through the relay. They timed the interval between the source and destination recording each post.',
      ],
      [
        'Delivery and delay',
        'All 20 chains arrived in each condition. Median post delivery rose from 735 milliseconds on the direct route to 1,732 milliseconds through the relay. That extra second matters even when the final delivery count is identical. Both figures describe one controlled topology with a surviving route. A field deployment would need evidence about the routes and outages users actually encounter.',
      ],
    ],
    sources: [
      ['Camera-ready paper', paperDir + 'iccit2026-paper-camera-ready.tex'],
      ['Project overview', 'PROJECT-OVERVIEW.md'],
    ],
  },
  {
    id: 'bangla-preference',
    kind: 'Research',
    title: 'Comparing Bangla answers under blinded labels',
    summary:
      'How Shobdo connects ranked model responses, preference fine-tuning, and a held-out comparison that annotators can resume.',
    sections: [
      [
        'Keeping identity out of the ranking',
        'For each sampled prompt, the workspace assigns anonymous labels to the candidate responses. An annotator can put A, B, and C in order without seeing model names or the automated ranking. Saving the mapping with the assignment keeps the labels stable when the annotator returns. The original response files and the human judgments have separate storage paths.',
        'study',
      ],
      [
        'What agreement means',
        'Three ranked answers yield three pairwise decisions. If two rankings differ only in their middle and last answers, they still agree on two pairs and on the winner. A full-order score counts the same example as a disagreement. The workspace reports all three views, so a reviewer can distinguish a reversal at the top from a small change lower down.',
      ],
      [
        'Evaluating an adapter',
        'The training pipeline builds disjoint preference splits and trains a quantized adapter with ORPO. A separate TigerLLM experiment uses DPO. For the held-out comparison, the base model and its adapter answer the same 100 prompts. The evaluation interface allows A, B, or a tie. Human choices and automated votes are tracked separately, which lets a reviewer compare judgments without treating one as a substitute for the other.',
      ],
    ],
    sources: [
      ['Annotation workspace', 'README.md'],
      [
        'ORPO training and matched evaluation',
        'preference_finetuning/README.md',
      ],
      ['DPO experiment', 'tigerllm_recovery/README.md'],
    ],
  },
  {
    id: 'newsbit',
    kind: 'Engineering',
    title: 'The two data paths behind a NewsBit story',
    summary:
      'One iPhone screen brings together a paginated news service and a social layer backed by Firestore.',
    sections: [
      [
        'Opening the feed',
        'When a reader chooses a category, the SwiftUI client asks the news service for the relevant articles. The Spring Boot backend owns article records, filtering, search, and pagination. Its web dashboard lets an editor manage those records independently of a mobile app release. A reader can therefore change feeds without the phone downloading the whole catalog.',
        'feed',
      ],
      [
        'Opening the conversation',
        'Reading a story and discussing it touch different data. Firebase Authentication supplies the reader identity. Firestore stores social activity such as favorites, comments, follows, and messages. Sharing a story in a conversation brings its article reference into that social layer. The article service can continue serving the same story to other readers with different saved items and discussions.',
      ],
      [
        'Where to follow the implementation',
        'NewsFeedService.swift defines the article fields the phone expects, including the title, source, full text, and optional image URL. The companion Java repository exposes the category and article endpoints and uses Spring Data JPA with PostgreSQL. Looking at the service and the client together shows which changes belong in the API contract and which belong in the reading interface.',
      ],
    ],
    sources: [
      ['Swift feed service', 'NewsBit/NewsFeedService.swift'],
      ['Social features and screenshots', 'README.md'],
      ['Java API and admin dashboard', 'README.md', 'newsbit-api'],
    ],
  },
  {
    id: 'photon',
    kind: 'Engineering',
    title: 'How Photon remembers a physics lesson',
    summary:
      'Following one student question from a React lesson through the tutor service and back to a saved conversation.',
    sections: [
      [
        'A question belongs to a lesson',
        'A student studying force can ask a follow-up in Bangla or English. The student-facing Express API authenticates the request and forwards the student identity and lesson context to FastAPI. The Python service loads the lesson and conversation history before constructing the request to the language model. The selected chapter gives a short follow-up question a concrete subject.',
        'tutor',
      ],
      [
        'Returning to unfinished work',
        'The tutor saves structured responses and lesson state in MongoDB. A student can resume after a service restart. A separate admin interface edits the same lesson collection, so subsequent tutor requests can pick up a corrected explanation. Image files live in Cloudinary, while their descriptions and lesson associations stay with the lesson data.',
      ],
      [
        'Testing the path through the system',
        'The project’s browser tests use a deterministic provider for sample model output. A fixed explanation lets the test check that equations render, the response appears in the chat, and the lesson state is saved. The repository documents which screenshots use that fixture, making it possible to inspect the integration independently of variations in a live model response.',
      ],
    ],
    sources: [
      ['Request flow and storage', 'docs/ARCHITECTURE.md'],
      ['Screenshot provenance', 'docs/TESTING.md'],
      ['Browser workflows', 'e2e/workflows.spec.mjs'],
    ],
  },
  {
    id: 'mini-marketplace',
    kind: 'Engineering',
    title: 'What a marketplace order needs to remember',
    summary:
      'Tracing a checkout through Spring Boot shows why an order item stores both a product reference and a price.',
    sections: [
      [
        'A price that survives a catalog edit',
        'A buyer chooses an item at its current price. If the seller edits tomorrow’s catalog, yesterday’s purchase still needs to add up. During checkout, the order service reads the product, checks the requested quantity, and copies the current price into the order item. It multiplies that captured price by the quantity to calculate the line total.',
        'orders',
      ],
      [
        'Order creation in the service layer',
        'The service creates the line items, updates product stock, totals the order, and saves it for the buyer. Controllers expose these actions through the web interface and REST endpoints. Spring Data JPA maps the project’s entities to PostgreSQL. This layout gives the web form and API a common place to enforce the checkout rules.',
        'market',
      ],
      [
        'Different views of one purchase',
        'A buyer can retrieve their own order. A seller’s view depends on whether the order includes a product belonging to that seller. The service also checks allowed status changes. The repository’s order service and controller tests give a reviewer two practical entry points for examining those rules.',
      ],
    ],
    sources: [
      [
        'Order service',
        'src/main/java/com/hasan/marketplace/service/impl/OrderServiceImpl.java',
      ],
      [
        'Order service tests',
        'src/test/java/com/hasan/marketplace/service/impl/OrderServiceImplTest.java',
      ],
      ['Architecture and data model', 'README.md'],
    ],
  },
  {
    id: 'bloomfolio',
    kind: 'Engineering',
    title: 'When a simulated trade fills only part of an order',
    summary:
      'Bloomfolio connects real DSE market records to a virtual order book with exact-price matching.',
    sections: [
      [
        'Finding a counterparty',
        'A new order looks for pending orders for the same trading code at the same asking price. The matching service selects the opposite side of the book, excludes the submitting account, and sorts candidate orders by creation time and serial. An order can therefore execute against several counterparties before its requested quantity is filled.',
      ],
      [
        'Working out the executable quantity',
        'Suppose one account wants ten shares and the matching seller has four. The service also checks the buyer’s available purchase power and the seller’s actual holding. It uses the smallest of these limits. For a four-share fill, it updates the portfolios and leaves the unfilled quantity pending. All balances and positions in this workflow are simulated.',
      ],
      [
        'The chart follows a separate path',
        'The FastAPI adapter supplies exchange-derived quotes and history to both portals. Charts show the available coverage dates. When a source request fails, the adapter can reuse a saved response with a stale indicator. A visitor can inspect the provenance of a displayed quote separately from how a simulated order was matched.',
        'quotes',
      ],
    ],
    sources: [
      ['Order matching code', 'services/api/routes/TradeExecution.js'],
      ['Architecture and data flow', 'docs/architecture.md'],
      ['Market-data adapter', 'services/market-data/provider.py'],
    ],
  },
  {
    id: 'wanderlust',
    kind: 'Engineering',
    title: 'From a rental listing form to a pin on the map',
    summary:
      'How text, photo uploads, location data, and ownership fit together in a server-rendered rental catalog.',
    sections: [
      [
        'One form, several destinations',
        'A listing contains a description, nightly price, location, and photo. The Express application validates the submitted fields. Multer handles the upload, Cloudinary stores the image, and MongoDB holds the listing record. EJS uses that record to render the page. Keeping the media file and its catalog entry separate lets the catalog store a reference to the image.',
        'stays',
      ],
      [
        'Turning a location into a map',
        'The creation workflow geocodes the supplied location through Mapbox. The detail page can then display the stored coordinates alongside the listing, reviews, and nightly price. The original location text still gives readers a meaningful description even when they are scanning several properties in a list.',
      ],
      [
        'Who can change a listing',
        'Passport establishes the signed-in user and the listing keeps an owner reference. Edit and delete actions check ownership. Reviews have their own authors, so a guest who writes a review can remove that review without acquiring edit access to the property. These two relationships are worth following separately in the listing and review controllers.',
      ],
    ],
    sources: [
      ['Listing controller', 'controllers/listing.js'],
      ['Review controller', 'controllers/review.js'],
      ['Sessions, uploads, and maps', 'README.md'],
    ],
  },
  {
    id: 'parcel-sorting',
    kind: 'Engineering',
    title: 'Keeping twelve parcels moving through one gate',
    summary:
      'A C++ simulation coordinates a two-level conveyor, scanner, and sorting gate independently of its OpenGL renderer.',
    sections: [
      [
        'Tracing a parcel',
        'A parcel travels along the upper belt, drops onto the lower one, and pauses at the scanner before it enters the sorting gate. Blue parcels take one lane and orange parcels the other. The overhead view makes the branching route easier to follow than the same machine viewed from floor level.',
        'conveyor',
      ],
      [
        'Sharing a gate',
        'A rotating gate can serve only one parcel at a time. The simulation tracks its reservation and accounts for parcel size when maintaining the queue. Parcels that reach a bin are counted and reused from a pool of twelve. A single object therefore has a repeated lifecycle from entry through delivery.',
      ],
      [
        'Inspecting motion and rendering separately',
        'FactorySimulation.cpp owns movement and routing, with tests that run independently of a graphics window. The renderer adds the factory geometry, filtered shadows, and switchable Phong and Gouraud shading. Camera presets and pause controls let a viewer inspect a transfer or compare how the same machinery is lit.',
      ],
    ],
    sources: [
      ['Simulation implementation', 'src/FactorySimulation.cpp'],
      ['Simulation tests', 'tests/FactorySimulationTests.cpp'],
      ['Graphics report', 'docs/report/conveyor_sorting_report.pdf'],
    ],
  },
  {
    id: 'shologuti',
    kind: 'Engineering',
    title: 'Three ways to choose a move in SholoGuti',
    summary:
      'The same board and move generator let minimax, iterative deepening, and Monte Carlo search approach a position differently.',
    sections: [
      [
        'Representing the board',
        'In Bead 16, a legal step follows a connection between two board positions. A capture jumps over an adjacent opponent to an empty position beyond. Storing these connections as an adjacency list gives each search agent the same legal moves. The React interface exposes the board alongside controls for inspecting a decision.',
        'board',
      ],
      [
        'Scoring a position',
        'The minimax heuristic weighs the difference in piece count most heavily, then available captures and mobility. A search can therefore prefer a move that opens a capture even before a piece is taken. Alpha-beta pruning skips branches that cannot change the current choice. The iterative-deepening agent explores successive depth limits and uses a different policy for the opponent within that search.',
      ],
      [
        'Sampling possible futures',
        'The Monte Carlo agent selects and expands a node, plays a rollout, and feeds the outcome back into the tree. Revisiting a promising branch improves its estimate. Exploring a less-visited branch can reveal a stronger move. The decision-tree view makes this difference between a sampled search and a depth-limited evaluation visible on a particular position.',
      ],
    ],
    sources: [
      ['Board representation', 'backend/src/board.js'],
      ['Minimax', 'backend/src/ai/minimax.js'],
      ['Monte Carlo search', 'backend/src/ai/mcts.js'],
      ['Search methods', 'README.md'],
    ],
  },
  {
    id: 'stock-analyzer',
    kind: 'Engineering',
    title: 'Modeling an exchange snapshot in MySQL',
    summary:
      'A trading code identifies a company, but one quote, several years of earnings, and a sector summary have different shapes.',
    sections: [
      [
        'Starting from the trading code',
        'The stocks table contains one row per trading code. It stores identity fields such as the company name and sector. Related tables refer to its numeric key. This lets an Express endpoint assemble a detailed company view and also lets a dashboard summarize a sector without repeating the same identity fields in every financial record.',
        'sql',
      ],
      [
        'One current quote, many reporting periods',
        'The market_information table uses stock_id as both its primary key and a foreign key. A stock therefore has at most one current market-information record, with an as-of date. Audited earnings use a row per company and year. A unique constraint on that combination prevents two annual records from describing the same reporting period.',
      ],
      [
        'The boundary of the scraper',
        'A separate service extracts fields from exchange webpages before they enter MySQL. The React dashboard reads stored records through the API. If the upstream page layout changes, ingestion can need repair while previously collected records still retain their dates. That distinction matters when interpreting a dashboard built from periodic snapshots.',
      ],
    ],
    sources: [
      ['MySQL schema', 'backend2/schema.sql'],
      ['Exchange scraper', 'backend2/services/stockScraper.js'],
      ['Backend routes', 'backend2/README.md'],
    ],
  },
  {
    id: 'compiler-ast',
    kind: 'Engineering',
    title: 'How a small interpreter reads an expression',
    summary:
      'Following a line of code through Flex, Bison, and a C runtime makes operator precedence visible.',
    sections: [
      [
        'From characters to tokens',
        'Consider the expression 2 + 3 * 4. Flex recognizes numeric literals and operator symbols, and passes tokens to the parser. The scanner also tracks source lines so an invalid token can be reported where it occurred. At this stage the input has recognizable parts, but it still needs a structure that defines their relationships.',
      ],
      [
        'The tree determines the answer',
        'The Bison grammar gives multiplication higher precedence than addition. Its semantic actions build an abstract syntax tree with addition at the root and multiplication on the right. Evaluating the two children of the root produces 2 and 12, so the expression yields 14. Parentheses can change that tree while using the same literal values.',
        'tree',
      ],
      [
        'Checks that need a runtime',
        'The C evaluator also handles declarations, assignments, function calls, and loop control. A variable used before declaration or a call with the wrong number of arguments raises a semantic error. The sample programs separate basic types, control flow, functions, and failures, giving a reviewer small examples to trace through the grammar and runtime.',
      ],
    ],
    sources: [
      ['Token definitions', 'lexer.l'],
      ['Grammar and precedence', 'parser.y'],
      ['Tree evaluator', 'parser_runtime.c'],
    ],
  },
  {
    id: 'therapeia',
    kind: 'Engineering',
    title: 'Following a pharmacy order from catalog to fulfillment',
    summary:
      'The team’s system design connects a customer storefront, an administrative workflow, and a product-aware chat interface.',
    sections: [
      [
        'Two views of the same order',
        'A customer browses products, builds a cart, and checks the status of an order. An administrator manages inventory and updates the order as it moves through fulfillment. The team’s design report diagrams the data passed between these participants. Reading it alongside the application helps connect each screen to the records it uses.',
        'pharmacy',
      ],
      [
        'Catalog and account data',
        'The React interface calls an Express API backed by MongoDB and Mongoose. Product images use Cloudinary. The application distinguishes customer and administrator sessions, allowing catalog and order-management actions to use their own authorization checks. The cart, catalog, and order history each use the same product identity for a different purpose.',
      ],
      [
        'Where chat fits',
        'The Gemini integration supports a general conversation and a product-specific context. A question from a product page can carry the identity of that item into the assistant. This is an interface capability documented by the project. The design report also helps distinguish proposed workflows, such as payment handling, from functionality documented in the implemented storefront.',
      ],
    ],
    sources: [
      ['Team design report', report],
      ['Application features and stack', 'README.md'],
    ],
  },
]
