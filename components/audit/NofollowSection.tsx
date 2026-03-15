'use client';

import { useState } from 'react';
import { AuditNofollowLink } from '@/types';
import { ChevronDown, ChevronRight, ShieldOff } from 'lucide-react';
import BibleTip from './BibleTip';

interface Props {
  items: AuditNofollowLink[];
}

export default function NofollowSection({ items }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white rounded-xl border border-gray-200">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3 text-left"
      >
        <div className="flex items-center gap-2">
          <ShieldOff className="w-4 h-4 text-red-500" />
          <span className="font-medium text-gray-900">Liens NoFollow internes</span>
          <span className="bg-red-100 text-red-700 text-xs px-2 py-0.5 rounded-full">{items.length}</span>
        </div>
        {open ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
      </button>

      {open && items.length > 0 && (
        <div className="border-t border-gray-100 px-4 py-3">
          <p className="text-xs text-gray-500 mb-3">Un lien NoFollow interne est pire qu&apos;un lien externe en termes de conservation du PageRank. Jamais de NF en interne.</p>
          <BibleTip
            erreurNum="Erreur n°4"
            title="Les liens NoFollow internes"
            pourquoi="Un lien NoFollow interne envoie le surfeur aleatoire dans l'immensite de l'index Google, et les chances qu'il retourne rapidement sur vos pages sont minimes. En termes de conservation du PageRank interne, un lien NoFollow est bien PIRE qu'un lien externe classique."
            impact="Le lien externe vers une page proche de votre thematique garde le surfeur dans une zone d'internet proche de vos pages. Le NoFollow, lui, detruit purement le PageRank. Pire encore : une balise meta robots nofollow globale impacte TOUS les liens de la page sans distinction."
            correction={[
              "Supprimez l'attribut rel='nofollow' de tous vos liens internes identifies ci-dessous.",
              "Verifiez aussi qu'aucune page n'a de balise <meta name='robots' content='nofollow'> globale (Screaming Frog > Directives > filtrer par Nofollow).",
              "Si vous voulez empecher Google de suivre un lien interne sans perdre de PageRank, utilisez l'obfuscation de lien plutot que le NoFollow.",
              "Les liens obfusques permettent de canaliser le PageRank vers les pages souhaitees sans perte de jus.",
              "Priorite absolue : traitez d'abord les NoFollow sur les liens vers vos pages strategiques (pages de conversion, pages piliers)."
            ]}
            citation="En termes de conservation du PRi, un lien en NoFollow est bien pire que de faire un lien externe. Le lien externe garde le surfeur dans une zone proche, le NoFollow l'envoie dans l'immensite de l'index."
          />
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-gray-500 border-b">
                <th className="text-left py-2">Source</th>
                <th className="text-left py-2">Destination</th>
                <th className="text-left py-2">Ancre</th>
              </tr>
            </thead>
            <tbody>
              {items.slice(0, 50).map((item, i) => (
                <tr key={i} className="border-b border-gray-50">
                  <td className="py-2 text-blue-600 truncate max-w-[200px]" title={item.source}>{item.source}</td>
                  <td className="py-2 text-blue-600 truncate max-w-[200px]" title={item.destination}>{item.destination}</td>
                  <td className="py-2 text-gray-600">{item.anchor}</td>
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
          Aucun lien NoFollow interne detecte.
        </div>
      )}
    </div>
  );
}
