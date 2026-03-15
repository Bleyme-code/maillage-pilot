'use client';

import { useState, useRef } from 'react';
import { parseLinksCSV } from '@/lib/csv-parser';
import { runAudit } from '@/lib/audit-engine';
import { AuditResults } from '@/types';
import { Upload } from 'lucide-react';

interface AuditUploaderProps {
  onResults: (results: AuditResults) => void;
}

export default function AuditUploader({ onResults }: AuditUploaderProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    setError('');

    try {
      const text = await file.text();
      const links = parseLinksCSV(text);

      if (links.length === 0) {
        setError('Aucun lien trouve dans le CSV.');
        setLoading(false);
        return;
      }

      const results = runAudit(links);
      onResults(results);
    } catch (err) {
      setError(`Erreur : ${(err as Error).message}`);
    }

    setLoading(false);
    if (fileRef.current) fileRef.current.value = '';
  }

  return (
    <div className="mb-6">
      <label className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-lg text-sm hover:bg-orange-200 transition-colors cursor-pointer">
        <Upload className="w-4 h-4" />
        {loading ? 'Analyse en cours...' : 'Uploader CSV Screaming Frog'}
        <input
          ref={fileRef}
          type="file"
          accept=".csv"
          onChange={handleFile}
          className="hidden"
          disabled={loading}
        />
      </label>
      <p className="text-xs text-gray-500 mt-2">Export &quot;Liens entrants tous&quot; de Screaming Frog</p>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </div>
  );
}
