export const profile = {
  name: 'P. Dinesh',
  fullName: 'P. Dinesh',
  role: 'Python Backend Developer',
  focus: 'Generative AI Developer',
  location: 'Tiruppur, Tamil Nadu, India',
  email: 'dinadinesh9384@gmail.com',
  phone: '9384752893',
  github: 'https://github.com/dinadinesh9384-alt',
  intro: [
    "I'm P. Dinesh, a Software Developer with practical experience in Python backend development, ERP customization, database-driven applications, and business workflow automation.",
    "I began my academic journey with a Bachelor's degree in English Literature and developed my technical foundation through professional software development training and hands-on projects.",
    'My professional experience helped me understand how software solves real-world business problems, from implementing backend functionality to automating business workflows and developing reporting systems.',
    'My journey has since expanded into Generative AI and Agentic AI, including LLMs, Retrieval-Augmented Generation (RAG), LangChain, MCP, prompt engineering, and multi-agent systems.',
    'I enjoy understanding how technologies work beneath the surface and transforming technical concepts into practical software and intelligent applications.',
  ],
  heroCopy:
    'I build practical software solutions and intelligent systems, combining software engineering with Python, Generative AI, and Agentic AI.',
  contactCopy:
    "I'm interested in building meaningful software, exploring emerging AI technologies, and solving real-world problems through engineering.",
};

export const milestones = [
  { date: '2022—2025', label: "Bachelor's degree", detail: 'English Literature', icon: 'book' },
  { date: 'May—Nov 2025', label: 'Python Full Stack Development', detail: 'Professional training', icon: 'terminal' },
  { date: 'Dec 2025—Jun 2026', label: 'Junior Python / Django Developer', detail: 'Software engineering', icon: 'code' },
  { date: '2026', label: 'Exploring intelligent systems', detail: 'Generative AI · RAG · MCP · Agentic AI · modern AI development tools', icon: 'sparkles' },
];

export const experienceHighlights = [
  'Worked directly with two client companies through on-site visits twice a week.',
  'Collected business requirements and translated workflows into ERP functionality.',
  'Developed Lead Management workflows and core Master modules.',
  'Customized quotation and reporting functionality.',
  'Automated the Lead → Quotation → Sales process.',
  'Reduced manual Excel-based task time from approximately 30 seconds to under 10 seconds.',
  'Trained approximately 15–20 staff members per client.',
  'Developed operational reports using Jasper Reports.',
  'Promoted to lead a new ERP project within the first month, coordinating development tasks.',
];

export const businessFlow = [
  'Client requirements',
  'Business analysis',
  'ERP customization',
  'Database & backend',
  'Reporting',
  'Implementation',
];

