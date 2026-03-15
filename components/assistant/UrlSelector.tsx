'use client';

import { ProjectUrl, PAGE_TYPES, PAGE_TYPE_COLORS, PageType } from '@/types';
import { Star } from 'lucide-react';

interface UrlSelectorProps {
  urls: ProjectUrl[];
  selectedId: string | null;
  onSelect: (url: ProjectUrl) => void;
}

export default function UrlSelector({ urls, selectedId, onSelect }: UrlSelectorProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
      <h3 className="font-medium text-gray-900 mb-3">Selectionner la page a mailler</h3>

      <div className="max-h-60 overflow-y-auto space-y-1">
        {urls.map((url) => (
          <button
            key={url.id}
            onClick={() => onSelect(url)}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-left transition-colors ${
              selectedId === url.id
                ? 'bg-blue-50 border border-blue-200'
                : 'hover:bg-gray-50 border border-transparent'
            }`}
          >
            {url.is_strategic && <Star className="w-3 h-3 fill-yellow-400 text-yellow-400 flex-shrink-0" />}
            <span className="text-blue-600 truncate flex-1">{url.url}</span>
            <span className="text-gray-500 text-xs truncate max-w-[150px]">{url.keyword || '-'}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 ${PAGE_TYPE_COLORS[url.page_type as PageType]}`}>
              {PAGE_TYPES[url.page_type as PageType]}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
