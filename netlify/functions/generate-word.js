

export const handler = async (event, context) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    const { nativeLang, targetLang } = JSON.parse(event.body);
    const apiKey = process.env.GEMINI_API_KEY; 

    if (!apiKey) {
      return { statusCode: 500, body: JSON.stringify({ error: "Missing API Key" }) };
    }

    const systemPrompt = `
      Sei un tutor per bambini.
      Genera un JSON per una parola CASUALE (cibo, animali, natura).
      Lingua: ${nativeLang} -> ${targetLang}.
      
      JSON ESATTO:
      {
        "id": "english_word",
        "emoji": "emoji_char",
        "nativeWord": "word_in_source",
        "targetWord": "word_in_target",
        "hintNative": "simple_hint",
        "distractors": [
          {"id": "w1", "emoji": "e1"},
          {"id": "w2", "emoji": "e2"}
        ]
      }
      SOLO JSON.
    `;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: systemPrompt }] }]
        })
      }
    );

    const data = await response.json();
    let textResponse = data.candidates?.[0]?.content?.parts?.[0]?.text;
    textResponse = textResponse.replace(/```json/g, "").replace(/```/g, "").trim();
    const jsonResponse = JSON.parse(textResponse);

    return {
      statusCode: 200,
      body: JSON.stringify(jsonResponse),
    };

  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Failed" }),
    };
  }
};
