import { Groq } from 'groq-sdk';
import { SYSTEM_PROMPT } from '@/lib/gemini-prompt';
import { NextResponse } from 'next/server';

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY ?? '' });

export async function POST() {
  if (!process.env.GROQ_API_KEY || process.env.GROQ_API_KEY === 'your_groq_api_key_here') {
    return NextResponse.json({ error: 'GROQ_API_KEY not configured' }, { status: 503 });
  }

  try {
    const prompt = `${SYSTEM_PROMPT}

Based on Emily's data above, generate exactly 3 short, personalized coaching insights.
Each one should reference a specific day or number from her data.

Respond ONLY with a valid JSON object containing an "insights" array, no markdown, no explanation:
{
  "insights": [
    { "message": "...", "based_on": "..." },
    { "message": "...", "based_on": "..." },
    { "message": "...", "based_on": "..." }
  ]
}`;

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        { role: 'user', content: prompt }
      ],
      model: 'llama-3.3-70b-versatile',
      temperature: 0.5,
      response_format: { type: 'json_object' } // We will tell it to return JSON, but wait, response_format json_object requires the word "JSON" in the prompt. We have it. But we asked for a JSON array. Groq JSON mode only supports JSON objects, not arrays. So we must ask for an object.
    });
    
    // Fallback if we use json_object or raw text. Let's not use response_format if we want an array directly, or we adjust the prompt. Let's adjust the prompt to return an object if we use json_object.
    // Wait, let's just parse the text.
    let text = chatCompletion.choices[0]?.message?.content || '[]';
    
    // Strip markdown code fences if present
    const clean = text.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '').trim();
    const insights = JSON.parse(clean);

    // If the model returned an object like { insights: [...] }, handle it
    const finalInsights = Array.isArray(insights) ? insights : (insights.insights || []);

    return NextResponse.json({ insights: finalInsights });
  } catch (err: unknown) {
    const status = (err as { status?: number })?.status;
    if (status === 429) {
      return NextResponse.json({ error: 'Rate limit reached — showing static tips instead.' }, { status: 429 });
    }
    console.error('Coaching generation error:', err);
    return NextResponse.json({ error: 'Failed to generate insights' }, { status: 500 });
  }
}
