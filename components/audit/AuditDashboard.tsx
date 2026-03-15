'use client';

import { AuditResults } from '@/types';
import UnderLinkedSection from './UnderLinkedSection';
import AnchorDiversitySection from './AnchorDiversitySection';
import CannibalAnchorsSection from './CannibalAnchorsSection';
import WrapperLinksSection from './WrapperLinksSection';
import NofollowSection from './NofollowSection';
import { AlertTriangle, Link2, Eye, Repeat, WrapText, ShieldOff } from 'lucide-react';

interface AuditDashboardProps {
  results: AuditResults;
  onExport: () => void;
}

function StatCard({ label, value, color, icon: Icon }: { label: string; value: number; color: string; icon: React.ElementType }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <div className="flex items-center gap-2 mb-1">
        <Icon className={`w-4 h-4 ${color}`} />
        <span className="text-xs text-gray-500">{label}</span>
      </div>
      <span className="text-2xl font-bold text-gray-900">{value}</span>
    </div>
  );
}

export default function AuditDashboard({ results, onExport }: AuditDashboardProps) {
  const { stats } = results;

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 flex-1">
          <StatCard label="Total liens" value={stats.totalLinks} color="text-blue-600" icon={Link2} />
          <StatCard label="Destinations" value={stats.uniqueDestinations} color="text-gray-600" icon={Eye} />
          <StatCard label="Sous-maillees" value={stats.underLinkedCount} color="text-red-600" icon={AlertTriangle} />
          <StatCard label="Faible diversite" value={stats.lowDiversityCount} color="text-orange-600" icon={AlertTriangle} />
          <StatCard label="Cannibales" value={stats.cannibalCount} color="text-purple-600" icon={Repeat} />
          <StatCard label="Wrapper links" value={stats.wrapperCount} color="text-yellow-600" icon={WrapText} />
          <StatCard label="NoFollow" value={stats.nofollowCount} color="text-red-600" icon={ShieldOff} />
        </div>
      </div>

      <div className="flex justify-end mb-4">
        <button
          onClick={onExport}
          className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-sm hover:bg-gray-200 transition-colors"
        >
          Exporter en CSV
        </button>
      </div>

      <div className="space-y-4">
        <UnderLinkedSection items={results.underLinked} />
        <AnchorDiversitySection items={results.lowAnchorDiversity} />
        <CannibalAnchorsSection items={results.cannibalAnchors} />
        <WrapperLinksSection items={results.wrapperLinks} />
        <NofollowSection items={results.nofollowLinks} />
      </div>
    </div>
  );
}
