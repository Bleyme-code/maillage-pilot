export type MaillageModel =
  | 'cocon'
  | 'topic_cluster'
  | 'silo'
  | 'circulaire'
  | 'silo_circulaire'
  | 'hybride'
  | 'libre';

export const MAILLAGE_MODELS: Record<MaillageModel, string> = {
  cocon: 'Cocon semantique (Laurent Bourrelly)',
  topic_cluster: 'Topic Cluster (Hubspot)',
  silo: 'Silo (Bruce Clay / inLinks)',
  circulaire: 'Maillage circulaire / 3eme type (Christian Meline)',
  silo_circulaire: 'Silo circulaire (Constantin Oesterling)',
  hybride: 'Hybride (Dan Bernier)',
  libre: 'Libre / Adapte',
};

export type PageType =
  | 'editorial'
  | 'commerciale'
  | 'transactionnelle'
  | 'categorie'
  | 'fiche_produit'
  | 'landing_page'
  | 'autre';

export const PAGE_TYPES: Record<PageType, string> = {
  editorial: 'Editoriale',
  commerciale: 'Commerciale',
  transactionnelle: 'Transactionnelle',
  categorie: 'Categorie',
  fiche_produit: 'Fiche produit',
  landing_page: 'Landing page',
  autre: 'Autre',
};

export const PAGE_TYPE_COLORS: Record<PageType, string> = {
  editorial: 'bg-blue-100 text-blue-800',
  commerciale: 'bg-purple-100 text-purple-800',
  transactionnelle: 'bg-green-100 text-green-800',
  categorie: 'bg-yellow-100 text-yellow-800',
  fiche_produit: 'bg-pink-100 text-pink-800',
  landing_page: 'bg-indigo-100 text-indigo-800',
  autre: 'bg-gray-100 text-gray-800',
};

export interface Project {
  id: string;
  name: string;
  domain: string;
  maillage_model: MaillageModel;
  created_at: string;
  updated_at: string;
}

export interface ProjectUrl {
  id: string;
  project_id: string;
  url: string;
  keyword: string | null;
  page_type: PageType;
  is_strategic: boolean;
  created_at: string;
}

export interface Analysis {
  id: string;
  project_id: string;
  target_url_id: string;
  result: AnalysisResult;
  created_at: string;
}

export interface AnalysisResult {
  analysis: LinkRecommendation[];
  cta_brief: CtaBrief[];
  cannibalization_alerts: CannibalizationAlert[];
  summary: string;
}

export interface LinkRecommendation {
  url: string;
  keyword: string;
  direction: 'AVANT' | 'APRES';
  justification: string;
  suggested_anchors: string[];
  priority: 'haute' | 'moyenne' | 'basse';
  link_placement: 'haut' | 'milieu' | 'bas';
}

export interface CtaBrief {
  level: 'decisionnaire' | 'convaincu' | 'evaluateur' | 'explorateur';
  suggestion: string;
  target_url: string;
}

export interface CannibalizationAlert {
  anchor: string;
  conflicting_urls: string[];
  recommendation: string;
}

export interface Audit {
  id: string;
  project_id: string;
  results: AuditResults;
  total_links: number;
  created_at: string;
}

export interface AuditResults {
  underLinked: AuditUnderLinked[];
  lowAnchorDiversity: AuditAnchorDiversity[];
  cannibalAnchors: AuditCannibalAnchor[];
  wrapperLinks: AuditWrapperLink[];
  nofollowLinks: AuditNofollowLink[];
  stats: AuditStats;
}

export interface AuditStats {
  totalLinks: number;
  uniqueDestinations: number;
  underLinkedCount: number;
  lowDiversityCount: number;
  cannibalCount: number;
  wrapperCount: number;
  nofollowCount: number;
}

export interface AuditUnderLinked {
  url: string;
  incomingCount: number;
}

export interface AuditAnchorDiversity {
  url: string;
  distinctAnchors: number;
  anchors: string[];
}

export interface AuditCannibalAnchor {
  anchor: string;
  urls: string[];
}

export interface AuditWrapperLink {
  source: string;
  destination: string;
  anchor: string;
  reason: string;
}

export interface AuditNofollowLink {
  source: string;
  destination: string;
  anchor: string;
}

export interface CsvLink {
  source: string;
  destination: string;
  anchor: string;
  follow: boolean;
}

// === GSC (Google Search Console) ===

export interface GscConnection {
  id: string;
  project_id: string;
  site_url: string;
  access_token: string;
  refresh_token: string;
  expires_at: string;
  created_at: string;
}

export interface GscPage {
  url: string;
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
  queries: GscQuery[];
}

export interface GscQuery {
  query: string;
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
}

// === Suggestions de liens pour brouillons ===

export interface DraftArticle {
  title: string;
  target_url: string;
  target_keyword: string;
  secondary_keywords: string[];
  page_type: PageType;
  content_summary?: string;
}

export interface LinkSuggestion {
  existing_url: string;
  existing_keyword: string;
  direction: 'VERS_BROUILLON' | 'DEPUIS_BROUILLON';
  suggested_anchors: string[];
  justification: string;
  priority: 'haute' | 'moyenne' | 'basse';
  link_placement: 'haut' | 'milieu' | 'bas';
  gsc_data?: {
    clicks: number;
    impressions: number;
    position: number;
  };
}

export interface SuggestionResult {
  suggestions: LinkSuggestion[];
  cannibalization_risks: CannibalizationAlert[];
  cta_brief: CtaBrief[];
  strategy_summary: string;
  bible_tips: string[];
}
