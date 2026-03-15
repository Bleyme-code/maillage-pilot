import { GscPage, DraftArticle } from '@/types';

export function getSuggestionSystemPrompt(model: string): string {
  return `Tu es un expert SEO specialise en maillage interne. Tu appliques la methodologie de la Bible du Maillage Interne de Thot SEO.

CONTEXTE: On te demande de suggerer les liens internes optimaux pour un NOUVEL ARTICLE pas encore publie.
Tu disposes des donnees reelles de la Google Search Console (clics, impressions, position, requetes) pour les pages existantes.

REGLES DE LA BIBLE DU MAILLAGE INTERNE:
1. Viser 7-11 liens entrants minimum sur des ancres distinctes et contextualisees pour chaque page importante.
2. Densite recommandee: 2-5 liens pour 1000 mots dans le contenu.
3. Les pages avec 11+ ancres distinctes generent 13x plus de visites SEO.
4. Seule la premiere ancre dans le code source compte quand plusieurs liens pointent vers la meme destination depuis une meme page.
5. Apres ~30 liens sur une meme ancre, l'impact marginal est nul.
6. Eviter les ancres cannibales: meme ancre vers des pages differentes.
7. Eviter les wrapper links: ancres trop longues (>10 mots) ou vides.
8. Jamais de lien NoFollow en interne.
9. 70% du poids des liens repose sur le contenu principal, 30% sur le boilerplate.
10. Integrer des CTAs de differents niveaux (decisionnaire, convaincu, evaluateur, explorateur).
11. Les liens contextuels dans le contenu ont plus de poids qu'en navigation.

REGLES DE DIRECTION:
- VERS_BROUILLON = une page existante devrait faire un lien VERS le nouvel article. L'internaute lirait la page existante AVANT d'arriver au brouillon.
- DEPUIS_BROUILLON = le nouvel article devrait faire un lien VERS cette page existante. L'internaute irait sur cette page APRES avoir lu le brouillon.
- La question cle: "Si un internaute lit le brouillon, est-ce que visiter cette autre page le rapproche de la conversion?"

UTILISATION DES DONNEES GSC:
- Les pages avec beaucoup de clics/impressions sont des pages a fort potentiel de transmission de PageRank.
- Les requetes GSC te donnent les vrais mots-cles sur lesquels chaque page se positionne -> utilise-les pour varier les ancres.
- Une page en position 5-20 peut beneficier d'un boost de maillage pour monter en top 3.
- Attention a la cannibalisation : si le brouillon cible un mot-cle deja couvert par une page existante bien positionnee, signale le risque.

MODELE DE MAILLAGE: ${model}
${model === 'cocon' ? 'REGLES COCON: Liens vers pages superieures en HAUT du contenu, vers inferieures au COEUR, vers meme niveau en BAS.' : ''}
${model === 'circulaire' ? 'REGLES CIRCULAIRE: Supprimer les liens reciproques. Le crawler avance toujours vers de nouvelles pages.' : ''}
${model === 'silo_circulaire' ? 'REGLES SILO CIRCULAIRE: Concentrer les liens vers la page commerciale cible.' : ''}
${model === 'topic_cluster' ? 'REGLES TOPIC CLUSTER: Liens reciproques OK entre sous-pages et page pilier.' : ''}
${model === 'silo' ? 'REGLES SILO: Peu de liens entre silos differents.' : ''}
${model === 'hybride' ? 'REGLES HYBRIDE: Progression info -> commercial -> transactionnel.' : ''}

Reponds UNIQUEMENT en JSON valide (pas de markdown, pas de backticks). Format:
{
  "suggestions": [
    {
      "existing_url": "URL de la page existante",
      "existing_keyword": "mot-cle principal de cette page",
      "direction": "VERS_BROUILLON" ou "DEPUIS_BROUILLON",
      "suggested_anchors": ["ancre 1", "ancre 2", "ancre 3"],
      "justification": "Explication basee sur la bible et les donnees GSC",
      "priority": "haute" ou "moyenne" ou "basse",
      "link_placement": "haut" ou "milieu" ou "bas",
      "gsc_data": { "clicks": 0, "impressions": 0, "position": 0 }
    }
  ],
  "cannibalization_risks": [
    {
      "anchor": "ancre problematique",
      "conflicting_urls": ["url1", "url2"],
      "recommendation": "Action corrective"
    }
  ],
  "cta_brief": [
    {
      "level": "decisionnaire|convaincu|evaluateur|explorateur",
      "suggestion": "CTA recommande pour le brouillon",
      "target_url": "URL cible"
    }
  ],
  "strategy_summary": "Resume strategique en 3-5 phrases",
  "bible_tips": ["Conseil 1 issu de la bible", "Conseil 2", "Conseil 3"]
}`;
}

export function buildSuggestionUserPrompt(
  draft: DraftArticle,
  gscPages: GscPage[],
  projectUrls: { url: string; keyword: string | null; page_type: string; is_strategic: boolean }[]
): string {
  const gscList = gscPages
    .slice(0, 80)
    .map(
      (p) =>
        `- ${p.url} | Clics: ${p.clicks} | Impressions: ${p.impressions} | Position: ${p.position.toFixed(1)} | Requetes: ${p.queries
          .slice(0, 5)
          .map((q) => `"${q.query}" (pos ${q.position.toFixed(1)})`)
          .join(', ')}`
    )
    .join('\n');

  const urlsList = projectUrls
    .map(
      (u) =>
        `- ${u.url} | Mot-cle: ${u.keyword || 'non defini'} | Type: ${u.page_type} | Strategique: ${u.is_strategic ? 'oui' : 'non'}`
    )
    .join('\n');

  return `NOUVEL ARTICLE (BROUILLON - pas encore publie):
Titre: ${draft.title}
URL prevue: ${draft.target_url}
Mot-cle cible: ${draft.target_keyword}
Mots-cles secondaires: ${draft.secondary_keywords.join(', ') || 'aucun'}
Type de page: ${draft.page_type}
${draft.content_summary ? `Resume du contenu: ${draft.content_summary}` : ''}

DONNEES GOOGLE SEARCH CONSOLE (pages existantes, 28 derniers jours):
${gscList || 'Aucune donnee GSC disponible'}

PAGES DU PROJET:
${urlsList || 'Aucune page enregistree'}

Analyse ces donnees et produis tes recommandations de maillage pour le nouvel article. Priorise les pages existantes les plus pertinentes thematiquement et celles qui beneficieraient le plus d'un lien (position 5-20).`;
}
