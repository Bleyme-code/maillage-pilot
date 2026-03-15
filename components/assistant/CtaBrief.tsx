'use client';

import { CtaBrief as CtaBriefType } from '@/types';

interface CtaBriefProps {
  items: CtaBriefType[];
}

const LEVEL_LABELS: Record<string, string> = {
  decisionnaire: 'Decisionnaire',
  convaincu: 'Convaincu en attente',
  evaluateur: 'Evaluateur',
  explorateur: 'Explorateur',
};

const LEVEL_COLORS: Record<string, string> = {
  decisionnaire: 'bg-red-100 text-red-800 border-red-200',
  convaincu: 'bg-orange-100 text-orange-800 border-orange-200',
  evaluateur: 'bg-blue-100 text-blue-800 border-blue-200',
  explorateur: 'bg-green-100 text-green-800 border-green-200',
};

export default function CtaBrief({ items }: CtaBriefProps) {
  if (!items || items.length === 0) return null;

  return (
    <div>
      <h3 className="font-medium text-gray-900 mb-3">CTAs multi-niveaux</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {items.map((item, i) => (
          <div key={i} className={`rounded-xl border p-4 ${LEVEL_COLORS[item.level] || 'bg-gray-50 border-gray-200'}`}>
            <div className="text-xs font-bold mb-1 uppercase">
              {LEVEL_LABELS[item.level] || item.level}
            </div>
            <p className="text-sm mb-2">{item.suggestion}</p>
            {item.target_url && (
              <p className="text-xs opacity-70 truncate">{item.target_url}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
