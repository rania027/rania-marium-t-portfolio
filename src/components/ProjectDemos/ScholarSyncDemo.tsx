import React, { useState } from 'react';
import { LayoutGrid, ChevronLeft, ChevronRight } from 'lucide-react';
import { ProjectScreenshot } from '../../types';

const DEFAULT_SCREENSHOTS: ProjectScreenshot[] = [
  {
    title: 'Student Dashboard',
    caption: 'Central student workspace displaying resource counts, quick search, and direct navigation.',
    src: '/assets/aistudio/Screenshot_2026-12-10_103445_ad208fbe.png',
  },
  {
    title: 'Explore Resources',
    caption: 'Subject, semester, and category filters with direct PDF view, download, and bookmark controls.',
    src: '/assets/aistudio/Screenshot_2026-12-10_103501_c346f007.png',
  },
  {
    title: 'AI Notes Summarizer',
    caption: 'Upload PDF notes or pick an existing ScholarSync document for Gemini-powered summarization.',
    src: '/assets/aistudio/Screenshot_2026-12-10_103600_4179d9e0.png',
  },
  {
    title: 'Resource Details / AI Summary Notes',
    caption: 'Structured study output generated into Overview, Important Topics, Key Points, and Definitions.',
    src: '/assets/aistudio/Screenshot_2026-12-10_103619_6415034a.png',
  },
  {
    title: 'Admin Dashboard',
    caption: 'Role-protected resource management table for uploading, editing, and organizing academic PDFs.',
    src: '/assets/aistudio/Screenshot_2026-12-10_103635_02f0245b.png',
  },
];

interface ScholarSyncDemoProps {
  screenshots?: ProjectScreenshot[];
}

export const ScholarSyncDemo: React.FC<ScholarSyncDemoProps> = ({
  screenshots = DEFAULT_SCREENSHOTS,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = screenshots[activeIndex] ?? screenshots[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? screenshots.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === screenshots.length - 1 ? 0 : prev + 1));
  };

  const shortLabels = [
    'Student Dashboard',
    'Explore Resources',
    'AI Summarizer',
    'Summary Notes',
    'Admin Dashboard',
  ];

  return (
    <div className="bg-[#EEEAE0] border border-[#DCDDD2] rounded-md p-4 text-[#292C27] font-sans text-xs">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between pb-3 mb-3 border-b border-[#DCDDD2] gap-2">
        <div className="flex items-center gap-2">
          <LayoutGrid className="w-3.5 h-3.5 text-[#35483B]" />
          <span className="font-mono uppercase tracking-wider text-[11px] font-semibold text-[#35483B]">
            ScholarSync · Interface Gallery
          </span>
        </div>
        <span className="font-mono text-[10px] text-[#70736A]">
          Screen {activeIndex + 1} of {screenshots.length}
        </span>
      </div>

      {/* Screen Selector Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 mb-3">
        {screenshots.map((shot, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={shot.title}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`px-2 py-1 rounded text-[10px] font-mono transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#35483B] text-[#F7F5EF] font-semibold'
                  : 'bg-[#F7F5EF] text-[#70736A] hover:text-[#292C27] border border-[#DCDDD2]'
              }`}
            >
              {shortLabels[idx] ?? shot.title}
            </button>
          );
        })}
      </div>

      {/* Main Screenshot Frame (Uncropped natural aspect ratio) */}
      <div className="bg-[#F7F5EF] border border-[#DCDDD2] rounded overflow-hidden">
        <div className="bg-[#292C27]/5 border-b border-[#DCDDD2]">
          <img
            src={current.src}
            alt={`ScholarSync — ${current.title}`}
            className="w-full h-auto block"
            loading="lazy"
          />
        </div>

        {/* Caption & Stepper Bar */}
        <div className="px-3 py-2 flex items-center justify-between gap-3 bg-[#F7F5EF]">
          <div className="min-w-0">
            <div className="font-mono text-[11px] font-semibold text-[#292C27] truncate">
              {current.title}
            </div>
            <p className="text-[10px] text-[#70736A] leading-snug line-clamp-2">
              {current.caption}
            </p>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous screenshot"
              className="p-1 rounded border border-[#DCDDD2] bg-[#EEEAE0] hover:bg-[#E7E2D6] text-[#292C27] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next screenshot"
              className="p-1 rounded border border-[#DCDDD2] bg-[#EEEAE0] hover:bg-[#E7E2D6] text-[#292C27] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Thumbnail Strip */}
      <div className="grid grid-cols-5 gap-1.5 mt-2.5">
        {screenshots.map((shot, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={shot.src}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View ${shot.title}`}
              className={`rounded overflow-hidden border transition-all cursor-pointer bg-[#F7F5EF] ${
                isActive
                  ? 'border-[#35483B] ring-1 ring-[#35483B]'
                  : 'border-[#DCDDD2] opacity-75 hover:opacity-100 hover:border-[#A8B5A0]'
              }`}
            >
              <img
                src={shot.src}
                alt={shot.title}
                className="w-full h-auto block"
                loading="lazy"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
};
