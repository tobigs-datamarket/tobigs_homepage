import { fetchSheetAsObjects } from './googleSheet';
import type { PaperYear } from '@/mocks/papers';

const PAPERS_SHEET_CSV_URL = import.meta.env.VITE_PAPERS_SHEET_CSV_URL as string | undefined;

// 시트 컬럼: year, title, authors, venue, link
export async function fetchPapersFromSheet(): Promise<PaperYear[]> {
  if (!PAPERS_SHEET_CSV_URL) {
    throw new Error('VITE_PAPERS_SHEET_CSV_URL 환경변수가 설정되지 않았습니다.');
  }

  const rows = await fetchSheetAsObjects(PAPERS_SHEET_CSV_URL);

  const yearMap = new Map<number, PaperYear>();
  for (const row of rows) {
    const year = Number(row.year);
    if (!year || !row.title) continue;

    if (!yearMap.has(year)) yearMap.set(year, { year, items: [] });
    yearMap.get(year)!.items.push({
      title: row.title,
      authors: row.authors ?? '',
      venue: row.venue ?? '',
      link: row.link || undefined,
    });
  }

  return Array.from(yearMap.values()).sort((a, b) => b.year - a.year);
}
