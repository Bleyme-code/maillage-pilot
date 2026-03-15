'use client';

import { useState } from 'react';
import { LinkRecommendation } from '@/types';
import { ChevronDown, ChevronRight } from 'lucide-react';
import AnchorSuggestions from './AnchorSuggestions';

interface DirectionCardProps {
  link: LinkRecommendation;
}

const PRIORITY_COLORS = {
  haute: 'bg-red-100 text-red-700',
  moyenne: 'bg-orange-100 text-orange-700',
  basse: 'bg-green-100 text-green-700',
};

const PLACEMENT_LABELS = {
  haut: 'Haut de page',
  milieu: 'Milieu de page',
  bas: 'Bas de page',
};

export default function DirectionCard({ link }: DirectionCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-white rounded-xl border border-gray-200">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-3 px-4 py-3 text-left"
      >
        {expanded ? <ChevronDown className="w-4 h-4 flex-shrink-0" /> : <ChevronRight className="w-4 h-4 flex-shrink-0" />}

        <span className={`text-xs px-2 py-0.5 rounded font-bold flex-shrink-0 ${
          link.direction === 'AVANT' ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800'
        }`}>
          {link.direction}
        </span>

        <span className="text-sm text-blue-600 truncate flex-1">{link.url}</span>

        <span className="text-xs text-gray-500 flex-shrink-0">{link.keyword}</span>

        <span className={`text-xs px-2 py-0.5 rounded flex-shrink-0 ${PRIORITY_COLORS[link.priority]}`}>
          {link.priority}
        </span>

        <span className="text-xs text-gray-400 flex-shrink-0">{PLACEMENT_LABELS[link.link_placement]}</span>
      </button>

      {expanded && (
        <div className="border-t border-gray-100 px-4 py-3">
          <p className="text-sm text-gray-700 mb-3">{link.justification}</p>
          <AnchorSuggestions anchors={link.suggested_anchors} />
        </div>
      )}
    </div>
  );
}
