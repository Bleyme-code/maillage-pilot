'use client';

import { useState } from 'react';
import { DraftArticle, PageType, PAGE_TYPES } from '@/types';
import { FileText, Plus, X } from 'lucide-react';

interface DraftFormProps {
  domain: string;
  onSubmit: (draft: DraftArticle) => void;
  loading: boolean;
}

export default function DraftForm({ domain, onSubmit, loading }: DraftFormProps) {
  const [title, setTitle] = useState('');
  const [targetUrl, setTargetUrl] = useState('');
  const [targetKeyword, setTargetKeyword] = useState('');
  const [secondaryKeywords, setSecondaryKeywords] = useState<string[]>([]);
  const [newKeyword, setNewKeyword] = useState('');
  const [pageType, setPageType] = useState<PageType>('editorial');
  const [contentSummary, setContentSummary] = useState('');

  function addKeyword() {
    if (newKeyword.trim() && !secondaryKeywords.includes(newKeyword.trim())) {
      setSecondaryKeywords([...secondaryKeywords, newKeyword.trim()]);
      setNewKeyword('');
    }
  }

  function removeKeyword(kw: string) {
    setSecondaryKeywords(secondaryKeywords.filter((k) => k !== kw));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSubmit({
      title: title.trim(),
      target_url: targetUrl.trim() || `${domain}/${title.toLowerCase().replace(/\s+/g, '-')}/`,
      target_keyword: targetKeyword.trim(),
      secondary_keywords: secondaryKeywords,
      page_type: pageType,
      content_summary: contentSummary.trim() || undefined,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-200 p-5">
      <div className="flex items-center gap-2 mb-4">
        <FileText className="w-4 h-4 text-blue-600" />
        <h3 className="font-semibold text-gray-900 text-sm">Brouillon d&apos;article</h3>
      </div>

      <div className="space-y-3">
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Titre de l&apos;article *</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ex: Comment choisir sa whey pour le cyclisme"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">URL prevue</label>
          <input
            type="text"
            value={targetUrl}
            onChange={(e) => setTargetUrl(e.target.value)}
            placeholder={`${domain}/slug-article/`}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Mot-cle cible principal *</label>
          <input
            type="text"
            value={targetKeyword}
            onChange={(e) => setTargetKeyword(e.target.value)}
            placeholder="Ex: whey cyclisme"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Mots-cles secondaires</label>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={newKeyword}
              onChange={(e) => setNewKeyword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addKeyword())}
              placeholder="Ajouter un mot-cle..."
              className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="button"
              onClick={addKeyword}
              className="bg-gray-100 p-2 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <Plus className="w-4 h-4 text-gray-600" />
            </button>
          </div>
          {secondaryKeywords.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {secondaryKeywords.map((kw) => (
                <span key={kw} className="flex items-center gap-1 bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded-md">
                  {kw}
                  <button type="button" onClick={() => removeKeyword(kw)}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Type de page</label>
          <select
            value={pageType}
            onChange={(e) => setPageType(e.target.value as PageType)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {Object.entries(PAGE_TYPES).map(([key, label]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Resume du contenu (optionnel)</label>
          <textarea
            value={contentSummary}
            onChange={(e) => setContentSummary(e.target.value)}
            placeholder="Decrivez brievement le contenu prevu pour aider l'IA a mieux cibler les suggestions..."
            rows={3}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading || !title.trim() || !targetKeyword.trim()}
        className="w-full mt-4 bg-blue-600 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <span className="animate-spin">⏳</span>
            Analyse en cours...
          </>
        ) : (
          'Generer les suggestions de maillage'
        )}
      </button>
    </form>
  );
}
