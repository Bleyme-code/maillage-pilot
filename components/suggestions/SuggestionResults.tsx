'use client';

import { SuggestionResult, LinkSuggestion } from '@/types';
import { ArrowRight, ArrowLeft, AlertTriangle, Lightbulb, BookOpen, Target } from 'lucide-react';

interface SuggestionResultsProps {
  results: SuggestionResult;
  draftTitle: string;
}

function PriorityBadge({ priority }: { priority: string }) {
  const colors = {
    haute: 'bg-red-100 text-red-700',
    moyenne: 'bg-orange-100 text-orange-700',
    basse: 'bg-gray-100 text-gray-600',
  };
  return (
    <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded ${colors[priority as keyof typeof colors] || colors.basse}`}>
      {priority}
    </span>
  );
}

function SuggestionCard({ suggestion, draftTitle }: { suggestion: LinkSuggestion; draftTitle: string }) {
  const isTowardsDraft = suggestion.direction === 'VERS_BROUILLON';

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-sm transition-shadow">
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          {isTowardsDraft ? (
            <div className="flex items-center gap-1.5 text-green-700 bg-green-50 px-2 py-1 rounded text-xs font-medium">
              <ArrowRight className="w-3.5 h-3.5" />
              Lien VERS le brouillon
            </div>
          ) : (
            <div className="flex items-center gap-1.5 text-blue-700 bg-blue-50 px-2 py-1 rounded text-xs font-medium">
              <ArrowLeft className="w-3.5 h-3.5" />
              Lien DEPUIS le brouillon
            </div>
          )}
          <PriorityBadge priority={suggestion.priority} />
        </div>
        <span className="text-[10px] text-gray-400">Placement: {suggestion.link_placement}</span>
      </div>

      <div className="mb-2">
        <p className="text-sm font-medium text-gray-900 truncate" title={suggestion.existing_url}>
          {suggestion.existing_url}
        </p>
        <p className="text-xs text-gray-500">Mot-cle: {suggestion.existing_keyword}</p>
      </div>

      {suggestion.gsc_data && (suggestion.gsc_data.clicks > 0 || suggestion.gsc_data.impressions > 0) && (
        <div className="flex gap-3 mb-2 text-xs">
          <span className="text-gray-500">
            <strong className="text-gray-700">{suggestion.gsc_data.clicks}</strong> clics
          </span>
          <span className="text-gray-500">
            <strong className="text-gray-700">{suggestion.gsc_data.impressions}</strong> impressions
          </span>
          <span className="text-gray-500">
            Position <strong className="text-gray-700">{suggestion.gsc_data.position.toFixed(1)}</strong>
          </span>
        </div>
      )}

      <p className="text-xs text-gray-600 mb-3">{suggestion.justification}</p>

      <div>
        <p className="text-[10px] font-semibold text-gray-500 uppercase mb-1">Ancres suggerees</p>
        <div className="flex flex-wrap gap-1.5">
          {suggestion.suggested_anchors.map((anchor, i) => (
            <span key={i} className="bg-gray-50 border border-gray-200 text-gray-700 text-xs px-2 py-0.5 rounded">
              {anchor}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-3 pt-2 border-t border-gray-100 text-[10px] text-gray-400">
        {isTowardsDraft
          ? `📝 Ajouter un lien dans "${suggestion.existing_url.split('/').filter(Boolean).pop()}" vers "${draftTitle}"`
          : `📝 Dans votre brouillon, ajouter un lien vers cette page`}
      </div>
    </div>
  );
}

export default function SuggestionResults({ results, draftTitle }: SuggestionResultsProps) {
  const towardsDraft = results.suggestions.filter((s) => s.direction === 'VERS_BROUILLON');
  const fromDraft = results.suggestions.filter((s) => s.direction === 'DEPUIS_BROUILLON');

  return (
    <div className="space-y-6">
      {/* Strategy Summary */}
      <div className="bg-blue-50 rounded-xl border border-blue-200 p-4">
        <div className="flex items-center gap-2 mb-2">
          <Target className="w-4 h-4 text-blue-600" />
          <h3 className="font-semibold text-blue-900 text-sm">Strategie de maillage</h3>
        </div>
        <p className="text-sm text-blue-800 leading-relaxed">{results.strategy_summary}</p>
      </div>

      {/* Links TOWARDS the draft */}
      {towardsDraft.length > 0 && (
        <div>
          <h3 className="flex items-center gap-2 font-semibold text-gray-900 text-sm mb-3">
            <ArrowRight className="w-4 h-4 text-green-600" />
            Pages existantes qui doivent pointer VERS votre brouillon
            <span className="text-xs font-normal text-gray-500">({towardsDraft.length} suggestions)</span>
          </h3>
          <div className="grid gap-3">
            {towardsDraft.map((s, i) => (
              <SuggestionCard key={i} suggestion={s} draftTitle={draftTitle} />
            ))}
          </div>
        </div>
      )}

      {/* Links FROM the draft */}
      {fromDraft.length > 0 && (
        <div>
          <h3 className="flex items-center gap-2 font-semibold text-gray-900 text-sm mb-3">
            <ArrowLeft className="w-4 h-4 text-blue-600" />
            Liens a placer DANS votre brouillon
            <span className="text-xs font-normal text-gray-500">({fromDraft.length} suggestions)</span>
          </h3>
          <div className="grid gap-3">
            {fromDraft.map((s, i) => (
              <SuggestionCard key={i} suggestion={s} draftTitle={draftTitle} />
            ))}
          </div>
        </div>
      )}

      {/* CTA Brief */}
      {results.cta_brief.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <h3 className="flex items-center gap-2 font-semibold text-gray-900 text-sm mb-3">
            <Lightbulb className="w-4 h-4 text-amber-500" />
            CTAs recommandes pour le brouillon
          </h3>
          <div className="space-y-2">
            {results.cta_brief.map((cta, i) => (
              <div key={i} className="flex items-start gap-3 p-2 bg-amber-50 rounded-lg">
                <span className="text-[10px] font-semibold uppercase text-amber-700 bg-amber-100 px-2 py-0.5 rounded mt-0.5 whitespace-nowrap">
                  {cta.level}
                </span>
                <div className="text-xs text-gray-700">
                  <p>{cta.suggestion}</p>
                  {cta.target_url && (
                    <p className="text-blue-600 mt-0.5">{cta.target_url}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Cannibalization Risks */}
      {results.cannibalization_risks.length > 0 && (
        <div className="bg-red-50 rounded-xl border border-red-200 p-4">
          <h3 className="flex items-center gap-2 font-semibold text-red-900 text-sm mb-3">
            <AlertTriangle className="w-4 h-4 text-red-600" />
            Risques de cannibalisation detectes
          </h3>
          <div className="space-y-2">
            {results.cannibalization_risks.map((risk, i) => (
              <div key={i} className="p-3 bg-white rounded-lg border border-red-100">
                <p className="text-sm font-medium text-red-800">&quot;{risk.anchor}&quot;</p>
                <ul className="text-xs text-gray-600 mt-1 space-y-0.5">
                  {risk.conflicting_urls.map((url, j) => (
                    <li key={j} className="text-blue-600">{url}</li>
                  ))}
                </ul>
                <p className="text-xs text-red-700 mt-1.5 font-medium">{risk.recommendation}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Bible Tips */}
      {results.bible_tips.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <h3 className="flex items-center gap-2 font-semibold text-gray-900 text-sm mb-3">
            <BookOpen className="w-4 h-4 text-blue-600" />
            Conseils de la Bible du maillage
          </h3>
          <ul className="space-y-1.5">
            {results.bible_tips.map((tip, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-gray-700">
                <span className="text-blue-500 mt-0.5">•</span>
                {tip}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
