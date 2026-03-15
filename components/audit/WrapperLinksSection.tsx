'use client';

import { useState } from 'react';
import { AuditWrapperLink } from '@/types';
import { ChevronDown, ChevronRight, WrapText } from 'lucide-react';
import BibleTip from './BibleTip';

interface Props {
  items: AuditWrapperLink[];
}

export default function WrapperLinksSection({ items }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white rounded-xl border border-gray-200">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3 text-left"
      >
        <div className="flex items-center gap-2">
          <WrapText className="w-4 h-4 text-yellow-500" />
          <span className="font-medium text-gray-900">Wrapper links</span>
          <span className="bg-yellow-100 text-yellow-700 text-xs px-2 py-0.5 rounded-full">{items.length}</span>
        </div>
        {open ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
      </button>

      {open && items.length > 0 && (
        <div className="border-t border-gray-100 px-4 py-3">
          <p className="text-xs text-gray-500 mb-3">Ancres trop longues (&gt;10 mots) ou vides. Google peine a identifier la partie importante.</p>
          <BibleTip
            erreurNum="Erreur n°9"
            title="Le wrapper link"
            pourquoi="Un wrapper link est un lien place sur tout un bloc (titre + description + prix + avis...) ou un lien avec une ancre vide. Google annonce etre capable d'identifier la partie importante, mais dans les faits cela complexifie le traitement et augmente l'information retrieval cost. C'est au mieux neutre, au pire negatif."
            impact="Google ne sait pas forcement quelle partie de l'ancre est la plus pertinente. De plus, un lien sur 'En savoir plus' ou une ancre vide n'apporte aucun signal semantique pour le positionnement de la page cible."
            correction={[
              "Identifiez les liens avec des ancres trop longues (>10 mots) : ce sont souvent des blocs entiers rendus cliquables (fiches produit, cards).",
              "Restructurez le HTML pour que le lien ne soit que sur le titre ou le mot-cle principal, pas sur tout le bloc.",
              "Pour les ancres vides (liens sur des images sans balise alt), ajoutez une balise alt pertinente contenant un terme cle.",
              "Rappel : pour un lien sur une image, l'ancre prise en compte est la balise alt. Remplir ses ALT avec des termes cles pertinents est essentiel.",
              "Evitez les ancres generiques type 'En savoir plus' ou 'Cliquez ici' sur les liens strategiques."
            ]}
            citation="Ce que Google considere comme important n'est pas forcement ce qu'on VEUT qu'il considere comme majeur. Cela complexifie le traitement et augmente l'information retrieval cost."
          />
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-gray-500 border-b">
                <th className="text-left py-2">Source</th>
                <th className="text-left py-2">Destination</th>
                <th className="text-left py-2">Ancre</th>
                <th className="text-left py-2">Probleme</th>
              </tr>
            </thead>
            <tbody>
              {items.slice(0, 50).map((item, i) => (
                <tr key={i} className="border-b border-gray-50">
                  <td className="py-2 text-blue-600 truncate max-w-[150px]" title={item.source}>{item.source}</td>
                  <td className="py-2 text-blue-600 truncate max-w-[150px]" title={item.destination}>{item.destination}</td>
                  <td className="py-2 text-gray-600 truncate max-w-[200px]" title={item.anchor}>{item.anchor}</td>
                  <td className="py-2 text-yellow-700 text-xs">{item.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {items.length > 50 && (
            <p className="text-xs text-gray-500 mt-2">... et {items.length - 50} autres</p>
          )}
        </div>
      )}

      {open && items.length === 0 && (
        <div className="border-t border-gray-100 px-4 py-3 text-sm text-green-600">
          Aucun wrapper link detecte.
        </div>
      )}
    </div>
  );
}
