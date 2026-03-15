'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { Project, ProjectUrl, MAILLAGE_MODELS, MaillageModel } from '@/types';
import Header from '@/components/layout/Header';
import UrlForm from '@/components/projects/UrlForm';
import UrlTable from '@/components/projects/UrlTable';
import CsvImport from '@/components/projects/CsvImport';

export default function ProjectDetailPage() {
  const params = useParams();
  const projectId = params.id as string;
  const [project, setProject] = useState<Project | null>(null);
  const [urls, setUrls] = useState<ProjectUrl[]>([]);
  const [loading, setLoading] = useState(true);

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

  if (loading) return <div className="text-gray-500">Chargement...</div>;
  if (!project) return <div className="text-red-500">Projet introuvable</div>;

  return (
    <div>
      <Header
        title={project.name}
        subtitle={`${project.domain} - ${MAILLAGE_MODELS[project.maillage_model as MaillageModel] || project.maillage_model}`}
      />

      <div className="flex items-center gap-3 mb-4">
        <CsvImport projectId={projectId} onImported={loadData} />
        <span className="text-sm text-gray-500">{urls.length} URL(s)</span>
      </div>

      <UrlForm projectId={projectId} onAdded={loadData} />

      <UrlTable urls={urls} onUpdate={loadData} />
    </div>
  );
}
