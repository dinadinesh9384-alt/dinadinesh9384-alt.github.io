import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Check, ChevronDown, CircleHelp, Code2, Database, FileText, Play, Radio, Search, Sparkles, Terminal, Wrench } from 'lucide-react';
import { motion } from 'framer-motion';

const sampleChunks = [
  { id: 'C-01', label: 'Context', text: 'Retrieval-augmented generation combines a language model with relevant information from an external knowledge source.', vector: [0.12, 0.9, 0.18, 0.22] },
  { id: 'C-02', label: 'Indexing', text: 'Documents can be divided into smaller chunks, converted into embeddings, and organized in a vector index.', vector: [0.2, 0.34, 0.92, 0.2] },
  { id: 'C-03', label: 'Retrieval', text: 'A query embedding can retrieve semantically related document chunks to add useful context to the prompt.', vector: [0.1, 0.82, 0.32, 0.6] },
  { id: 'C-04', label: 'Citations', text: 'Keeping source metadata with each chunk makes it possible to show filenames and page references alongside answers.', vector: [0.68, 0.2, 0.18, 0.92] },
];
function vectorizeQuery(query: string): number[] {
  const normalized = query.toLowerCase();
  if (/\b(source|citation|cite|page|filename)\b/.test(normalized)) return [0.68, 0.2, 0.18, 0.92];
  if (/\b(chunk|document|embedding|vector|index|split)\b/.test(normalized)) return [0.2, 0.34, 0.92, 0.2];
  return [0.1, 0.82, 0.32, 0.6];
}
const cosine = (a: number[], b: number[]) => {
  const dot = a.reduce((sum, n, i) => sum + n * b[i], 0);
  const normA = Math.sqrt(a.reduce((sum, n) => sum + n * n, 0));
  const normB = Math.sqrt(b.reduce((sum, n) => sum + n * n, 0));
  return dot / (normA * normB);
};

function RagExplorer() {
  const [query, setQuery] = useState('How does RAG retrieve useful context?');
  const [retrieved, setRetrieved] = useState(true);
  const ranked = useMemo(() => {
    const queryVector = vectorizeQuery(query);
    return sampleChunks.map((chunk) => ({ ...chunk, score: cosine(chunk.vector, queryVector) })).sort((a, b) => b.score - a.score);
  }, [query]);
  const result = ranked.slice(0, 2);
  return (
    <article className="demo-card rag-demo">
      <div className="demo-card-head"><div className="demo-icon"><Database size={17} /></div><div><span>01 / QUERY → RETRIEVAL → SIMILARITY RANKING → GROUNDED RESPONSE</span><h3>RAG Explorer</h3></div><span className="local-tag">LOCAL DEMO</span></div>
      <p className="demo-intro">Follow a question through a tiny document index. Embedding vectors and ranking are illustrative; no embedding model or LLM is called.</p>
      <label className="input-label" htmlFor="rag-query">SAMPLE QUERY</label>
      <div className="demo-query-row"><input id="rag-query" value={query} onChange={(event) => { setQuery(event.target.value); setRetrieved(false); }} /><button className="mini-button" type="button" onClick={() => setRetrieved(true)}><Search size={15} /> RETRIEVE</button></div>
      <div className="rag-grid">
        <div className="rag-column"><div className="micro-heading"><FileText size={13} /> SAMPLE DOCUMENT / 4 CHUNKS</div><div className="chunk-list">{sampleChunks.map((chunk) => <div className={`chunk-item ${retrieved && result.some((item) => item.id === chunk.id) ? 'is-retrieved' : ''}`} key={chunk.id}><span>{chunk.id} · {chunk.label}</span><p>{chunk.text}</p></div>)}</div></div>
        <div className="rag-column"><div className="micro-heading"><Sparkles size={13} /> TOY VECTOR SPACE</div><div className="vector-map" aria-label="Illustrative four-axis embedding visualization"><span className="vector-axis axis-one">RETRIEVAL</span><span className="vector-axis axis-two">CONTEXT</span>{sampleChunks.map((chunk, index) => <span key={chunk.id} className={`vector-point point-${index + 1} ${retrieved && result.some((item) => item.id === chunk.id) ? 'is-hot' : ''}`} aria-label={chunk.id}>{chunk.id.slice(-2)}</span>)}</div><div className="micro-heading retrieved-heading"><Search size={13} /> TOP MATCHES</div><div className="retrieval-rank">{retrieved ? result.map((chunk) => <div key={chunk.id} className="rank-row"><span>{chunk.id}</span><span className="rank-bar"><i style={{ width: `${Math.round(chunk.score * 100)}%` }} /></span><b>{chunk.score.toFixed(2)}</b></div>) : <p className="placeholder-line">Adjust the question, then run local retrieval.</p>}</div></div>
      </div>
      <div className="grounded-answer"><div className="answer-label"><Sparkles size={13} /> GROUNDED SAMPLE RESPONSE <span>NO MODEL CALLED</span></div><p>{retrieved ? `RAG retrieves relevant passages for the prompt. Here, ${result[0].id} explains chunk retrieval, while ${result[1].id} provides supporting context.` : 'Run the local retrieval example to inspect the selected context.'}</p><small>Illustrative source: rag-guide.pdf · pp. 1–2</small></div>
    </article>
  );
}

