import { fetchSheetAsObjects } from './googleSheet';
import type { PaperRow, PaperYear } from '@/mocks/papers';

const PAPERS_SHEET_CSV_URL = import.meta.env.VITE_PAPERS_SHEET_CSV_URL as string | undefined;

// "제목 (NeurIPS 2024, 공동 1저자)" → 제목 / 괄호 안 내용으로 나눈다
function splitVenue(raw: string): { title: string; venue: string } {
  const text = raw.trim();
  const m = text.match(/^(.*\S)\s*\(([^()]+)\)$/);
  return m ? { title: m[1], venue: m[2].trim() } : { title: text, venue: '' };
}

// 시트 행을 연도별로 묶는다. 같은 해에 같은 제목이 여러 줄이면 저자를 합친다.
export function groupPapers(rows: PaperRow[]): PaperYear[] {
  const yearMap = new Map<number, PaperYear>();
  for (const row of rows) {
    const year = Number(row.year);
    if (!year || !row.title?.trim()) continue;

    // Conference 열이 있으면 그 값을, 비어 있으면 제목 끝 괄호를 학회명으로 쓴다
    const split = splitVenue(row.title);
    const conference = row.conference?.trim();
    const title = conference ? row.title.trim() : split.title;
    const venue = conference || split.venue;
    const member = row.member?.trim() ?? '';
    if (!yearMap.has(year)) yearMap.set(year, { year, items: [] });
    const items = yearMap.get(year)!.items;

    const existing = items.find((it) => it.title === title && it.venue === venue);
    if (existing) {
      if (member && !existing.authors.split(', ').includes(member)) {
        existing.authors = existing.authors ? `${existing.authors}, ${member}` : member;
      }
      existing.link ||= row.link?.trim() || undefined;
    } else {
      items.push({ title, venue, authors: member, link: row.link?.trim() || undefined });
    }
  }
  return Array.from(yearMap.values()).sort((a, b) => b.year - a.year);
}

export async function fetchPapersFromSheet(): Promise<PaperYear[]> {
  if (!PAPERS_SHEET_CSV_URL) {
    throw new Error('VITE_PAPERS_SHEET_CSV_URL 환경변수가 설정되지 않았습니다.');
  }
  const rows = await fetchSheetAsObjects(PAPERS_SHEET_CSV_URL);
  // 시트 헤더 대소문자(Conference/conference)에 상관없이 읽는다
  const normalized = rows.map((row) =>
    Object.fromEntries(Object.entries(row).map(([k, v]) => [k.toLowerCase(), v]))
  );
  return groupPapers(normalized as unknown as PaperRow[]);
}
