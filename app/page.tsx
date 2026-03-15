'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Project } from '@/types';
import Header from '@/components/layout/Header';
import ProjectCard from '@/components/projects/ProjectCard';
import Link from 'next/link';
import { FolderPlus } from 'lucide-react';

export default function DashboardPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProjects();
  }, []);

  async function loadProjects() {
    const { data } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });
    if (data) setProjects(data);
    setLoading(false);
  }

  async function deleteProject(id: string) {
    await supabase.from('projects').delete().eq('id', id);
    setProjects(projects.filter((p) => p.id !== id));
  }

  return (
    <div>
      <Header title="Dashboard" subtitle="Tous vos projets de maillage interne" />

      {loading ? (
        <div className="text-gray-500">Chargement...</div>
      ) : projects.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-500 mb-4">Aucun projet pour le moment</p>
          <Link
            href="/projects/new"
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <FolderPlus className="w-4 h-4" />
            Creer un projet
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} onDelete={deleteProject} />
          ))}
        </div>
      )}
    </div>
  );
}
