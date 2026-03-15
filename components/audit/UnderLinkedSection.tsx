'use client';

import { useState } from 'react';
import { AuditUnderLinked } from '@/types';
import { ChevronDown, ChevronRight, AlertTriangle } from 'lucide-react';
import BibleTip from './BibleTip';

interface Props {
  items: AuditUnderLinked[];
}

export default function UnderLinkedSection({ items }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white rounded-xl border border-gray-200">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3 text-left"
      >
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-red-500" />
          <span className="font-medium text-gray-900">Pages sous-maillees</span>
          <span className="bg-red-100 text-red-700 text-xs px-2 py-0.5 rounded-full">{items.length}</span>
        </div>
        {open ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
      </button>

      {open && items.length > 0 && (
        <div className="border-t border-gray-100 px-4 py-3">
          <p className="text-xs text-gray-500 mb-3">Pages avec moins de 7 liens entrants internes. Minimum recommande : 7-11 liens sur des ancres distinctes.</p>
          <BibleTip
            erreurNum="Erreur n°2"
            title="Pages sous-maillees"
            pourquoi="Une page qui recoit trop peu de liens internes est quasi invisible pour Google. Le PageRank ne lui parvient pas suffisamment, ce qui limite son indexation et son positionnement. Chaque lien interne transfere une fraction du PageRank : moins de liens = moins de puissance SEO."
            impact="Les pages avec 11+ ancres distinctes dans leurs liens entrants generent 13x plus de visites SEO que celles avec une seule ancre (etude My Ranking Metrics sur 24M de pages)."
            correction={[
              "Identifiez les pages strategiques (conversion, trafic cible) dans la liste ci-dessous.",
              "Ajoutez des liens contextuels depuis des articles thematiquement proches (2 a 5 liens pour 1000 mots dans le contenu).",
              "Variez les ancres de lien pour cibler differents mots-cles secondaires.",
              "Privilegiez les liens dans le contenu principal (70% du poids) plutot que dans le footer ou la sidebar (30%).",
              "Visez un minimum de 7 a 11 liens entrants sur des ancres distinctes pour chaque page importante."
            ]}
            citation="Les pages avec au moins 11 ancres distinctes dans leurs liens entrants internes generent 13 fois plus de visites SEO que celles avec une seule ancre."
          />
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-gray-500 border-b">
                <th className="text-left py-2">URL</th>
                <th className="text-right py-2">Liens entrants</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, i) => (
                <tr key={i} className="border-b border-gray-50">
                  <td className="py-2 text-blue-600 truncate max-w-md" title={item.url}>{item.url}</td>
                  <td className="py-2 text-right">
                    <span className="bg-red-100 text-red-700 text-xs px-2 py-0.5 rounded">{item.incomingCount}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {open && items.length === 0 && (
        <div className="border-t border-gray-100 px-4 py-3 text-sm text-green-600">
          Aucune page sous-maillee detectee.
        </div>
      )}
    </div>
  );
}
