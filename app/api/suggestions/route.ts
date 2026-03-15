import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { getSuggestionSystemPrompt, buildSuggestionUserPrompt } from '@/lib/suggestion-prompts';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { draft, gscPages, maillageModel, projectUrls } = body;

    if (!draft || !draft.target_keyword) {
      return NextResponse.json({ error: 'Donnees du brouillon manquantes' }, { status: 400 });
    }

    const systemPrompt = getSuggestionSystemPrompt(maillageModel || 'libre');
    const userPrompt = buildSuggestionUserPrompt(draft, gscPages || [], projectUrls || []);

    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4096,
      system: systemPrompt,
      messages: [{ role: 'user', content: userPrompt }],
    });

    const textContent = message.content.find((c) => c.type === 'text');
    if (!textContent || textContent.type !== 'text') {
      return NextResponse.json({ error: 'Pas de reponse textuelle' }, { status: 500 });
    }

    const result = JSON.parse(textContent.text);
    return NextResponse.json(result);
  } catch (error) {
    console.error('Erreur API suggestions:', error);
    return NextResponse.json(
      { error: `Erreur : ${(error as Error).message}` },
      { status: 500 }
    );
  }
}