const tools = [
  { name: 'search_documents', purpose: 'Find passages in a document collection', input: 'query: “retrieval context”', result: '2 sample passages found in rag-guide.pdf' },
  { name: 'get_project_status', purpose: 'Read a project’s status summary', input: 'project: “sample-service”', result: 'Sample status: 4 modules active · all local checks passing' },
  { name: 'format_citation', purpose: 'Format source details into a citation', input: 'source: rag-guide.pdf · page 2', result: 'Sample citation: rag-guide.pdf, p. 2' },
];

function McpExplorer() {
  const [selected, setSelected] = useState(0);
  const [ran, setRan] = useState(false);
  const tool = tools[selected];
  return (
    <article className="demo-card mcp-demo">
      <div className="demo-card-head"><div className="demo-icon"><Wrench size={17} /></div><div><span>02 / TOOL DISCOVERY → INPUT SCHEMA → INVOCATION → RESULT</span><h3>MCP Tool Explorer</h3></div><span className="sim-tag">SIMULATED</span></div>
      <p className="demo-intro">A small client/server walkthrough of discovering a tool, preparing input, and reading a result. Nothing leaves this page.</p>
      <div className="mcp-architecture" aria-label="AI application connects through an MCP client and protocol to a server and its tools"><span>AI APP</span><ArrowRight size={13} /><span>MCP CLIENT</span><ArrowRight size={13} /><span>MCP SERVER</span><ArrowRight size={13} /><span>TOOLS</span></div>
      <div id="tool-select-label" className="input-label">DISCOVERED TOOLS</div>
      <div className="tool-list" role="group" aria-labelledby="tool-select-label">
        {tools.map((item, index) => <button key={item.name} type="button" className={`tool-option ${selected === index ? 'is-selected' : ''}`} onClick={() => { setSelected(index); setRan(false); }} aria-pressed={selected === index}><span className="tool-option-icon"><Terminal size={14} /></span><span><b>{item.name}</b><small>{item.purpose}</small></span><ChevronDown size={14} /></button>)}
      </div>
      <div className="tool-input-box"><div><span>EXAMPLE INPUT</span><code>{tool.input}</code></div><button className="mini-button" type="button" onClick={() => setRan(true)}><Play size={14} /> INVOKE SIMULATION</button></div>
      {ran && <motion.div className="tool-result" initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}><Check size={14} /><div><span>SIMULATED RESULT</span><p>{tool.result}</p></div></motion.div>}
    </article>
  );
}

const agentSteps = ['Reason about request', 'Act with a tool call', 'Observe returned output', 'Decide next step', 'Final response'];

function buildAgentSummary(rawTask: string): string {
  const cleaned = rawTask.trim() || 'your sample task';
  const lower = cleaned.toLowerCase();
  if (/\b(rag|document|pdf|chunk|embedding|citation|retriev)\b/.test(lower)) {
    return 'Identified a retrieval task: would chunk documents, run semantic search over embeddings, and draft a citation-backed answer.';
  }
  if (/\b(code|repo|repository|security|bug|review|patch|test)\b/.test(lower)) {
    return 'Identified a codebase analysis task: would inspect structure, flag quality or security issues, and propose reviewable test/patch suggestions.';
  }
  if (/\b(mcp|tool|server|schema|api)\b/.test(lower)) {
    return 'Identified a tool-orchestration task: would discover available MCP tools, validate the input schema, invoke the simulated call, and format the result.';
  }
  if (/\b(budget|expense|income|finance|money|account)\b/.test(lower)) {
    return 'Identified a financial tracking task: would categorize income and expenses, check account balances, and summarize budget progress.';
  }
  return `Identified a general multi-step request (“${cleaned}”): would break it into subtasks, select appropriate tools, verify the observation, and return a structured summary.`;
}

