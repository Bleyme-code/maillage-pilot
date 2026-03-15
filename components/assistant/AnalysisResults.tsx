'use client';

import { AnalysisResult } from '@/types';
import DirectionCard from './DirectionCard';
import CtaBrief from './CtaBrief';
import CannibalizationAlerts from './CannibalizationAlerts';

interface AnalysisResultsProps {
  result: AnalysisResult;
}

export default function AnalysisResults({ result }: AnalysisResultsProps) {
  const avantLinks = result.analysis.filter((l) => l.direction === 'AVANT');
  const apresLinks = result.analysis.filter((l) => l.direction === 'APRES');

  return (
    <div className="space-y-6">
      {result.summary && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <h3 className="font-medium text-blue-900 mb-1">Resume strategique</h3>
          <p className="text-sm text-blue-800">{result.summary}</p>
        </div>
      )}

      <div>
        <h3 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
          <span className="bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded text-xs font-bold">APRES</span>
          Liens a placer dans ton contenu
          <span className="text-gray-400 text-sm font-normal">({apresLinks.length})</span>
        </h3>
        <div className="space-y-2">
          {apresLinks.map((link, i) => (
            <DirectionCard key={i} link={link} />
          ))}
          {apresLinks.length === 0 && (
            <p className="text-sm text-gray-500">Aucun lien APRES recommande.</p>
          )}
        </div>
      </div>

      <div>
        <h3 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
          <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded text-xs font-bold">AVANT</span>
          Pages depuis lesquelles mailler ta page
          <span className="text-gray-400 text-sm font-normal">({avantLinks.length})</span>
        </h3>
        <div className="space-y-2">
          {avantLinks.map((link, i) => (
            <DirectionCard key={i} link={link} />
          ))}
          {avantLinks.length === 0 && (
            <p className="text-sm text-gray-500">Aucun lien AVANT recommande.</p>
          )}
        </div>
      </div>

      <CtaBrief items={result.cta_brief} />

      <CannibalizationAlerts alerts={result.cannibalization_alerts} />
    </div>
  );
}
