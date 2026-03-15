'use client';

import { useState } from 'react';
import { AuditAnchorDiversity } from '@/types';
import { ChevronDown, ChevronRight, AlertTriangle } from 'lucide-react';
import BibleTip from './BibleTip';

interface Props {
  items: AuditAnchorDiversity[];
}

export default function AnchorDiversitySection({ items }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white rounded-xl border border-gray-200">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3 text-left"
      >
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-orange-500" />
          <span className="font-medium text-gray-900">Manque de diversite d&apos;ancres</span>
          <span className="bg-orange-100 text-orange-700 text-xs px-2 py-0.5 rounded-full">{items.length}</span>
        </div>
        {open ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
      </button>

      {open && items.length > 0 && (
        <div className="border-t border-gray-100 px-4 py-3">
          <p className="text-xs text-gray-500 mb-3">Pages avec moins de 3 ancres distinctes. 11+ ancres distinctes = 13x plus de visites SEO.</p>
          <BibleTip
            erreurNum="Erreur n°3"
            title="Trop peu de variete d'ancres"
            pourquoi="En utilisant systematiquement la meme ancre pour les liens pointant vers une page, on restreint sa capacite a se positionner sur une variete de mots-cles pertinents. Apres ~30 liens sur la meme ancre, Google ne prend plus en compte les liens supplementaires sur cette ancre."
            impact="Diversifier les ancres permet de cibler un eventail plus large de requetes et d'augmenter le trafic organique. Chaque lien interne contribue au positionnement de la page cible sur des requetes proches ou identiques a l'ancre utilisee."
            correction={[
              "Listez les ancres actuelles de chaque page concernee (colonne 'Ancres' ci-dessous).",
              "Pour chaque page, identifiez 5 a 10 mots-cles secondaires pertinents via la Search Console ou un outil de mots-cles.",
              "Reecrivez les ancres dans les articles sources pour utiliser ces variantes (synonymes, longue traine, expressions naturelles).",
              "Important : sur une meme page source, seule la premiere ancre vers une destination est prise en compte par Google. Placez l'ancre la plus strategique en premier dans le code.",
              "Ne depassez pas 30 liens sur une meme ancre, diversifiez au-dela."
            ]}
            citation="Lorsqu'une page A contient plusieurs liens pointant vers une meme page B, seul le premier lien apparaissant dans le code source sera pris en compte pour l'ancrage."
          />
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-gray-500 border-b">
                <th className="text-left py-2">URL</th>
                <th className="text-right py-2">Ancres distinctes</th>
                <th className="text-left py-2 pl-4">Ancres</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, i) => (
                <tr key={i} className="border-b border-gray-50">
                  <td className="py-2 text-blue-600 truncate max-w-xs" title={item.url}>{item.url}</td>
                  <td className="py-2 text-right">
                    <span className="bg-orange-100 text-orange-700 text-xs px-2 py-0.5 rounded">{item.distinctAnchors}</span>
                  </td>
                  <td className="py-2 pl-4 text-gray-600 text-xs">{item.anchors.join(', ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {open && items.length === 0 && (
        <div className="border-t border-gray-100 px-4 py-3 text-sm text-green-600">
          Toutes les pages ont une diversite d&apos;ancres suffisante.
        </div>
      )}
    </div>
  );
}
