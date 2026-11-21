export interface OpenSourceProject {
  index: string;
  title: string;
  subtitle: string;
  url: string;
  category: string;
  stack: string[];
  /**
   * Optional path to a real screenshot or diagram placed in `public/images/projects/`
   * (e.g., '/images/projects/pandora.png', recommended 16:10 aspect ratio / 1280x800).
   * When omitted, the card automatically renders a unified Swiss typographic cover.
   */
  image?: string;
  tone: 'slate' | 'terracotta' | 'sage' | 'sand';
}

export interface IndustryProject {
  title: string;
  organization: string;
  year: string;
  scope: 'Industry' | 'Academic';
  summary: string;
  stack: string[];
}

export interface PublicationMock {
  title: string;
  authors: string;
  venue: string;
  status: string;
}

/**
 * 4 featured open-source projects with public GitHub repositories.
 * To use real images, drop a PNG/WebP/JPG into `public/images/projects/`
 * and set the `image` field below.
 */
export const OPEN_SOURCE_PROJECTS: OpenSourceProject[] = [
  {
    index: '01',
    title: 'Pandora',
    subtitle:
      'Hate speech detection developed at the LyRIDS Lab, combining FastText lexical embeddings and Node2Vec graph representations inside a BiLSTM architecture.',
    url: 'https://github.com/ghoumbadji/Pandora',
    category: 'NLP · Social Graph',
    stack: ['PyTorch', 'BiLSTM', 'FastText', 'Node2Vec'],
    tone: 'slate',
  },
  {
    index: '02',
    title: 'Amazon Reviews Sentiment MLOps',
    subtitle:
      'End-to-end MLOps pipeline for customer review sentiment classification deployed on AWS with Terraform Infrastructure as Code and GitHub Actions CI/CD.',
    url: 'https://github.com/ghoumbadji/Amazon-Reviews-Sentiment-Classification-MLOps',
    category: 'MLOps · AWS',
    stack: ['AWS', 'Terraform', 'GitHub Actions', 'NLP'],
    tone: 'terracotta',
  },
  {
    index: '03',
    title: 'MediSync-AI',
    subtitle:
      'Multimodal retrieval-augmented generation (RAG) assistant designed to support medical diagnostic workflows across clinical text and visual inputs.',
    url: 'https://github.com/ghoumbadji/MediSync-AI',
    category: 'Multimodal RAG',
    stack: ['Multimodal RAG', 'LLMs', 'Search', 'Healthcare AI'],
    tone: 'sage',
  },
  {
    index: '04',
    title: 'Telecom Customer Churn Analysis',
    subtitle:
      'In-depth exploratory data analysis and predictive churn modeling identifying key retention drivers and risk segments for a telecom operator.',
    url: 'https://github.com/ghoumbadji/Analyzing-Customer-Churn-for-a-Telecom-Company',
    category: 'Data Science',
    stack: ['Python', 'EDA', 'Classification', 'Analytics'],
    tone: 'sand',
  },
];

/**
 * Proprietary enterprise and academic systems where source code cannot be shared publicly.
 */
export const INDUSTRY_PROJECTS: IndustryProject[] = [
  {
    title: 'Agentic GraphRAG for Legacy COBOL Documentation',
    organization: 'Onepoint',
    year: '2026',
    scope: 'Industry',
    summary:
      'Architected and built a multi-agent documentation system mapping legacy COBOL dependencies in Neo4j and orchestrating LangChain agents for a major retail client. Evaluated via LLM-as-a-Judge across four benchmarks (3.84/5 completeness, 3.88/5 faithfulness, 4.66/5 format adherence).',
    stack: ['Neo4j', 'LangChain', 'Streamlit', 'LLM-as-a-Judge'],
  },
  {
    title: 'Session-Based News Recommendation (Two-Tower)',
    organization: 'ECE Paris',
    year: '2025 - 2026',
    scope: 'Academic',
    summary:
      'Designed a Two-Tower neural retrieval architecture modeling recent reading sessions for news recommendation on the MIND dataset.',
    stack: ['PyTorch', 'Two-Tower', 'MIND Dataset', 'RecSys'],
  },
  {
    title: 'Automated Cloud Security Analytics',
    organization: 'Pyl.Tech',
    year: '2025',
    scope: 'Industry',
    summary:
      'Ingested Google Workspace policies into BigQuery, automated vulnerability detection and hardening recommendations with Gemini 2.5 Flash via BigQuery ML, and provisioned GCP infrastructure using Terraform and GitHub Actions.',
    stack: ['BigQuery ML', 'Gemini 2.5 Flash', 'Terraform', 'GCP'],
  },
  {
    title: 'Distributed Synthetic Data & Anomaly Pipeline',
    organization: 'AEIG',
    year: '2023',
    scope: 'Industry',
    summary:
      'Simulated structured and semi-structured data for 1M individuals, configured a multi-node Hadoop cluster, built PySpark and Hive ETL pipelines, and orchestrated anomaly analysis with Apache Airflow.',
    stack: ['Hadoop', 'PySpark', 'Hive', 'Apache Airflow'],
  },
  {
    title: 'Administrative Document Blur Detection, Classification & OCR',
    organization: 'Gozem',
    year: '2022',
    scope: 'Industry',
    summary:
      'Curated 44,000 administrative document images, built OpenCV blur filtering (92.5% F1), deployed a 22-class TensorFlow/Vertex AI classifier (85% F1), and developed a Google Cloud Vision OCR pipeline.',
    stack: ['OpenCV', 'TensorFlow', 'Vertex AI', 'Cloud Vision API'],
  },
];

/**
 * Transparent mock placeholders for the Selected Publications section.
 * Replace with real papers / arXiv preprints once published.
 */
export const PUBLICATION_MOCKS: PublicationMock[] = [
  {
    title: '[Placeholder] Upcoming Research Paper or Technical Preprint',
    authors: 'Georges Houmbadji, Co-authors',
    venue: 'Target Conference / arXiv (TBD)',
    status: 'Mock entry',
  },
];
