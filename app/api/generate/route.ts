import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { insuranceType, incident, documents } = await req.json();
    const prompt = `You are a travel insurance claims specialist and advocate. Help navigate this insurance claim.

Claim Details:
- Insurance Type: ${insuranceType}
- Incident Description: ${incident}
- Available Documents: ${documents || 'Not specified'}

Please provide:
1. Initial eligibility assessment: Is this likely covered under ${insuranceType} insurance?
2. Required document checklist (what you need to file successfully)
3. Step-by-step filing process with timeline
4. What to say and what NOT to say when describing the incident
5. Common reasons ${insuranceType} claims get denied and how to prevent/prepare for each
6. If denial happens: Appeal strategy and escalation path
7. Expected timeline for claim processing and payment
8. Pro tips: How to maximize your payout, pitfalls to avoid
9. Whether you need a lawyer or public adjuster (when it's worth it)

Format with clear numbered steps, checklists, and warning callouts. Be specific and actionable.`;

    const { default: OpenAI } = await import('openai');
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: 'https://api.deepseek.com/v1' });
    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      max_tokens: 1500,
    });

    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