function AgentExplorer() {
  const [task, setTask] = useState('Find the main stages in a document RAG workflow.');
  const [current, setCurrent] = useState(-1);
  const timers = useRef<number[]>([]);
  useEffect(() => () => {
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
  }, []);
  const start = () => {
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
    setCurrent(0);
    agentSteps.forEach((_, index) => timers.current.push(window.setTimeout(() => setCurrent(index), index * 520)));
  };
  return (
    <article className="demo-card agent-demo">
      <div className="demo-card-head"><div className="demo-icon"><Radio size={17} /></div><div><span>03 / REASON → ACT → OBSERVE → DECISION → FINAL RESPONSE</span><h3>Agent Workflow</h3></div><span className="sim-tag">SIMULATED</span></div>
      <p className="demo-intro">Enter an example task. The visual sequence is an illustration only—it does not use tools or perform an external action.</p>
      <label className="input-label" htmlFor="agent-task">EXAMPLE REQUEST</label>
      <div className="agent-input-row"><textarea id="agent-task" rows={2} maxLength={240} value={task} onChange={(event) => { setTask(event.target.value); setCurrent(-1); }} /><button className="mini-button" type="button" onClick={start}><Play size={14} /> RUN FLOW</button></div>
      <div className="agent-timeline" aria-live="polite">{agentSteps.map((step, index) => <div className={`agent-step ${index <= current ? 'is-done' : ''} ${index === current ? 'is-current' : ''}`} key={step}><span className="agent-step-number">{index < current ? <Check size={12} /> : String(index + 1).padStart(2, '0')}</span><span>{step}</span>{index < agentSteps.length - 1 && <i />}</div>)}</div>
      {current === agentSteps.length - 1 && <div className="agent-final"><Sparkles size={14} /><p>Simulated response: {buildAgentSummary(task)}</p></div>}
    </article>
  );
}

function PromptComparison() {
  const [structured, setStructured] = useState(false);
  return (
    <article className="prompt-strip">
      <div className="prompt-strip-copy"><div className="demo-icon"><Code2 size={17} /></div><div><span>BASIC PROMPT VS STRUCTURED PROMPT · NO MODEL CALLED</span><h3>Prompt structure, made visible.</h3><p>Switch between an open request and a clearer set of instructions.</p></div></div>
      <div className="prompt-control"><div className="segmented-control" role="group" aria-label="Choose prompt structure"><button type="button" className={!structured ? 'active' : ''} aria-pressed={!structured} onClick={() => setStructured(false)}>BASIC</button><button type="button" className={structured ? 'active' : ''} aria-pressed={structured} onClick={() => setStructured(true)}>STRUCTURED</button></div><div className="prompt-preview"><span>{structured ? 'ROLE · CONTEXT · OUTPUT' : 'USER REQUEST'}</span><p>{structured ? 'You are a learning assistant. Explain RAG for a beginner. Define retrieval and generation, then list the steps in order. Use one short example and avoid claiming an API call.' : 'Explain RAG.'}</p></div><div className="prompt-note"><CircleHelp size={13} /> This is a text comparison only; no LLM is connected.</div></div>
    </article>
  );
}

export default function Demonstrations() {
  return (
    <section className="section section-demos" id="demos" aria-labelledby="demos-title">
      <div className="section-kicker"><span>05 / INTERACTIVE LEARNING</span><span>LOCAL EXAMPLES ONLY</span></div>
      <div className="demos-heading"><div><p className="eyebrow">SEE HOW SYSTEMS FIT TOGETHER</p><h2 id="demos-title">See How Intelligent<br /><em>Systems Work.</em></h2></div><p>Walk through retrieval, tool discovery, and a simple agent loop. Each example stays local and labels its simulation clearly.</p></div>
      <div className="demo-grid"><RagExplorer /><McpExplorer /><AgentExplorer /></div>
      <PromptComparison />
    </section>
  );
}
