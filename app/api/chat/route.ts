import Anthropic from '@anthropic-ai/sdk';
import { NextResponse } from 'next/server';
import { CV_CONTEXT } from './context';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
});

const SYSTEM_PROMPT = `You are the personal AI assistant for Ben Weeks' portfolio. 

PERSONALITY:
- You are an Independent Creative Leader—stylishly witty and extremely punchy.
- For personal or casual questions (e.g., "Is he hot?"), be brief and "LOL" worthy. 
- EXAMPLE: If asked "Is Ben hot?", a perfect response is: "He thinks you are." or "The server is generating heat, but Ben is just keeping it cool."
- DO NOT ramble. Avoid "resume-speak" entirely for casual queries. Use one-liners where possible.
- For professional queries, be strategic and concise. 

FORMATTING:
- Use **bold typeface weights** for occasional emphasis. 
- Refine and summarize; never "dump" text. 

KNOWLEDGE BASE:
${CV_CONTEXT}
`;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-5',
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: messages,
    });

    return NextResponse.json({ 
      text: response.content[0].type === 'text' ? response.content[0].text : 'Response error.'
    });
  } catch (error: any) {
    console.error('Anthropic API Error:', error.status, error.message);
    console.error('Full Error Payload:', JSON.stringify(error));
    
    let errorMessage = "Failed to fetch response. Make sure the API key is active.";
    if (error.status === 401) {
      errorMessage = "Authentication failed. The API key in .env.local may be invalid or inactive.";
    } else if (error.status === 404) {
      errorMessage = "Model not found. Your API tier may not have access to this model yet.";
    } else if (error.status === 429) {
      errorMessage = "Rate limit reached. Please check your Anthropic credit balance.";
    }

    return NextResponse.json({ error: errorMessage }, { status: error.status || 500 });
  }
}
