import { Groq } from 'groq-sdk';
import { SYSTEM_PROMPT } from '@/lib/gemini-prompt';
import { NextRequest } from 'next/server';

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY ?? '' });

export async function POST(req: NextRequest) {
  if (!process.env.GROQ_API_KEY || process.env.GROQ_API_KEY === 'your_groq_api_key_here') {
    return new Response(
      JSON.stringify({ error: 'GROQ_API_KEY not configured in .env.local' }),
      { status: 503, headers: { 'Content-Type': 'application/json' } },
    );
  }

  const { messages } = await req.json() as {
    messages: Array<{ role: 'user' | 'assistant' | 'model'; text: string }>;
  };

  // Convert role 'model' to 'assistant' for Groq
  const history = messages.slice(0, -1).map(m => ({
    role: (m.role === 'model' ? 'assistant' : m.role) as 'user' | 'assistant',
    content: m.text,
  }));

  try {
    const contents: any[] = [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'assistant', content: "Got it! I'm Emily's wellness coach and I have her full weekly data ready. What would you like to know?" },
      ...history,
      { role: 'user', content: messages.at(-1)!.text }
    ];

    const streamResult = await groq.chat.completions.create({
        model: 'llama-3.3-70b-versatile',
        messages: contents,
        stream: true,
        temperature: 0.7,
    });

    const stream = new ReadableStream({
      async start(controller) {
        for await (const chunk of streamResult) {
          const text = chunk.choices[0]?.delta?.content || '';
          if (text) controller.enqueue(new TextEncoder().encode(text));
        }
        controller.close();
      },
    });

    return new Response(stream, {
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  } catch (err: unknown) {
    const status = (err as { status?: number })?.status;
    if (status === 429) {
      return new Response(
        'Rate limit reached — I am resting right now. Try again later!',
        { status: 429, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
      );
    }
    console.error('Chat error:', err);
    return new Response(
      'An error occurred connecting to the AI coach.',
      { status: 500, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
    );
  }
}
