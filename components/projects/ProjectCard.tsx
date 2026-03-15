'use client';

import Link from 'next/link';
import { Project, MAILLAGE_MODELS, MaillageModel } from '@/types';
import { Network, Bot, LayoutDashboard, Trash2 } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onDelete: (id: string) => void;
}

export default function ProjectCard({ project, onDelete }: ProjectCardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-gray-900">{project.name}</h3>
          <p className="text-sm text-gray-500 mt-0.5">{project.domain}</p>
        </div>
        <button
          onClick={() => {
            if (confirm('Supprimer ce projet ?')) onDelete(project.id);
          }}
          className="text-gray-400 hover:text-red-500 transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      <div className="mb-4">
        <span className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
          {MAILLAGE_MODELS[project.maillage_model as MaillageModel] || project.maillage_model}
        </span>
      </div>

      <div className="flex gap-2">
        <Link
          href={`/projects/${project.id}`}
          className="flex items-center gap-1 text-xs bg-blue-50 text-blue-700 px-3 py-1.5 rounded-lg hover:bg-blue-100 transition-colors"
        >
          <Network className="w-3 h-3" />
          URLs
        </Link>
        <Link
          href={`/projects/${project.id}/audit`}
          className="flex items-center gap-1 text-xs bg-orange-50 text-orange-700 px-3 py-1.5 rounded-lg hover:bg-orange-100 transition-colors"
        >
          <LayoutDashboard className="w-3 h-3" />
          Audit
        </Link>
        <Link
          href={`/projects/${project.id}/assistant`}
          className="flex items-center gap-1 text-xs bg-purple-50 text-purple-700 px-3 py-1.5 rounded-lg hover:bg-purple-100 transition-colors"
        >
          <Bot className="w-3 h-3" />
          IA
        </Link>
      </div>
    </div>
  );
}