export const projects = [
  {
    number: '01',
    name: 'CODEWISE',
    label: 'Multi-Agent · Analysis',
    title: 'Multi-Agent Repository Intelligence System',
    description:
      'An AI-powered codebase analysis platform that uses an eight-agent workflow to understand, analyze, and review software repositories.',
    features: [
      'Repository structure analysis',
      'Business logic analysis using AI',
      'Code quality and security analysis',
      'Migration planning',
      'AI-assisted patch proposals and test planning',
      'Final review with evidence validation',
      'Repository-based question answering',
    ],
    stack: ['Python', 'Django REST Framework', 'React', 'LangGraph', 'LangChain', 'Gemini', 'SQLite', 'PostgreSQL'],
    github: 'https://github.com/dinadinesh9384-alt/Codewise',
    visual: 'codewise',
  },
  {
    number: '02',
    name: 'BOOKMIND',
    label: 'Discovery · Books',
    title: 'Book Discovery Application',
    description:
      'A book discovery application designed to help users explore and find books based on their interests.',
    features: ['Book discovery'],
    stack: ['Python', 'Flask', 'Open Library API'],
    github: 'https://github.com/dinadinesh9384-alt/BookMindAI',
    visual: 'books',
  },
  {
    number: '03',
    name: 'MYFINTRACK',
    label: 'Android · In Development',
    title: 'Personal Finance Management Android Application',
    description:
      'An Android personal finance management application designed to help users track income, expenses, manage accounts, monitor budgets, and organize their financial activities.',
    features: [
      'Income and expense tracking',
      'Account management and money transfers',
      'Budget and financial goal management',
      'Transaction history and categories',
      'Financial charts and summaries',
      'Offline-first data storage',
      'CSV export and privacy-focused balance visibility',
    ],
    stack: ['Kotlin', 'Jetpack Compose', 'SQLite', 'Android'],
    github: 'https://github.com/dinadinesh9384-alt/MyFinTrack',
    visual: 'myfintrack',
  },
  {
    number: '04',
    name: 'SKETCHAI',
    label: 'Canvas · Recognition',
    title: 'AI-Powered Drawing Recognition',
    description:
      'An experimental application where users draw on a digital canvas and AI analyzes and identifies the drawing.',
    features: ['Interactive drawing experience', 'AI drawing analysis and recognition'],
    stack: ['Digital canvas', 'AI recognition'],
    github: null,
    visual: 'sketch',
  },
  {
    number: '05',
    name: 'DOCUMENT RAG SYSTEM',
    label: 'Retrieval · Grounded answers',
    title: 'Retrieval-Augmented Generation Application',
    description:
      'A document-based question-answering application that enables users to upload documents, retrieve relevant information using semantic search, and generate context-aware answers.',
    features: [
      'PDF and text document ingestion', 'Document chunking', 'Embedding generation',
      'FAISS vector indexing', 'Semantic retrieval', 'Gemini-based response generation',
      'Source filename and page references',
    ],
    stack: ['Python', 'Flask', 'FAISS', 'Sentence Transformers', 'Gemini API', 'LangChain'],
    github: null,
    visual: 'rag',
  },
  {
    number: '06',
    name: 'ERP IMPLEMENTATION',
    label: 'Business workflows',
    title: 'ERP Workflow Automation & Customization',
    description:
      'Practical ERP development and implementation experience involving client requirements, Lead Management, quotations, sales workflows, master modules, Jasper Reports, training, and business process automation.',
    features: [
      'Client requirements', 'Lead Management', 'Quotations and sales workflows',
      'Master modules', 'Jasper Reports', 'Staff training', 'Business process automation',
    ],
    stack: ['Python', 'ERP customization', 'Jasper Reports', 'Business workflows'],
    github: null,
    visual: 'erp',
  },
];

export const generativeAiTopic = {
  id: 'generative-ai',
  name: 'Generative AI',
  eyebrow: '00 / GENERATION LAYER',
  summary: 'Generative AI applications use models to create new content from prompts and relevant context.',
  detail:
    'A practical Generative AI application combines model integration, prompt design, relevant context, and application logic. Developers shape inputs, request generated text or answers, and validate outputs for the task. Common uses include conversational interfaces, document question answering, summaries, and discovery tools.',
  workflow: ['Input & context', 'Model integration', 'Generated output', 'Validation & application'],
  technologies: ['LLMs', 'Prompt Engineering', 'RAG', 'AI application development'],
};

