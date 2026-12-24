/** Learning paths for the home page's "Pick your path" selector (Step 5). Each path is an ordered list of topics. */
export type PathStep = { slug: string; why: string };
export type LearningPath = { id: string; label: string; icon: string; blurb: string; steps: PathStep[]; note?: string };

/** What each topic gives you, in one line. Used by every path that includes it. */
export const WHY: Record<string, string> = {
  csharp: 'The language: types, loops, classes, collections.',
  oop: 'Classes, the four pillars, interfaces and SOLID.',
  leetcode: 'Coding problems in C# and JavaScript, by pattern.',
  'react-node': 'JavaScript, HTTP, React, Node and Express.',
  dotnet: 'ASP.NET Core APIs: DI, middleware, EF Core, async.',
  nextjs: 'Routing, Server Components, caching, Server Actions.',
  'ai-engineer': 'Start here: LLMs, APIs, prompting, RAG and agents in small lessons.',
  'ai-fastapi-flask': 'Python APIs with FastAPI, ready for AI work.',
  postgres: 'SQL, joins, indexes and transactions.',
  mongodb: 'Documents, CRUD, aggregation and schema design.',
  messaging: 'Redis, MQTT and Kafka: queues and event streams.',
  cicd: 'Build, test and deploy with GitHub Actions.',
  n8n: 'Automate work between apps with workflows.',
  'genai-rag': 'LLMs, embeddings, RAG and vector databases.',
  'agentic-langchain': 'Agents, tools, memory, LangChain and LangGraph.',
  'voice-ai': 'A real-time voice agent, end to end.',
};

const steps = (...slugs: string[]): PathStep[] => slugs.map((slug) => ({ slug, why: WHY[slug] ?? '' }));

export const PATHS: LearningPath[] = [
  { id: 'fullstack', label: 'Full Stack', icon: '🧱', blurb: 'Frontend to deployment: React and Node, Next.js, both kinds of database, messaging and CI/CD.',
    steps: steps('react-node', 'nextjs', 'postgres', 'mongodb', 'messaging', 'cicd') },
  { id: 'nextjs', label: 'Next.js', icon: '▲', blurb: 'React first, then Next.js, a database and shipping it.',
    steps: steps('react-node', 'nextjs', 'postgres', 'cicd') },
  { id: 'mern', label: 'MERN', icon: '🍃', blurb: 'MongoDB, Express, React and Node, then deployment.',
    steps: steps('react-node', 'mongodb', 'cicd'), note: 'A dedicated MERN topic with a capstone build is planned.' },
  { id: 'ai', label: 'AI Engineer', icon: '🤖', blurb: 'The shortest route to LLM, RAG, agent and voice apps.',
    steps: steps('ai-engineer', 'ai-fastapi-flask', 'genai-rag', 'agentic-langchain', 'voice-ai', 'n8n') },
  { id: 'dotnet', label: '.NET', icon: '🔷', blurb: 'C# from scratch to ASP.NET Core APIs with a database.',
    steps: steps('csharp', 'oop', 'dotnet', 'postgres', 'cicd') },
  { id: 'interviews', label: 'Coding Interviews', icon: '🧩', blurb: 'A language, object-oriented design, then problems by pattern.',
    steps: steps('csharp', 'oop', 'leetcode') },
  { id: 'databases', label: 'Databases', icon: '🗄️', blurb: 'Relational and document databases, then messaging between services.',
    steps: steps('postgres', 'mongodb', 'messaging') },
];
