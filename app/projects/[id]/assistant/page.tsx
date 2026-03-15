'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { Project, ProjectUrl, AnalysisResult, MaillageModel } from '@/types';
import Header from '@/components/layout/Header';
import UrlSelector from '@/components/assistant/UrlSelector';
import AnalysisResults from '@/components/assistant/AnalysisResults';
import { Bot, Loader2 } from 'lucide-react';

export default function AssistantPage() {
  const params = useParams();
  const projectId = params.id as string;
  const [project, setProject] = useState<Project | null>(null);
  const [urls, setUrls] = useState<ProjectUrl[]>([]);
  const [selectedUrl, setSelectedUrl] = useState<ProjectUrl | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadData();
  }, [projectId]);

  async function loadData() {
    const [projectRes, urlsRes] = await Promise.all([
      supabase.from('projects').select('*').eq('id', projectId).single(),
      supabase.from('project_urls').select('*').eq('project_id', projectId).order('created_at', { ascending: true }),
    ]);

    if (projectRes.data) setProject(projectRes.data);
    if (urlsRes.data) setUrls(urlsRes.data);
    setLoading(false);
  }

  async function analyze() {
    if (!selectedUrl || !project) return;

    setAnalyzing(true);
    setError('');
    setResult(null);

    try {
      const otherUrls = urls
        .filter((u) => u.id !== selectedUrl.id)
        .map((u) => ({
          url: u.url,
          keyword: u.keyword,
          page_type: u.page_type,
          is_strategic: u.is_strategic,
        }));

      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetUrl: selectedUrl.url,
          targetKeyword: selectedUrl.keyword,
          targetPageType: selectedUrl.page_type,
          maillageModel: project.maillage_model,
          projectUrls: otherUrls,
        }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Erreur serveur');
      }

      const data: AnalysisResult = await response.json();
      setResult(data);

      // Sauvegarder l'analyse
      await supabase.from('analyses').insert({
        project_id: projectId,
        target_url_id: selectedUrl.id,
        result: data,
      });
    } catch (err) {
      setError((err as Error).message);
    }

    setAnalyzing(false);
  }

  if (loading) return <div className="text-gray-500">Chargement...</div>;
  if (!project) return <div className="text-red-500">Projet introuvable</div>;

  return (
    <div>
      <Header title="Assistant de maillage IA" subtitle={project.name} />

      {urls.length < 2 ? (
        <div className="text-center py-12 text-gray-500">
          <p>Ajoutez au moins 2 URLs au projet pour utiliser l&apos;assistant.</p>
        </div>
      ) : (
        <>
          <UrlSelector urls={urls} selectedId={selectedUrl?.id || null} onSelect={setSelectedUrl} />

          {selectedUrl && (
            <div className="mb-6">
              <button
                onClick={analyze}
                disabled={analyzing}
                className="flex items-center gap-2 bg-purple-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors disabled:opacity-50"
              >
                {analyzing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Analyse en cours...
                  </>
                ) : (
                  <>
                    <Bot className="w-4 h-4" />
                    Analyser le maillage
                  </>
                )}
              </button>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          {result && <AnalysisResults result={result} />}
        </>
      )}
    </div>
  );
}
