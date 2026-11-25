const check = '/assets/portfolio/check.svg';
const skill = (text: string, icon?: string) => ({
  text,
  iconUrl: icon ? `/assets/portfolio/skills/${icon}` : check,
});

export const keyTechSkills: { text: string; iconUrl: string }[] = [
  skill('Python', 'python-original.svg'),
  skill('Java', 'java-original.svg'),
  skill('SQL', 'mysql-original.svg'),
  skill('FastAPI', 'fastapi-original.svg'),
  skill('Flask', 'flask-original.svg'),
  skill('PostgreSQL', 'postgresql-original.svg'),
  skill('ChromaDB'),
  skill('REST APIs'),
  skill('Data Structures & Algorithms'),
  skill('System Design'),
];

export const aiSkills: { text: string; iconUrl: string }[] = [
  skill('Model Context Protocol (MCP)', 'modelcontextprotocol.svg'),
  skill('LangChain', 'langchain.svg'),
  skill('LangGraph', 'langchain.svg'),
  skill('CrewAI', 'crewai.svg'),
  skill('A2A Protocol'),
  skill('Multi-Agent Systems'),
  skill('RAG & Semantic Search'),
  skill('LLM Fine-tuning (LoRA, QLoRA)'),
  skill('Context & Harness Engineering'),
  skill('LLM Evaluation & Benchmarking'),
  skill('PyTorch', 'pytorch-original.svg'),
  skill('TensorFlow', 'tensorflow-original.svg'),
  skill('Transformers', 'huggingface.svg'),
  skill('Scikit-Learn', 'scikitlearn-original.svg'),
  skill('NumPy', 'numpy-original.svg'),
  skill('Pandas', 'pandas-original.svg'),
];

export const otherSkills: { text: string; iconUrl: string }[] = [
  skill('AWS Bedrock AgentCore', 'aws.svg'),
  skill('Amazon ECR', 'aws.svg'),
  skill('Azure AI Foundry', 'azure-original.svg'),
  skill('Modal'),
  skill('Docker', 'docker-original.svg'),
  skill('GitHub Actions / CI/CD', 'github-original.svg'),
  skill('Git', 'git-original.svg'),
  skill('Hugging Face', 'huggingface.svg'),
  skill('PyPI', 'pypi-original.svg'),
  skill('Vercel', 'vercel.svg'),
  skill('Render', 'render.svg'),
  skill('Supabase', 'supabase-original.svg'),
];

type Item = { text: string; iconUrl: string; url?: string };
const items = (...texts: string[]): Item[] =>
  texts.map((text) => ({ text, iconUrl: check }));

export const experience: IProfessionalExperience[] = [
  {
    variant: 'withResponsibilities',
    company: 'AI Engineering Intern',
    subtitle: 'Wipro Connected Services (formerly Harman DTS)',
    timeFrame: 'Feb 2026 – Jun 2026',
    responsibilities: [
      {
        text: 'Achieved 82% executable-SQL generation (37/45) on the Spider benchmark by building an NL2SQL2NL system on the Model Context Protocol (MCP) with schema-aware prompting, enabling multi-turn plain-English querying of relational databases.',
        iconUrl: check,
        url: 'https://nl2sql2nl.vercel.app',
      },
      ...items(
      'Reduced SQL composition time by 40% and passed 100% of an 8-query business demo suite, delivering the pipeline to non-technical stakeholders with conversational Matplotlib chart generation.',
      'Deployed team-built agents and MCP servers to AWS Bedrock AgentCore Runtime by containerizing FastAPI services as linux/arm64 Docker images and publishing to Amazon ECR, covering HTTP and MCP runtime protocols.',
      'Achieved 92% tool–agent alignment accuracy and 35% faster agent development with a Multi-Agent Workflow Optimizer using ontology-driven requirement parsing and AgentBank validation, preventing 5+ duplicate tool implementations.',
      ),
    ],
  },
];

