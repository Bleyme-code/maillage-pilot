'use client';

import { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, Lightbulb, AlertCircle, Wrench } from 'lucide-react';

interface BibleTipProps {
  erreurNum: string;
  title: string;
  pourquoi: string;
  impact: string;
  correction: string[];
  citation?: string;
}

export default function BibleTip({ erreurNum, title, pourquoi, impact, correction, citation }: BibleTipProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="mt-3 mb-1 border border-blue-200 bg-blue-50/50 rounded-lg overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-2 px-4 py-2.5 text-left hover:bg-blue-50 transition-colors"
      >
        <BookOpen className="w-4 h-4 text-blue-600 flex-shrink-0" />
        <span className="text-xs font-semibold text-blue-800">Bible du maillage - {erreurNum} : {title}</span>
        <span className="text-[10px] text-blue-500 ml-1">Source : Thot SEO</span>
        <span className="ml-auto">
          {expanded ? <ChevronUp className="w-3.5 h-3.5 text-blue-400" /> : <ChevronDown className="w-3.5 h-3.5 text-blue-400" />}
        </span>
      </button>

      {expanded && (
        <div className="px-4 pb-4 space-y-3">
          <div className="flex gap-2">
            <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs font-semibold text-gray-800 mb-0.5">Pourquoi c&apos;est un probleme ?</p>
              <p className="text-xs text-gray-600 leading-relaxed">{pourquoi}</p>
            </div>
          </div>

          <div className="flex gap-2">
            <Lightbulb className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs font-semibold text-gray-800 mb-0.5">Impact SEO</p>
              <p className="text-xs text-gray-600 leading-relaxed">{impact}</p>
            </div>
          </div>

          <div className="flex gap-2">
            <Wrench className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs font-semibold text-gray-800 mb-0.5">Comment corriger ?</p>
              <ul className="text-xs text-gray-600 leading-relaxed space-y-1">
                {correction.map((step, i) => (
                  <li key={i} className="flex gap-1.5">
                    <span className="text-green-600 font-semibold">{i + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {citation && (
            <div className="bg-white/60 border border-blue-100 rounded-md px-3 py-2 mt-2">
              <p className="text-[11px] text-blue-700 italic leading-relaxed">{citation}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
