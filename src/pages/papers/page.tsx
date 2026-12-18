import { useEffect, useState } from 'react';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import SEO from '@/components/SEO';
import { paperRows, type PaperYear } from '@/mocks/papers';
import { fetchPapersFromSheet, groupPapers } from '@/services/papers';

const fallbackPapersData = groupPapers(paperRows);

const SITE_URL = import.meta.env.VITE_SITE_URL || 'https://example.com';

export default function PapersPage() {
  const [papersData, setPapersData] = useState<PaperYear[]>(fallbackPapersData);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    fetchPapersFromSheet()
      .then((data) => {
        if (!cancelled && data.length > 0) setPapersData(data);
      })
      .catch((err) => {
        console.error('구글 시트에서 논문 데이터를 불러오지 못해 기본 데이터를 표시합니다.', err);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const total = papersData.reduce((sum, y) => sum + y.items.length, 0);

  const papersSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: "TOBIG's 논문 기록",
    numberOfItems: total,
    itemListElement: papersData.flatMap((yearData) =>
      yearData.items.map((item) => ({
        '@type': 'ScholarlyArticle',
        name: item.title,
        author: item.authors,
        publisher: item.venue,
        datePublished: String(yearData.year),
        ...(item.link ? { url: item.link } : {}),
      }))
    ),
  };

  return (
    <div className="min-h-screen bg-dark-900">
      <SEO
        title="논문 기록 | TOBIG's 투빅스"
        description="투빅스 동아리원들이 학회와 저널에 발표한 논문 목록입니다."
        keywords="투빅스 논문, 데이터분석 논문, AI 논문, 머신러닝 학회, 학술 실적"
        ogUrl={`${SITE_URL}/papers`}
        schema={papersSchema}
      />
      <Navbar />

      <main className="pt-24 md:pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-navy-400 text-xs font-semibold uppercase tracking-widest">Papers</span>
            <h1 className="font-display font-bold text-3xl md:text-5xl text-white mt-3">논문 기록</h1>
          </div>

          {papersData.length === 0 ? (
            <p className="text-center text-gray-500 text-sm py-20">등록된 논문이 아직 없습니다.</p>
          ) : (
            <div className={`space-y-8 transition-opacity ${isLoading ? 'opacity-60' : 'opacity-100'}`}>
              {papersData.map((yearData) => (
                <div key={yearData.year}>
                  <div className="flex items-center gap-4 mb-4">
                    <h2 className="font-display font-bold text-xl md:text-2xl text-white">{yearData.year}</h2>
                    <div className="flex-1 h-px bg-dark-600/50" />
                    <span className="text-gray-500 text-xs">{yearData.items.length}편</span>
                  </div>

                  <div className="bg-dark-800 border border-dark-600/40 rounded-xl overflow-hidden">
                    {yearData.items.map((item, idx) => (
                      <div
                        key={idx}
                        className={`px-5 py-4 hover:bg-dark-700/30 transition-colors ${
                          idx !== yearData.items.length - 1 ? 'border-b border-dark-600/30' : ''
                        }`}
                      >
                        {item.link ? (
                          <a
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-200 text-sm font-medium leading-snug hover:text-navy-300 transition-colors"
                          >
                            {item.title}
                            <i className="ri-external-link-line ml-1 text-gray-500" />
                          </a>
                        ) : (
                          <span className="text-gray-200 text-sm font-medium leading-snug">{item.title}</span>
                        )}
                        {item.venue && <p className="text-navy-300 text-xs mt-1.5 italic">{item.venue}</p>}
                        {item.authors && <p className="text-gray-500 text-xs mt-1">{item.authors}</p>}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
