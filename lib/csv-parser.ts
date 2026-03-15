import Papa, { ParseResult } from 'papaparse';
import { CsvLink } from '@/types';

const SOURCE_COLUMNS = ['source', 'from', 'origin', 'page source'];
const DEST_COLUMNS = ['destination', 'target', 'to', 'address', 'page destination'];
const ANCHOR_COLUMNS = ['anchor', 'anchor text', 'ancre', 'texte ancre', 'anchor text / image alt text'];
const FOLLOW_COLUMNS = ['follow', 'rel', 'link type', 'type', 'status'];

function findColumn(headers: string[], candidates: string[]): string | null {
  const normalized = headers.map(h => h.toLowerCase().trim());
  for (const candidate of candidates) {
    const idx = normalized.indexOf(candidate);
    if (idx !== -1) return headers[idx];
  }
  for (const candidate of candidates) {
    const idx = normalized.findIndex(h => h.includes(candidate));
    if (idx !== -1) return headers[idx];
  }
  return null;
}

function isFollow(value: string | undefined): boolean {
  if (!value) return true;
  const v = value.toLowerCase().trim();
  return !v.includes('nofollow') && v !== 'nofollow' && v !== 'false';
}

function isAssetUrl(url: string): boolean {
  const extensions = ['.css', '.js', '.png', '.jpg', '.jpeg', '.gif', '.svg', '.webp', '.ico', '.woff', '.woff2', '.ttf', '.eot', '.pdf', '.zip'];
  const lower = url.toLowerCase();
  return extensions.some(ext => lower.endsWith(ext) || lower.includes(ext + '?'));
}

export function parseLinksCSV(csvText: string): CsvLink[] {
  const result: ParseResult<Record<string, string>> = Papa.parse(csvText, {
    header: true,
    skipEmptyLines: true,
  });

  if (!result.meta.fields || result.meta.fields.length === 0) {
    throw new Error('CSV vide ou sans en-tetes');
  }

  const headers = result.meta.fields;
  const sourceCol = findColumn(headers, SOURCE_COLUMNS);
  const destCol = findColumn(headers, DEST_COLUMNS);
  const anchorCol = findColumn(headers, ANCHOR_COLUMNS);
  const followCol = findColumn(headers, FOLLOW_COLUMNS);

  if (!sourceCol || !destCol) {
    throw new Error(
      `Colonnes source/destination introuvables. Colonnes detectees : ${headers.join(', ')}`
    );
  }

  const links: CsvLink[] = [];

  for (const row of result.data) {
    const source = row[sourceCol]?.trim();
    const destination = row[destCol]?.trim();
    const anchor = anchorCol ? row[anchorCol]?.trim() || '' : '';
    const follow = followCol ? isFollow(row[followCol]) : true;

    if (!source || !destination) continue;
    if (isAssetUrl(source) || isAssetUrl(destination)) continue;

    links.push({ source, destination, anchor, follow });
  }

  return links;
}

export interface UrlImportRow {
  url: string;
  keyword?: string;
}

export function parseUrlsCSV(csvText: string): UrlImportRow[] {
  const result: ParseResult<Record<string, string>> = Papa.parse(csvText, {
    header: true,
    skipEmptyLines: true,
  });

  if (!result.meta.fields || result.meta.fields.length === 0) {
    throw new Error('CSV vide ou sans en-tetes');
  }

  const headers = result.meta.fields;

  const urlCol = findColumn(headers, ['url', 'address', 'adresse', 'page', 'uri']);
  const keywordCol = findColumn(headers, ['keyword', 'mot-cle', 'mot cle', 'requete', 'query', 'title 1', 'title']);

  if (!urlCol) {
    throw new Error(
      `Colonne URL introuvable. Colonnes detectees : ${headers.join(', ')}`
    );
  }

  const urls: UrlImportRow[] = [];

  for (const row of result.data) {
    const url = row[urlCol]?.trim();
    if (!url) continue;
    if (isAssetUrl(url)) continue;

    urls.push({
      url,
      keyword: keywordCol ? row[keywordCol]?.trim() || undefined : undefined,
    });
  }

  return urls;
}
