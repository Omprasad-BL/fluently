// app/api/generate-audio/route.tsx
import { NextResponse } from 'next/server';

// IMPORTANT: Paste your ElevenLabs API key here.
// This is less secure than using a .env file, but it fulfills your request.
const ELEVENLABS_API_KEY =process.env.ELEVENLABS_API_KEY; 

// Define the voice ID you want to use.
// You can get a list of voices from the ElevenLabs API.
const VOICE_ID = 'pNInz6obpgDQGcFmaJgB'; // Example voice ID: "Adam"

export async function POST(request: Request) {
  // Check if the placeholder API key has been replaced.
  if (!ELEVENLABS_API_KEY) {
    return new NextResponse('Please replace "YOUR_API_KEY_HERE" with your actual ElevenLabs API key in this file.', { status: 500 });
  }

  try {
    const { text } = await request.json();

    if (!text) {
      return new NextResponse('Text is required.', { status: 400 });
    }

    // ElevenLabs API endpoint for streaming text-to-speech
    const url = `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}/stream`;

    const elevenLabsResponse = await fetch(url, {
      method: 'POST',
      headers: {
        'Accept': 'audio/mpeg',
        'Content-Type': 'application/json',
        'xi-api-key': ELEVENLABS_API_KEY,
      },
      body: JSON.stringify({
        text,
        model_id: 'eleven_multilingual_v2',
        voice_settings: {
          stability: 0.5,
          similarity_boost: 0.5,
        },
      }),
    });

    if (!elevenLabsResponse.ok) {
      const errorText = await elevenLabsResponse.text();
      console.error('ElevenLabs API Error:', errorText);
      return new NextResponse(`Error from ElevenLabs: ${elevenLabsResponse.statusText}`, { status: elevenLabsResponse.status });
    }
    
    // Return the audio stream directly from the API response
    return new NextResponse(elevenLabsResponse.body, {
      headers: {
        'Content-Type': 'audio/mpeg',
      },
      status: 200,
    });
  } catch (error) {
    console.error('API Route Error:', error);
    return new NextResponse('Internal Server Error.', { status: 500 });
  }
}