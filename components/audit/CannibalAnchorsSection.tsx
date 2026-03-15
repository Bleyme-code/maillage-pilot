'use client';

import { useState } from 'react';
import { AuditCannibalAnchor } from '@/types';
import { ChevronDown, ChevronRight, Repeat } from 'lucide-react';
import BibleTip from './BibleTip';

interface Props {
  items: AuditCannibalAnchor[];
}

export default function CannibalAnchorsSection({ items }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white rounded-xl border border-gray-200">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3 text-left"
      >
        <div className="flex items-center gap-2">
          <Repeat className="w-4 h-4 text-purple-500" />
          <span className="font-medium text-gray-900">Ancres cannibales</span>
          <span className="bg-purple-100 text-purple-700 text-xs px-2 py-0.5 rounded-full">{items.length}</span>
        </div>
        {open ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
      </button>

      {open && items.length > 0 && (
        <div className="border-t border-gray-100 px-4 py-3">
          <p className="text-xs text-gray-500 mb-3">Meme ancre pointant vers des URLs differentes. Google ne peut pas determiner la page la plus pertinente.</p>
          <BibleTip
            erreurNum="Erreur n°5"
            title="Les ancres cannibales"
            pourquoi="Quand plusieurs pages recoivent des liens sur la meme ancre (souvent un mot-cle principal), Google a du mal a determiner laquelle est la plus pertinente pour ce mot-cle. C'est une cause majeure de cannibalisation : la mauvaise page finit par ranker."
            impact="Une grande part des problemes de cannibalisation SEO viennent de la. Quand ce n'est pas la bonne page qui rank sur une requete donnee, une repasse complete sur le maillage interne permet souvent de le resoudre."
            correction={[
              "Pour chaque ancre cannibale ci-dessous, decidez quelle est LA page cible principale pour ce mot-cle.",
              "Reecrivez les ancres des liens vers les autres pages pour les differencier (utilisez des variantes, des synonymes ou des mots-cles secondaires propres a chaque page).",
              "Seule exception : le multi-ranking volontaire (article edito + landing page visant la meme SERP mixte sur des intentions differentes).",
              "N'incluez que les ancres vraiment problematiques. Les ancres generiques ('en savoir plus', 'cliquez ici') sont normales et a ignorer.",
              "Exportez la liste et traitez page par page dans vos contenus."
            ]}
            citation="Chaque lien interne est l'occasion de donner une indication claire sur ce que traite la page par rapport aux autres et ce qu'elle ne traite pas."
          />
          {items.map((item, i) => (
            <div key={i} className="mb-3 p-3 bg-purple-50 rounded-lg">
              <div className="font-medium text-sm text-purple-800 mb-1">&quot;{item.anchor}&quot;</div>
              <ul className="text-xs text-gray-600 space-y-1">
                {item.urls.map((url, j) => (
                  <li key={j} className="text-blue-600">{url}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {open && items.length === 0 && (
        <div className="border-t border-gray-100 px-4 py-3 text-sm text-green-600">
          Aucune ancre cannibale detectee.
        </div>
      )}
    </div>
  );
}