export const projects: IProfessionalExperience[] = [
  {
    variant: 'withResponsibilities',
    company: 'turnloop — Agentic Coding Harness',
    subtitle: 'Python, Textual, vLLM, Modal, PyPI',
    url: 'https://github.com/Pranesh-2005/turnloop',
    responsibilities: items(
      'Cut agent input-token usage by 20% and tool-call error rate to 0% by building an evaluation harness and running a 7-arm, 84-run ablation on agentic-harness design; disabling context compaction cost 39% more input tokens (273K vs 196K median).',
      'Shipped to PyPI: 21,300 lines of Python, 383 tests and only 5 runtime dependencies, no vendor SDKs. Self-hosted the 744B-parameter GLM-5.2 MoE evaluation target on vLLM across 4× H200 GPUs via Modal.',
    ),
  },
  {
    variant: 'withResponsibilities',
    company: 'CloudLens — Multi-Agent AWS Operations Platform',
    subtitle: 'LangGraph, FastAPI, A2A, FastMCP',
    url: 'https://github.com/Pranesh-2005/Cloudlens',
    responsibilities: items(
      'Built a LangGraph supervisor routing to 6 specialist agents for cost, forecasting, security and deployment across tenant AWS accounts, exposed through both an A2A protocol server and a FastMCP endpoint, with Fernet-encrypted credentials and human approval gating on every mutating action.',
    ),
  },
  {
    variant: 'withResponsibilities',
    company: 'RagObserve — RAG Observability Platform',
    subtitle: 'Python, FastAPI, SQLite, PyPI',
    url: 'https://github.com/Pranesh-2005/RagObserve',
    responsibilities: items(
      'Cut tracing overhead 136× (379.8 ms to 2.8 ms per trace) by moving the SQLite writer to WAL journaling, making the tracer safe on an application hot path; covers 11 LLM providers with LangChain and LlamaIndex adapters, fully offline.',
    ),
  },
  {
    variant: 'withResponsibilities',
    company: 'LLM Chatbot with Long-Term RAG Memory',
    subtitle: 'Qwen2.5-7B, LoRA, Unsloth, Modal, GGUF',
    url: 'https://huggingface.co/PraneshJs',
    responsibilities: items(
      'Fine-tuned Qwen2.5-7B-Instruct with LoRA (Unsloth) on serverless Modal A10G GPUs using 14K instruction-tuning samples engineered from 120K+ raw chat messages.',
      'Added long-term memory via RAG retrieval over 30K+ embedded chat bursts and exported 4-bit GGUF models for local inference.',
    ),
  },
  {
    variant: 'withResponsibilities',
    company: 'Deepfake Video Detector',
    subtitle: 'Python, EfficientNetV2, MTCNN, Gradio',
    url: 'https://huggingface.co/spaces/PraneshJs/fakevideodetect',
    responsibilities: items(
      'Earned 27 GitHub stars for an open-source system flagging AI-generated video frame-by-frame, combining MTCNN face detection with EfficientNetV2 classification; live Gradio demo on Hugging Face with a user feedback loop.',
    ),
  },
  {
    variant: 'withResponsibilities',
    company: 'PromptGuard — Prompt-Injection Detection Model',
    subtitle: 'Python, BERT, Transformers, PyPI',
    url: 'https://huggingface.co/PraneshJs/PromptGuard',
    responsibilities: items(
      'Reached 150+ downloads on Hugging Face by training a BERT text-classification model on prompt-injection datasets to guard LLM apps against malicious inputs; also shipped as the guardix PyPI library.',
    ),
  },
];

export const achievements: Item[] = [
  {
    text: 'github-readme-stats-fast: GitHub profile stats generator with a companion GitHub Action — 270+ stars, 59 forks',
    iconUrl: check,
    url: 'https://github-readme-stats-fast.vercel.app',
  },
  {
    text: 'PyPI packages: turnloop (agentic coding CLI), guardix (prompt-injection guard), Text-Emotion, DocTok',
    iconUrl: check,
    url: 'https://pypi.org/project/guardix/',
  },
  {
    text: 'Built and deployed 35+ AI demos on Hugging Face spanning RAG, agents and model-internals visualizers (GPT-2, ViT, YOLO)',
    iconUrl: check,
    url: 'https://huggingface.co/PraneshJs',
  },
];

export const certifications: Item[] = items(
  'Anthropic — Introduction to Model Context Protocol; Model Context Protocol: Advanced Topics',
  'Microsoft — Azure AI Fundamentals (AI-901)',
  'freeCodeCamp — Machine Learning with Python',
);

export type IProfessionalExperience = {
  variant: 'withResponsibilities';
  company: string;
  subtitle?: string;
  timeFrame?: string;
  url?: string;
  shortSummary?: string;
  responsibilities: Item[];
};
