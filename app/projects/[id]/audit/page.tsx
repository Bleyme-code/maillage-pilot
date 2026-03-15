'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { Project, AuditResults } from '@/types';
import Header from '@/components/layout/Header';
import AuditUploader from '@/components/audit/AuditUploader';
import AuditDashboard from '@/components/audit/AuditDashboard';

export default function AuditPage() {
  const params = useParams();
  const projectId = params.id as string;
  const [project, setProject] = useState<Project | null>(null);
  const [results, setResults] = useState<AuditResults | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProject();
  }, [projectId]);

  async function loadProject() {
    const { data } = await supabase.from('projects').select('*').eq('id', projectId).single();
    if (data) setProject(data);
    setLoading(false);
  }

  async function handleResults(auditResults: AuditResults) {
    setResults(auditResults);

    await supabase.from('audits').insert({
      project_id: projectId,
      results: auditResults,
      total_links: auditResults.stats.totalLinks,
    });
  }

  function exportCsv() {
    if (!results) return;

    const lines: string[] = ['Categorie,URL,Detail,Valeur'];

    results.underLinked.forEach((item) => {
      lines.push(`Sous-maillee,${item.url},,${item.incomingCount} liens`);
    });

    results.lowAnchorDiversity.forEach((item) => {
      lines.push(`Faible diversite,${item.url},"${item.anchors.join('; ')}",${item.distinctAnchors} ancres`);
    });

    results.cannibalAnchors.forEach((item) => {
      lines.push(`Cannibale,"${item.anchor}","${item.urls.join('; ')}",${item.urls.length} URLs`);
    });

    results.wrapperLinks.forEach((item) => {
      lines.push(`Wrapper,${item.source},${item.destination},"${item.reason}"`);
    });

    results.nofollowLinks.forEach((item) => {
      lines.push(`NoFollow,${item.source},${item.destination},"${item.anchor}"`);
    });

    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `audit-${project?.name || 'export'}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  if (loading) return <div className="text-gray-500">Chargement...</div>;
  if (!project) return <div className="text-red-500">Projet introuvable</div>;

  return (
    <div>
      <Header title="Audit du maillage" subtitle={project.name} />

      <AuditUploader onResults={handleResults} />

      {results && <AuditDashboard results={results} onExport={exportCsv} />}
    </div>
  );
}
