'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { MaillageModel, MAILLAGE_MODELS } from '@/types';
import Header from '@/components/layout/Header';
import { Info } from 'lucide-react';

const MODEL_GUIDE: { model: MaillageModel; ideal: string; objectif: string }[] = [
  { model: 'cocon', ideal: 'Blogs, contenus editoriaux hierarchises', objectif: 'Pousser une page pilier via des pages enfants thematiques' },
  { model: 'topic_cluster', ideal: 'Blogs, guides, contenus informatifs', objectif: 'Regrouper du contenu autour d\'une page pilier (plus flexible)' },
  { model: 'silo', ideal: 'E-commerce, sites multi-thematiques', objectif: 'Separer les categories, peu de liens entre silos' },
  { model: 'circulaire', ideal: 'Sites ou toutes les pages doivent ranker', objectif: 'Distribution equitable du PageRank, pas de liens reciproques' },
  { model: 'silo_circulaire', ideal: 'Pages produit / conversion', objectif: 'Concentrer tout le jus vers UNE page commerciale' },
  { model: 'hybride', ideal: 'Sites mixtes (blog + boutique)', objectif: 'Progression info > commercial > transactionnel' },
  { model: 'libre', ideal: 'Tests, projets sans contrainte', objectif: 'Pas de regles strictes' },
];

export default function NewProjectPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [domain, setDomain] = useState('');
  const [model, setModel] = useState<MaillageModel>('libre');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !domain.trim()) return;

    setLoading(true);
    const { data, error } = await supabase
      .from('projects')
      .insert({
        name: name.trim(),
        domain: domain.trim(),
        maillage_model: model,
      })
      .select()
      .single();

    if (error) {
      alert(`Erreur : ${error.message}`);
      setLoading(false);
      return;
    }

    router.push(`/projects/${data.id}`);
  }

  return (
    <div>
      <Header title="Nouveau projet" subtitle="Configurez un nouveau projet de maillage" />

      <div className="flex gap-6 items-start">
        <form onSubmit={handleSubmit} className="w-full max-w-lg bg-white rounded-xl border border-gray-200 p-6 flex-shrink-0">
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Nom du projet</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: Blog Protealpes - Prise de masse"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Domaine ou sous-dossier</label>
            <input
              type="text"
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              placeholder="Ex: protealpes.com/prise-de-masse/"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">Modele de maillage</label>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value as MaillageModel)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {Object.entries(MAILLAGE_MODELS).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            disabled={loading || !name.trim() || !domain.trim()}
            className="w-full bg-blue-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-50"
          >
            {loading ? 'Creation...' : 'Creer le projet'}
          </button>
        </form>

        <div className="w-full max-w-xl bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center gap-2 mb-4">
            <Info className="w-4 h-4 text-blue-500" />
            <h3 className="font-semibold text-gray-900 text-sm">Guide des modeles de maillage</h3>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-2 pr-3 text-xs font-medium text-gray-500 uppercase">Modele</th>
                <th className="text-left py-2 pr-3 text-xs font-medium text-gray-500 uppercase">Ideal pour</th>
                <th className="text-left py-2 text-xs font-medium text-gray-500 uppercase">Objectif</th>
              </tr>
            </thead>
            <tbody>
              {MODEL_GUIDE.map((row) => (
                <tr
                  key={row.model}
                  onClick={() => setModel(row.model)}
                  className={`border-b border-gray-50 cursor-pointer transition-colors ${
                    model === row.model ? 'bg-blue-50' : 'hover:bg-gray-50'
                  }`}
                >
                  <td className="py-2.5 pr-3">
                    <span className={`inline-block text-xs font-medium px-2 py-0.5 rounded whitespace-nowrap ${
                      model === row.model ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'
                    }`}>
                      {MAILLAGE_MODELS[row.model]}
                    </span>
                  </td>
                  <td className="py-2.5 pr-3 text-gray-700 text-xs">{row.ideal}</td>
                  <td className="py-2.5 text-gray-600 text-xs">{row.objectif}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-xs text-gray-400 mt-3">Clique sur une ligne pour selectionner le modele.</p>
        </div>
      </div>
    </div>
  );
}
