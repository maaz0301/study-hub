/** Which topics have hands-on labs (the components live in src/components/labs). */
export const LABS: Record<string, { title: string; blurb: string }[]> = {
  dotnet: [
    { title: 'Middleware pipeline', blurb: 'Toggle middleware, send a request and watch it go down and back up.' },
    { title: 'DI lifetimes', blurb: 'See which instances Singleton, Scoped and Transient give you across two requests.' },
    { title: 'LINQ lab', blurb: 'Chain Where, OrderBy, GroupBy, Select and see the C# and the result.' },
  ],
  mongodb: [
    { title: 'Query & aggregation playground', blurb: 'Run real find() filters and aggregation pipelines on sample collections.' },
    { title: 'Index explain simulator', blurb: 'Compare COLLSCAN and IXSCAN on the same query.' },
  ],
  postgres: [
    { title: 'SQL playground (real PostgreSQL)', blurb: 'A real Postgres runs in your browser with a shop database.' },
    { title: 'JOIN visualizer', blurb: 'Pick a join type and see exactly which rows come back.' },
  ],
  'genai-rag': [
    { title: 'Chunking playground', blurb: 'Change chunk size and overlap and see the chunks.' },
    { title: 'Cosine similarity', blurb: 'Drag vectors and watch the similarity change.' },
    { title: 'Mock interview: design scenarios', blurb: 'Pick a system-design scenario, answer in 2 minutes, tick the key points you covered.' },
  ],
  // Redis, MQTT and Kafka were merged into one Messaging topic (Step 2)
  messaging: [
    { title: 'Redis console', blurb: 'A tiny Redis in your browser: strings, lists, hashes, sets, sorted sets, TTL, Pub/Sub and Streams with consumer groups.' },
    { title: 'MQTT topic wildcards', blurb: 'Type a subscription filter with + and # and see which topics match.' },
    { title: 'MQTT QoS simulator', blurb: 'Drop packets on purpose and see how QoS 0, 1 and 2 behave.' },
    { title: 'Kafka partitions and consumer groups', blurb: 'Send keyed messages, watch them land in partitions, and see consumers share (or idle) as you change the counts.' },
  ],
  n8n: [
    { title: 'Workflow runner', blurb: 'Step through a webhook → IF → Edit Fields → Slack workflow with your own data and see each node\'s output.' },
  ],
  cicd: [
    { title: 'CI/CD pipeline simulator', blurb: 'Break lint or tests, switch between pull request and main, and require approval: see what runs and what is skipped.' },
    { title: 'Canary rollout', blurb: 'Send a growing share of traffic to a new version and watch the automatic rollback when it has a bug.' },
  ],
  leetcode: [
    { title: 'Algorithm visualizer', blurb: 'Type your own input and step through two pointers, sliding window, binary search, Kadane, fast/slow and list reversal, with C# and JS code.' },
    { title: 'Big O feel', blurb: 'Slide the input size and see how many steps each complexity needs.' },
  ],
  'agentic-langchain': [
    { title: 'LangGraph agent run', blurb: 'Step through a ReAct agent graph: state, tool calls, failures and a human-approval interrupt.' },
    { title: 'Agentic patterns explorer', blurb: 'Chaining, routing, parallel, orchestrator–workers, evaluator–optimizer, agents and supervisors.' },
  ],
  'voice-ai': [
    { title: 'Pipeline stepper', blurb: 'Walk through the voice agent one micro step at a time.' },
    { title: 'Latency budget & cost', blurb: 'Tune every stage and see time-to-first-audio and monthly cost.' },
  ],
  'react-node': [
    { title: 'Event loop visualizer', blurb: 'Predict the output order of sync code, microtasks and macrotasks.' },
    { title: 'HTTP status explorer', blurb: 'Quiz yourself on the status code for each situation.' },
  ],
  csharp: [{ title: 'Predict the output', blurb: 'Read a lesson’s program and guess what it prints.' }],
  'ai-fastapi-flask': [{ title: 'Request lifecycle', blurb: 'Follow a FastAPI request through middleware, dependencies, validation and the response.' }],
};

/** Featured labs, shown as cards on /labs (and three of them on the home page). */
export const FEATURED_LABS = [
  { slug: 'messaging', href: '/topics/messaging/lab', emoji: '🔴', title: 'Redis console', blurb: 'Type real Redis commands: lists, streams, consumer groups.', cmd: 'XADD orders * userId 7 total 59', color: '#f43f5e' },
  { slug: 'postgres', href: '/topics/postgres/lab', emoji: '🐘', title: 'Real PostgreSQL', blurb: 'A full Postgres running inside your browser tab.', cmd: 'SELECT city, SUM(total) FROM orders GROUP BY 1', color: '#3b82f6' },
  { slug: 'leetcode', href: '/topics/leetcode/lab', emoji: '🧩', title: 'Algorithm visualizer', blurb: 'Type your own input and watch the pointers move.', cmd: 'L→ 1 3 4 6 8 11 ←R   sum = 10 ✓', color: '#eab308' },
  { slug: 'agentic-langchain', href: '/topics/agentic-langchain/lab', emoji: '🤖', title: 'LangGraph agent run', blurb: 'Step through an agent: tools, failures, human approval.', cmd: 'agent → create_refund → ⏸ approve?', color: '#f97316' },
  { slug: 'dotnet', href: '/topics/dotnet/lab', emoji: '🔷', title: 'Middleware pipeline', blurb: 'Reorder ASP.NET middleware and send a request.', cmd: 'UseAuthentication → UseAuthorization → 200 OK', color: '#6366f1' },
  { slug: 'cicd', href: '/topics/cicd/lab', emoji: '🚀', title: 'CI/CD pipeline simulator', blurb: 'Break a test and see which stages are skipped.', cmd: 'push → lint ✓ test ✗ → build skipped', color: '#0ea5e9' },
  { slug: 'n8n', href: '/topics/n8n/lab', emoji: '⚙️', title: 'n8n workflow runner', blurb: 'Step through a workflow and see every node\'s JSON.', cmd: 'Webhook → IF budget > 1000 → Slack', color: '#ea4b71' },
  { slug: 'mongodb', href: '/topics/mongodb/lab', emoji: '🍃', title: 'MongoDB playground', blurb: 'Run aggregation pipelines on sample data.', cmd: 'db.orders.aggregate([{ $match: … }])', color: '#22c55e' },
];
