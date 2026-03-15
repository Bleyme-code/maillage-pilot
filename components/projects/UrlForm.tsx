'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { PageType, PAGE_TYPES } from '@/types';
import { Plus } from 'lucide-react';

interface UrlFormProps {
  projectId: string;
  onAdded: () => void;
}

export default function UrlForm({ projectId, onAdded }: UrlFormProps) {
  const [url, setUrl] = useState('');
  const [keyword, setKeyword] = useState('');
  const [pageType, setPageType] = useState<PageType>('editorial');
  const [isStrategic, setIsStrategic] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!url.trim()) return;

    setLoading(true);
    await supabase.from('project_urls').insert({
      project_id: projectId,
      url: url.trim(),
      keyword: keyword.trim() || null,
      page_type: pageType,
      is_strategic: isStrategic,
    });

    setUrl('');
    setKeyword('');
    setPageType('editorial');
    setIsStrategic(false);
    setLoading(false);
    onAdded();
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-200 p-4 mb-4">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
        <div className="md:col-span-4">
          <label className="block text-xs text-gray-600 mb-1">URL</label>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com/page"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="md:col-span-3">
          <label className="block text-xs text-gray-600 mb-1">Mot-cle cible</label>
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="mot-cle principal"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-xs text-gray-600 mb-1">Type</label>
          <select
            value={pageType}
            onChange={(e) => setPageType(e.target.value as PageType)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {Object.entries(PAGE_TYPES).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <div className="md:col-span-1 flex items-center">
          <label className="flex items-center gap-1 text-xs text-gray-600 cursor-pointer">
            <input
              type="checkbox"
              checked={isStrategic}
              onChange={(e) => setIsStrategic(e.target.checked)}
              className="rounded"
            />
            Strat.
          </label>
        </div>
        <div className="md:col-span-2">
          <button
            type="submit"
            disabled={loading || !url.trim()}
            className="w-full flex items-center justify-center gap-1 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition-colors disabled:opacity-50"
          >
            <Plus className="w-4 h-4" />
            Ajouter
          </button>
        </div>
      </div>
    </form>
  );
}
