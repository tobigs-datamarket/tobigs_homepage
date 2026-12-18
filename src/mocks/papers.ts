export interface PaperItem {
  title: string;
  authors: string;
  venue: string; // 학회·저널명
  link?: string;
}

export interface PaperYear {
  year: number;
  items: PaperItem[];
}

// 구글 시트(VITE_PAPERS_SHEET_CSV_URL)를 못 불러왔을 때 보여줄 기본 데이터
export const papersData: PaperYear[] = [
  {
    year: 2022,
    items: [
      {
        title: 'Stagemix video generation using face and body keypoints detection',
        authors: '11기 심은선, 12기 이승현, 12기 조민호, 12기 이유진, 13기 최혜빈, 13기 정민준',
        venue: 'Multimedia Tools and Applications',
      },
    ],
  },
];
