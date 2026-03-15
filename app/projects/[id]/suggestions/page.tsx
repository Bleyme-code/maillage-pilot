'use client';

import { useState, useEffect, use } from 'react';
import { supabase } from '@/lib/supabase';
import { Project, ProjectUrl, DraftArticle, GscPage, SuggestionResult } from '@/types';
import Header from '@/components/layout/Header';
import GscConnector from '@/components/suggestions/GscConnector';
import DraftForm from '@/components/suggestions/DraftForm';
import SuggestionResults from '@/components/suggestions/SuggestionResults';
import { Loader2, Database } from 'lucide-react';

export default function SuggestionsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [project, setProject] = useState<Project | null>(null);
  const [projectUrls, setProjectUrls] = useState<ProjectUrl[]>([]);
  const [gscConnected, setGscConnected] = useState(false);
  const [gscPages, setGscPages] = useState<GscPage[]>([]);
  const [loadingGsc, setLoadingGsc] = useState(false);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const [results, setResults] = useState<SuggestionResult | null>(null);
  const [draftTitle, setDraftTitle] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadProject();
    loadProjectUrls();
  }, [id]);

  async function loadProject() {
    const { data } = await supabase.from('projects').select('*').eq('id', id).single();
    if (data) setProject(data);
  }

  async function loadProjectUrls() {
    const { data } = await supabase
      .from('project_urls')
      .select('*')
      .eq('project_id', id)
      .order('created_at', { ascending: true });
    if (data) setProjectUrls(data);
  }

  async function handleGscConnected(siteUrl: string) {
    setGscConnected(true);
    setLoadingGsc(true);
    try {
      const res = await fetch(`/api/gsc/pages?projectId=${id}`);
      const data = await res.json();
      if (data.pages) {
        setGscPages(data.pages);
      }
    } catch (err) {
      console.error('Erreur chargement GSC:', err);
    }
    setLoadingGsc(false);
  }

  async function handleSubmitDraft(draft: DraftArticle) {
    setLoadingSuggestions(true);
    setError(null);
    setResults(null);
    setDraftTitle(draft.title);

    try {
      const res = await fetch('/api/suggestions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          draft,
          gscPages,
          maillageModel: project?.maillage_model || 'libre',
          projectUrls: projectUrls.map((u) => ({
            url: u.url,
            keyword: u.keyword,
            page_type: u.page_type,
            is_strategic: u.is_strategic,
          })),
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || 'Erreur serveur');
      }

      const data = await res.json();
      setResults(data);
    } catch (err) {
      setError((err as Error).message);
    }
    setLoadingSuggestions(false);
  }

  if (!project) {
    return (
      <div className="flex items-center gap-2 text-gray-500">
        <Loader2 className="w-4 h-4 animate-spin" />
        Chargement...
      </div>
    );
  }

  return (
    <div>
      <Header
        title="Suggestions de maillage"
        subtitle={`${project.name} - Planifiez le maillage de vos futurs articles`}
      />

      <div className="space-y-4 mb-6">
        <GscConnector projectId={id} onConnected={handleGscConnected} />

        {gscConnected && loadingGsc && (
          <div className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin text-blue-500" />
            <span className="text-sm text-gray-600">Chargement des donnees GSC...</span>
          </div>
        )}

        {gscConnected && !loadingGsc && gscPages.length > 0 && (
          <div className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-2">
            <Database className="w-4 h-4 text-blue-500" />
            <span className="text-sm text-gray-700">
              <strong>{gscPages.length}</strong> pages chargees depuis la GSC
            </span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <DraftForm
            domain={project.domain}
            onSubmit={handleSubmitDraft}
            loading={loadingSuggestions}
          />
        </div>

        <div className="lg:col-span-2">
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          {loadingSuggestions && (
            <div className="bg-white rounded-xl border border-gray-200 p-8 flex flex-col items-center gap-3">
              <Loader2 className="w-6 h-6 animate-spin text-blue-500" />
              <p className="text-sm text-gray-600">L&apos;IA analyse vos donnees GSC et genere les suggestions...</p>
              <p className="text-xs text-gray-400">Cela peut prendre 10 a 30 secondes</p>
            </div>
          )}

          {results && !loadingSuggestions && (
            <SuggestionResults results={results} draftTitle={draftTitle} />
          )}

          {!results && !loadingSuggestions && !error && (
            <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
              <p className="text-sm text-gray-500 mb-2">Remplissez le formulaire de brouillon pour obtenir des suggestions</p>
              <p className="text-xs text-gray-400">
                L&apos;IA analysera vos donnees GSC et les pages du projet pour vous recommander les meilleurs liens internes.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
