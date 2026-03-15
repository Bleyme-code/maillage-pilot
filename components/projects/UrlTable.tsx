'use client';

import { ProjectUrl, PAGE_TYPES, PAGE_TYPE_COLORS, PageType } from '@/types';
import { Trash2, Star } from 'lucide-react';
import { supabase } from '@/lib/supabase';

interface UrlTableProps {
  urls: ProjectUrl[];
  onUpdate: () => void;
}

export default function UrlTable({ urls, onUpdate }: UrlTableProps) {
  async function deleteUrl(id: string) {
    await supabase.from('project_urls').delete().eq('id', id);
    onUpdate();
  }

  async function toggleStrategic(id: string, current: boolean) {
    await supabase.from('project_urls').update({ is_strategic: !current }).eq('id', id);
    onUpdate();
  }

  if (urls.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500 text-sm">
        Aucune URL. Ajoutez des URLs manuellement ou importez un CSV.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200">
            <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase">URL</th>
            <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase">Mot-cle</th>
            <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase">Type</th>
            <th className="text-center px-4 py-3 text-xs font-medium text-gray-500 uppercase">Strat.</th>
            <th className="text-right px-4 py-3 text-xs font-medium text-gray-500 uppercase">Actions</th>
          </tr>
        </thead>
        <tbody>
          {urls.map((u) => (
            <tr key={u.id} className="border-b border-gray-100 hover:bg-gray-50">
              <td className="px-4 py-3">
                <span className="text-blue-600 truncate block max-w-xs" title={u.url}>
                  {u.url}
                </span>
              </td>
              <td className="px-4 py-3 text-gray-700">{u.keyword || '-'}</td>
              <td className="px-4 py-3">
                <span className={`inline-block text-xs px-2 py-0.5 rounded-full ${PAGE_TYPE_COLORS[u.page_type as PageType]}`}>
                  {PAGE_TYPES[u.page_type as PageType] || u.page_type}
                </span>
              </td>
              <td className="px-4 py-3 text-center">
                <button onClick={() => toggleStrategic(u.id, u.is_strategic)}>
                  <Star
                    className={`w-4 h-4 ${u.is_strategic ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                  />
                </button>
              </td>
              <td className="px-4 py-3 text-right">
                <button
                  onClick={() => deleteUrl(u.id)}
                  className="text-gray-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
