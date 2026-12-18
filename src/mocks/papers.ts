export interface PaperItem {
  title: string;
  authors: string;
  venue: string; // 학회·저널명 (시트 title 끝 괄호에서 분리)
  link?: string;
}

export interface PaperYear {
  year: number;
  items: PaperItem[];
}

// 시트 원본 한 줄 (데이터마켓_DB > paper 탭: year, title, member)
export interface PaperRow {
  year: string;
  title: string;
  member?: string;
  link?: string;
}

// 구글 시트를 못 불러왔을 때 보여줄 기본 데이터 (2026-12-18 시트 스냅샷)
export const paperRows: PaperRow[] = [
  { year: "2026", title: "Reason Through the Latent! Making Latent Visual Reasoning Necessary (ICLR)", member: "20기 박수형" },
  { year: "2026", title: "Intent-Guided Action Representation Learning for Dexterous Hand Control in Vision-Language-Action Models (IJCAS 2027)", member: "22기 김근하" },
  { year: "2026", title: "OSPO: Object-Centric Self-Improving Preference Optimization for Text-to-Image Generation (CVPR 2026)", member: "21기 김용진" },
  { year: "2026", title: "FiRe: Fine-grained Multimodal Reasoning for Enhanced Image Generation (NeurIPS 2026)", member: "21기 김용진" },
  { year: "2026", title: "Q-TriM: Question-Guided Tri-Modal Attention for Audio–Visual Question Answering (ECCV 2026)", member: "20기 박수형" },
  { year: "2026", title: "Do All Visual Tokens Matter Equally? Object-Evidence Preserving Token Merging for Vision-Language Retrieval (arXiv preprint)", member: "16기 김건우" },
  { year: "2026", title: "Position: The Open Benchmark Paradox Must Be Resolved through Sovereign Medical Evaluation", member: "18기 배유진" },
  { year: "2026", title: "Ego-Human Motion Prediction with 3D-Aware LLM (ECCV 2026, Accepted)", member: "21기 김용진" },
  { year: "2026", title: "OSPO: Object-Centric Self-Improving Preference Optimization for Text-to-Image Generation (CVPR 2026)", member: "20기 김지우" },
  { year: "2026", title: "A Context-Aware Conversational Tourism Recommendation System with Hybrid Filtering and Dynamic Weighting", member: "20기 박수형" },
  { year: "2025", title: "Leveraging Knowledge Graph-Enhanced LLMs for Context-Aware Medical Consultation (EMNLP 2025)", member: "21기 김창현" },
  { year: "2025", title: "Masked Language Modeling Becomes Conditional Density Estimation for Tabular Data Synthesis (AAAI 2025)", member: "16기 김건우" },
  { year: "2025", title: "DEBATE: Devil's Advocate-Based Assessment and Text Evaluation (Findings of ACL 2024, 공동 1저자)", member: "17기 장준보" },
  { year: "2025", title: "Multispectral Object Detection Enhanced by Cross-Modal Information Complementary and Cosine Similarity Channel Resampling Modules (WACV 2025)", member: "17기 임수진" },
  { year: "2024", title: "Toward a Well-Calibrated Discrimination via Survival Outcome-Aware Contrastive Learning (NeurIPS 2024)", member: "17기 장준보" },
  { year: "2024", title: "Enhanced Detection of Small Objects in Aerial Imagery: A High-Resolution Neural Network Approach With Amplified Feature Pyramid and Sigmoid Re-Weighting (ICIP 2024)", member: "15기 김재희" },
  { year: "2024", title: "A Gradient Accumulation Method for Dense Retriever under Memory Constraint (NeurIPS 2024)", member: "16기 김건우" },
  { year: "2023", title: "DRAFT: Dense Retrieval Augmented Few-shot Topic Classifier Framework (Findings of EMNLP 2023, 1저자)", member: "16기 김건우" },
  { year: "2023", title: "MEMTO: Memory-Guided Transformer for Multivariate Time Series Anomaly Detection (NeurIPS 2023, 공동 1저자)", member: "" },
];
