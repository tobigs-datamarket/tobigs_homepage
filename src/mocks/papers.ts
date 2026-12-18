export interface PaperItem {
  title: string;
  authors: string;
  venue: string; // 학회·저널명 (시트 Conference 열)
  link?: string;
}

export interface PaperYear {
  year: number;
  items: PaperItem[];
}

// 시트 원본 한 줄 (데이터마켓_DB > paper 탭: year, title, Conference, member)
export interface PaperRow {
  year: string;
  title: string;
  conference?: string;
  member?: string;
  link?: string;
}

// 구글 시트를 못 불러왔을 때 보여줄 기본 데이터 (2026-12-18 시트 스냅샷)
export const paperRows: PaperRow[] = [
  { year: "2026", title: "Reason Through the Latent! Making Latent Visual Reasoning Necessary", conference: "ICLR", member: "20기 박수형" },
  { year: "2026", title: "Intent-Guided Action Representation Learning for Dexterous Hand Control in Vision-Language-Action Models", conference: "IJCAS", member: "22기 김근하" },
  { year: "2026", title: "OSPO: Object-Centric Self-Improving Preference Optimization for Text-to-Image Generation", conference: "CVPR", member: "21기 김용진" },
  { year: "2026", title: "FiRe: Fine-grained Multimodal Reasoning for Enhanced Image Generation", conference: "NeurIPS", member: "21기 김용진" },
  { year: "2026", title: "Q-TriM: Question-Guided Tri-Modal Attention for Audio–Visual Question Answering", conference: "ECCV", member: "20기 박수형" },
  { year: "2026", title: "Do All Visual Tokens Matter Equally? Object-Evidence Preserving Token Merging for Vision-Language Retrieval", conference: "arXiv (Preprint)", member: "16기 김건우" },
  { year: "2026", title: "Position: The Open Benchmark Paradox Must Be Resolved through Sovereign Medical Evaluation", conference: "", member: "18기 배유진" },
  { year: "2026", title: "Ego-Human Motion Prediction with 3D-Aware LLM", conference: "ECCV", member: "21기 김용진" },
  { year: "2026", title: "OSPO: Object-Centric Self-Improving Preference Optimization for Text-to-Image Generation", conference: "CVPR", member: "20기 김지우" },
  { year: "2026", title: "A Context-Aware Conversational Tourism Recommendation System with Hybrid Filtering and Dynamic Weighting", conference: "", member: "20기 박수형" },
  { year: "2025", title: "Leveraging Knowledge Graph-Enhanced LLMs for Context-Aware Medical Consultation", conference: "EMNLP", member: "21기 김창현" },
  { year: "2025", title: "Masked Language Modeling Becomes Conditional Density Estimation for Tabular Data Synthesis", conference: "AAAI", member: "16기 김건우" },
  { year: "2025", title: "DEBATE: Devil's Advocate-Based Assessment and Text Evaluation", conference: "Findings of ACL, 공동 1저자", member: "17기 장준보" },
  { year: "2025", title: "Multispectral Object Detection Enhanced by Cross-Modal Information Complementary and Cosine Similarity Channel Resampling Modules", conference: "WACV", member: "17기 임수진" },
  { year: "2024", title: "Toward a Well-Calibrated Discrimination via Survival Outcome-Aware Contrastive Learning", conference: "NeurIPS", member: "17기 장준보" },
  { year: "2024", title: "Enhanced Detection of Small Objects in Aerial Imagery: A High-Resolution Neural Network Approach With Amplified Feature Pyramid and Sigmoid Re-Weighting", conference: "ICIP", member: "15기 김재희" },
  { year: "2024", title: "A Gradient Accumulation Method for Dense Retriever under Memory Constraint", conference: "NeurIPS", member: "16기 김건우" },
  { year: "2023", title: "DRAFT: Dense Retrieval Augmented Few-shot Topic Classifier Framework", conference: "Findings of EMNLP, 1저자", member: "16기 김건우" },
  { year: "2023", title: "MEMTO: Memory-Guided Transformer for Multivariate Time Series Anomaly Detection", conference: "NeurIPS, 공동 1저자", member: "" },
];
