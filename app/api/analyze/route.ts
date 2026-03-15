import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { getSystemPrompt, buildUserPrompt } from '@/lib/ai-prompts';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { targetUrl, targetKeyword, targetPageType, maillageModel, projectUrls } = body;

    if (!targetUrl || !projectUrls || projectUrls.length === 0) {
      return NextResponse.json({ error: 'Donnees manquantes' }, { status: 400 });
    }

    const systemPrompt = getSystemPrompt(maillageModel || 'libre');
    const userPrompt = buildUserPrompt(targetUrl, targetKeyword || '', targetPageType || 'editorial', projectUrls);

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
    console.error('Erreur API analyze:', error);
    return NextResponse.json(
      { error: `Erreur : ${(error as Error).message}` },
      { status: 500 }
    );
  }
}
