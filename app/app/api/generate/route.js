
export const runtime = "nodejs";

export async function POST(request) {
  try {
    const apiKey = process.env.ELEVENLABS_API_KEY;

    if (!apiKey) {
      return Response.json(
        { error: "Clé API ElevenLabs manquante." },
        { status: 500 }
      );
    }

    const { genre, ambiance, voix, description } =
      await request.json();

    if (!description || !description.trim()) {
      return Response.json(
        { error: "Décris ta chanson." },
        { status: 400 }
      );
    }

    const prompt = `
      Create an original ${genre} song.
      Mood: ${ambiance}.
      Vocal style: ${voix}.
      Description: ${description}.
      Professional music production, clear vocals,
      polished instrumental and memorable composition.
    `;

    const response = await fetch(
      "https://api.elevenlabs.io/v1/music?output_format=mp3_44100_128",
      {
        method: "POST",
        headers: {
          "xi-api-key": apiKey,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          prompt,
          model_id: "music_v2_5",
          music_length_ms: 60000,
          force_instrumental: voix === "Instrumentale"
        })
      }
    );

    if (!response.ok) {
      const error = await response.text();

      console.error("ElevenLabs error:", error);

      return Response.json(
        { error: "ElevenLabs n'a pas pu générer la musique." },
        { status: response.status }
      );
    }

    const audio = await response.arrayBuffer();

    return new Response(audio, {
      status: 200,
      headers: {
        "Content-Type": "audio/mpeg",
        "Content-Disposition":
          'attachment; filename="sonova-ai.mp3"'
      }
    });

  } catch (error) {
    console.error(error);

    return Response.json(
      { error: "Une erreur est survenue." },
      { status: 500 }
    );
  }
}
