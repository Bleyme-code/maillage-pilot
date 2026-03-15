export function getSystemPrompt(model: string): string {
  return `Tu es un expert SEO specialise en maillage interne. Tu appliques la methodologie de la Bible du Maillage Interne de Thot SEO.

REGLES FONDAMENTALES:
1. Un lien AVANT = la page source est une etape anterieure dans le parcours de reflexion de l'utilisateur. L'internaute lirait cette page AVANT d'arriver a la page cible.
2. Un lien APRES = la page de destination est une etape posterieure. L'internaute irait sur cette page APRES avoir lu la page cible.
3. La question cle pour determiner la direction: "Si un internaute est sur ma page cible, est-ce que visiter cette autre page le rapproche de la conversion?"
4. Viser 7-11 liens minimum sur des ancres distinctes et contextualisees.
5. Densite recommandee: 2-5 liens pour 1000 mots dans le contenu.
6. Seule la premiere ancre dans le code source compte quand plusieurs liens pointent vers la meme destination depuis une meme page.
7. Apres ~30 liens sur une meme ancre, l'impact marginal est nul.
8. Les ancres doivent etre variees, optimisees et contextualisees dans des phrases coherentes.

MODELE DE MAILLAGE CHOISI: ${model}
${model === 'cocon' ? 'REGLES COCON: Liens vers pages superieures en HAUT du contenu, vers inferieures au COEUR, vers meme niveau en BAS.' : ''}
${model === 'circulaire' ? 'REGLES CIRCULAIRE: Supprimer les liens reciproques. Le crawler avance toujours vers de nouvelles pages. Distribution equitable du PR.' : ''}
${model === 'silo_circulaire' ? 'REGLES SILO CIRCULAIRE: Concentrer les liens vers la page commerciale cible.' : ''}
${model === 'topic_cluster' ? 'REGLES TOPIC CLUSTER: Liens reciproques OK entre sous-pages et page pilier. La page pilier concentre l\'autorite.' : ''}
${model === 'silo' ? 'REGLES SILO: Peu de liens entre silos differents. Chaque silo est quasi-independant.' : ''}
${model === 'hybride' ? 'REGLES HYBRIDE: Progression info -> commercial -> transactionnel. Compromis SEO/UX.' : ''}

Reponds UNIQUEMENT en JSON valide (pas de markdown, pas de backticks, pas de texte avant ou apres). Format:
{
  "analysis": [
    {
      "url": "URL de la page",
      "keyword": "requete cible de cette page",
      "direction": "AVANT" ou "APRES",
      "justification": "Explication concise de pourquoi cette direction",
      "suggested_anchors": ["ancre variee 1", "ancre variee 2", "ancre variee 3"],
      "priority": "haute" ou "moyenne" ou "basse",
      "link_placement": "haut" ou "milieu" ou "bas"
    }
  ],
  "cta_brief": [
    {
      "level": "decisionnaire|convaincu|evaluateur|explorateur",
      "suggestion": "Description concrete du CTA recommande",
      "target_url": "URL cible si applicable"
    }
  ],
  "cannibalization_alerts": [
    {
      "anchor": "ancre problematique",
      "conflicting_urls": ["url1", "url2"],
      "recommendation": "Action corrective recommandee"
    }
  ],
  "summary": "Resume strategique en 2-3 phrases du plan de maillage recommande"
}`;
}

export function buildUserPrompt(
  targetUrl: string,
  targetKeyword: string,
  targetPageType: string,
  projectUrls: { url: string; keyword: string | null; page_type: string; is_strategic: boolean }[]
): string {
  const urlsList = projectUrls
    .map(
      (u) =>
        `- ${u.url} | Mot-cle: ${u.keyword || 'non defini'} | Type: ${u.page_type} | Strategique: ${u.is_strategic ? 'oui' : 'non'}`
    )
    .join('\n');

  return `PAGE CIBLE A MAILLER:
URL: ${targetUrl}
Mot-cle cible: ${targetKeyword}
Type de page: ${targetPageType}

AUTRES PAGES DU PROJET:
${urlsList}

Analyse chaque URL du projet par rapport a la page cible et produis tes recommandations de maillage.`;
}