export const aiTopics = [
  {
    id: 'llm',
    name: 'LLMs',
    eyebrow: '01 / MODEL LAYER',
    summary: 'Language models turn tokenized context into a probability-guided next-token sequence.',
    detail:
      'A language model receives tokens, reasons over the context window, and generates a response one token at a time. Embeddings represent meaning in a vector space; inference is the process of producing the output.',
    workflow: ['Prompt', 'Tokens', 'Model inference', 'Response'],
    technologies: ['Tokenization', 'Embeddings', 'Context windows', 'Inference'],
  },
  {
    id: 'rag',
    name: 'RAG',
    eyebrow: '02 / KNOWLEDGE LAYER',
    summary: 'Retrieval-Augmented Generation connects a model response to relevant source material.',
    detail:
      'RAG ingests documents, splits them into chunks, embeds each chunk, and indexes the vectors. A query retrieves semantically similar passages, which are added to the model context so the response can stay grounded and cite sources.',
    workflow: ['Documents', 'Chunking', 'Embeddings', 'Vector Database', 'Retrieval', 'LLM', 'Grounded Response'],
    technologies: ['FAISS', 'Sentence Transformers', 'Semantic search', 'Citations'],
  },
  {
    id: 'langchain',
    name: 'LangChain',
    eyebrow: '03 / ORCHESTRATION LAYER',
    summary: 'Composable building blocks connect prompts, models, retrievers, documents and tools.',
    detail:
      'A LangChain application can combine prompt templates and model integrations with document loaders, text splitters, retrievers, chains and tools. Each component represents an explicit step in an application workflow.',
    workflow: ['Load', 'Split', 'Retrieve', 'Prompt', 'Model'],
    technologies: ['Prompt templates', 'Loaders', 'Splitters', 'Chains', 'Tools'],
  },
  {
    id: 'mcp',
    name: 'MCP',
    eyebrow: '04 / CONNECTIVITY LAYER',
    summary: 'Model Context Protocol standardizes how AI applications discover context and tools.',
    detail:
      'An MCP client connects an AI application to an MCP server. Servers can expose tools and resources; the client discovers the available capabilities and sends protocol-shaped requests. A real connection is not running in this portfolio demo.',
    workflow: ['AI Application', 'MCP Client', 'MCP Protocol', 'MCP Server', 'Available Tools', 'External Applications'],
    technologies: ['Client/server', 'Tool discovery', 'Tool execution', 'Resources'],
  },
  {
    id: 'agents',
    name: 'Agentic AI',
    eyebrow: '05 / ACTION LAYER',
    summary: 'An agent can choose and sequence tools in response to a multi-step request.',
    detail:
      'An agent workflow can alternate between interpreting a request, selecting an action, executing an available tool and observing its result. Orchestration frameworks such as LangGraph help represent controlled, stateful, multi-step flows.',
    workflow: ['User Request', 'Agent', 'Decision', 'Tool Selection', 'Tool Execution', 'Observation', 'Final Response'],
    technologies: ['Tool calling', 'Orchestration', 'LangGraph', 'Multi-agent concepts'],
  },
  {
    id: 'prompt',
    name: 'Prompt Engineering',
    eyebrow: '06 / INSTRUCTION LAYER',
    summary: 'Structured context and clear instructions make model requests easier to interpret.',
    detail:
      'Prompt design can use zero-shot or few-shot examples, role-based prompting, chain-of-thought concepts expressed as appropriate high-level step guidance, structured outputs, and context engineering. Prompt optimization means refining instructions against the task and its results.',
    workflow: ['Goal', 'Context', 'Instructions', 'Examples', 'Output format'],
    technologies: ['Zero-shot', 'Few-shot', 'Role-based prompting', 'Structured output', 'Context engineering', 'Prompt optimization'],
  },
];

export const skills = [
  { name: 'Programming', items: ['Python', 'JavaScript', 'Java', 'SQL'], index: '01' },
  { name: 'Backend', items: ['Django', 'Flask', 'REST APIs', 'AJAX'], index: '02' },
  { name: 'Frontend', items: ['HTML', 'CSS', 'Bootstrap', 'Tailwind CSS'], index: '03' },
  { name: 'Databases', items: ['Microsoft SQL Server', 'MySQL', 'MongoDB'], index: '04' },
  { name: 'Generative AI', items: ['Generative AI', 'LLMs', 'RAG', 'Embeddings', 'LangChain', 'Prompt Engineering', 'FAISS', 'Chroma'], index: '05' },
  { name: 'Agentic AI & Systems', items: ['MCP', 'AI Tools', 'Agentic AI', 'LangGraph', 'Multi-Agent Systems', 'Agent Orchestration', 'Tool Calling'], index: '06' },
  { name: 'Tools & Engineering', items: ['Git', 'GitHub', 'Jasper Reports', 'Tkinter', 'ERP Customization'], index: '07' },
];

export const education = [
  {
    type: 'EDUCATION',
    title: 'B.A. English Literature',
    place: 'June 2022 — May 2025',
    extra: null,
  },
  {
    type: 'CERTIFICATION',
    title: 'Python Full Stack Development',
    place: 'Kongu Institute of Computer Education (KICE Infosystems), Tiruppur',
    extra: 'May 2025 — November 2025 · Grade A+',
  },
];

export const coursework = [
  'Python', 'HTML', 'CSS', 'JavaScript', 'AJAX', 'Git/GitHub', 'Tkinter',
  'Flask', 'Django', 'REST API', 'MySQL', 'MongoDB',
];
