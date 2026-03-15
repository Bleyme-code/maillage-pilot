'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Project } from '@/types';
import { LayoutDashboard, FolderPlus, Network, Bot, ChevronDown, ChevronRight, Sparkles } from 'lucide-react';

export default function Sidebar() {
  const pathname = usePathname();
  const [projects, setProjects] = useState<Project[]>([]);
  const [expandedProject, setExpandedProject] = useState<string | null>(null);

  useEffect(() => {
    loadProjects();
  }, []);

  useEffect(() => {
    const match = pathname.match(/\/projects\/([^/]+)/);
    if (match) setExpandedProject(match[1]);
  }, [pathname]);

  async function loadProjects() {
    const { data } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });
    if (data) setProjects(data);
  }

  const isActive = (path: string) => pathname === path;

  return (
    <aside className="w-64 bg-[#1A1D23] text-gray-300 h-screen flex flex-col fixed left-0 top-0 z-40">
      <div className="p-5 border-b border-gray-700">
        <Link href="/" className="flex items-center gap-2">
          <Network className="w-6 h-6 text-blue-400" />
          <span className="text-lg font-bold text-white">Maillage Pilot</span>
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto p-3">
        <Link
          href="/"
          className={`flex items-center gap-2 px-3 py-2 rounded-lg mb-1 text-sm transition-colors ${
            isActive('/') ? 'bg-blue-600 text-white' : 'hover:bg-gray-700'
          }`}
        >
          <LayoutDashboard className="w-4 h-4" />
          Dashboard
        </Link>

        <Link
          href="/projects/new"
          className={`flex items-center gap-2 px-3 py-2 rounded-lg mb-3 text-sm transition-colors ${
            isActive('/projects/new') ? 'bg-blue-600 text-white' : 'hover:bg-gray-700'
          }`}
        >
          <FolderPlus className="w-4 h-4" />
          Nouveau projet
        </Link>

        <div className="text-xs uppercase text-gray-500 px-3 mb-2 mt-4">Projets</div>

        {projects.map((project) => (
          <div key={project.id} className="mb-1">
            <button
              onClick={() => setExpandedProject(expandedProject === project.id ? null : project.id)}
              className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors text-left ${
                expandedProject === project.id ? 'bg-gray-700 text-white' : 'hover:bg-gray-700'
              }`}
            >
              {expandedProject === project.id ? (
                <ChevronDown className="w-3 h-3 flex-shrink-0" />
              ) : (
                <ChevronRight className="w-3 h-3 flex-shrink-0" />
              )}
              <span className="truncate">{project.name}</span>
            </button>

            {expandedProject === project.id && (
              <div className="ml-5 mt-1 space-y-1">
                <Link
                  href={`/projects/${project.id}`}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded text-xs transition-colors ${
                    isActive(`/projects/${project.id}`) ? 'text-blue-400' : 'hover:text-white'
                  }`}
                >
                  <Network className="w-3 h-3" />
                  URLs
                </Link>
                <Link
                  href={`/projects/${project.id}/audit`}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded text-xs transition-colors ${
                    isActive(`/projects/${project.id}/audit`) ? 'text-blue-400' : 'hover:text-white'
                  }`}
                >
                  <LayoutDashboard className="w-3 h-3" />
                  Audit
                </Link>
                <Link
                  href={`/projects/${project.id}/suggestions`}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded text-xs transition-colors ${
                    isActive(`/projects/${project.id}/suggestions`) ? 'text-blue-400' : 'hover:text-white'
                  }`}
                >
                  <Sparkles className="w-3 h-3" />
                  Suggestions
                </Link>
                <Link
                  href={`/projects/${project.id}/assistant`}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded text-xs transition-colors ${
                    isActive(`/projects/${project.id}/assistant`) ? 'text-blue-400' : 'hover:text-white'
                  }`}
                >
                  <Bot className="w-3 h-3" />
                  Assistant IA
                </Link>
              </div>
            )}
          </div>
        ))}
      </nav>
    </aside>
  );
}
