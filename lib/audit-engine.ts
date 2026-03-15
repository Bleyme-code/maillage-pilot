import { CsvLink, AuditResults, AuditUnderLinked, AuditAnchorDiversity, AuditCannibalAnchor, AuditWrapperLink, AuditNofollowLink } from '@/types';

const MIN_INCOMING_LINKS = 7;
const MIN_DISTINCT_ANCHORS = 3;
const MAX_ANCHOR_WORDS = 10;

export function runAudit(links: CsvLink[]): AuditResults {
  const underLinked = findUnderLinkedPages(links);
  const lowAnchorDiversity = findLowAnchorDiversity(links);
  const cannibalAnchors = findCannibalAnchors(links);
  const wrapperLinks = findWrapperLinks(links);
  const nofollowLinks = findNofollowLinks(links);

  const uniqueDestinations = new Set(links.map(l => l.destination)).size;

  return {
    underLinked,
    lowAnchorDiversity,
    cannibalAnchors,
    wrapperLinks,
    nofollowLinks,
    stats: {
      totalLinks: links.length,
      uniqueDestinations,
      underLinkedCount: underLinked.length,
      lowDiversityCount: lowAnchorDiversity.length,
      cannibalCount: cannibalAnchors.length,
      wrapperCount: wrapperLinks.length,
      nofollowCount: nofollowLinks.length,
    },
  };
}

function findUnderLinkedPages(links: CsvLink[]): AuditUnderLinked[] {
  const incomingCount = new Map<string, number>();

  for (const link of links) {
    incomingCount.set(link.destination, (incomingCount.get(link.destination) || 0) + 1);
  }

  const results: AuditUnderLinked[] = [];
  for (const [url, count] of incomingCount) {
    if (count < MIN_INCOMING_LINKS) {
      results.push({ url, incomingCount: count });
    }
  }

  return results.sort((a, b) => a.incomingCount - b.incomingCount);
}

function findLowAnchorDiversity(links: CsvLink[]): AuditAnchorDiversity[] {
  const anchorsByUrl = new Map<string, Set<string>>();

  for (const link of links) {
    if (!anchorsByUrl.has(link.destination)) {
      anchorsByUrl.set(link.destination, new Set());
    }
    if (link.anchor) {
      anchorsByUrl.get(link.destination)!.add(link.anchor.toLowerCase());
    }
  }

  const results: AuditAnchorDiversity[] = [];
  for (const [url, anchors] of anchorsByUrl) {
    if (anchors.size < MIN_DISTINCT_ANCHORS) {
      results.push({
        url,
        distinctAnchors: anchors.size,
        anchors: Array.from(anchors),
      });
    }
  }

  return results.sort((a, b) => a.distinctAnchors - b.distinctAnchors);
}

function findCannibalAnchors(links: CsvLink[]): AuditCannibalAnchor[] {
  const urlsByAnchor = new Map<string, Set<string>>();

  for (const link of links) {
    if (!link.anchor) continue;
    const normalized = link.anchor.toLowerCase().trim();
    if (!normalized) continue;

    if (!urlsByAnchor.has(normalized)) {
      urlsByAnchor.set(normalized, new Set());
    }
    urlsByAnchor.get(normalized)!.add(link.destination);
  }

  const results: AuditCannibalAnchor[] = [];
  for (const [anchor, urls] of urlsByAnchor) {
    if (urls.size > 1) {
      results.push({
        anchor,
        urls: Array.from(urls),
      });
    }
  }

  return results.sort((a, b) => b.urls.length - a.urls.length);
}

function findWrapperLinks(links: CsvLink[]): AuditWrapperLink[] {
  const results: AuditWrapperLink[] = [];

  for (const link of links) {
    if (!link.anchor || link.anchor.trim() === '') {
      results.push({
        source: link.source,
        destination: link.destination,
        anchor: link.anchor || '(vide)',
        reason: 'Ancre vide',
      });
    } else if (link.anchor.split(/\s+/).length > MAX_ANCHOR_WORDS) {
      results.push({
        source: link.source,
        destination: link.destination,
        anchor: link.anchor,
        reason: `Ancre trop longue (${link.anchor.split(/\s+/).length} mots)`,
      });
    }
  }

  return results;
}

function findNofollowLinks(links: CsvLink[]): AuditNofollowLink[] {
  return links
    .filter(link => !link.follow)
    .map(link => ({
      source: link.source,
      destination: link.destination,
      anchor: link.anchor || '(vide)',
    }));
}
