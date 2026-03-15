'use client';

import { CannibalizationAlert } from '@/types';
import { AlertTriangle } from 'lucide-react';

interface CannibalizationAlertsProps {
  alerts: CannibalizationAlert[];
}

export default function CannibalizationAlerts({ alerts }: CannibalizationAlertsProps) {
  if (!alerts || alerts.length === 0) return null;

  return (
    <div>
      <h3 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
        <AlertTriangle className="w-4 h-4 text-red-500" />
        Alertes de cannibalisation
      </h3>
      <div className="space-y-2">
        {alerts.map((alert, i) => (
          <div key={i} className="bg-red-50 border border-red-200 rounded-xl p-4">
            <div className="font-medium text-sm text-red-800 mb-1">
              Ancre : &quot;{alert.anchor}&quot;
            </div>
            <div className="text-xs text-red-700 mb-2">
              URLs en conflit :
              <ul className="mt-1 ml-4 list-disc">
                {alert.conflicting_urls.map((url, j) => (
                  <li key={j}>{url}</li>
                ))}
              </ul>
            </div>
            <p className="text-xs text-red-600">{alert.recommendation}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
