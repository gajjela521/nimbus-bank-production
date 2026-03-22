import { Message, streamText } from 'ai';
import { openai } from '@ai-sdk/openai';
import { RagService } from '../../../services/RagService';

const ragService = new RagService();

export async function POST(req: Request) {
  try {
    let body;
    try {
      body = await req.json();
    } catch (e) {
      return new Response(JSON.stringify({ error: "Invalid JSON body" }), { status: 400 });
    }

    const { messages }: { messages: Message[] } = body;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return new Response(JSON.stringify({ error: "Validation Error: 'messages' array is required" }), { status: 400 });
    }

    const latestMessage = messages[messages.length - 1];
    
    // RAG Pipeline: Retrieve context based on the latest user query
    const ragContext = ragService.retrieveContext(latestMessage.content as string);

    // Build the system prompt using vanilla literal without escaping
    const systemPrompt = `You are an intelligent banking assistant for Nimbus Bank.
You strictly answer questions using ONLY the provided knowledge base context:
${ragContext}

If the information is not in the context, politely inform the user that you don't have that information.
Never mention other banks like HDFC, Chase, etc.
`;

    if (!process.env.OPENAI_API_KEY) {
      // Mock response if API key is not set
      // Simulate slow typing effect for fake ai streaming
      return new Response(JSON.stringify({
        error: "Missing OPENAI_API_KEY environment variable. Add it to .env.local to enable real completions."
      }), { status: 500 });
    }

    const result = await streamText({
      model: openai('gpt-4o-mini'),
      system: systemPrompt,
      messages,
      temperature: 0,
    });

    return result.toDataStreamResponse();
  } catch (error) {
    console.error("Chat API error:", error);
    return new Response(JSON.stringify({ error: "Internal Server Error" }), { status: 500 });
  }
}
