'use client';

import { useState, useRef } from 'react';
import { supabase } from '@/lib/supabase';
import { parseUrlsCSV } from '@/lib/csv-parser';
import { Upload } from 'lucide-react';

interface CsvImportProps {
  projectId: string;
  onImported: () => void;
}

export default function CsvImport({ projectId, onImported }: CsvImportProps) {
  const [importing, setImporting] = useState(false);
  const [message, setMessage] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setImporting(true);
    setMessage('');

    try {
      const text = await file.text();
      const rows = parseUrlsCSV(text);

      if (rows.length === 0) {
        setMessage('Aucune URL trouvee dans le CSV.');
        setImporting(false);
        return;
      }

      const inserts = rows.map((r) => ({
        project_id: projectId,
        url: r.url,
        keyword: r.keyword || null,
        page_type: 'editorial',
        is_strategic: false,
      }));

      const { error } = await supabase.from('project_urls').insert(inserts);

      if (error) {
        setMessage(`Erreur : ${error.message}`);
      } else {
        setMessage(`${rows.length} URLs importees avec succes.`);
        onImported();
      }
    } catch (err) {
      setMessage(`Erreur de parsing : ${(err as Error).message}`);
    }

    setImporting(false);
    if (fileRef.current) fileRef.current.value = '';
  }

  return (
    <div className="mb-4">
      <label className="inline-flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-sm hover:bg-gray-200 transition-colors cursor-pointer">
        <Upload className="w-4 h-4" />
        {importing ? 'Import en cours...' : 'Importer CSV'}
        <input
          ref={fileRef}
          type="file"
          accept=".csv"
          onChange={handleFile}
          className="hidden"
          disabled={importing}
        />
      </label>
      {message && (
        <p className={`mt-2 text-sm ${message.includes('Erreur') ? 'text-red-600' : 'text-green-600'}`}>
          {message}
        </p>
      )}
    </div>
  );
}
