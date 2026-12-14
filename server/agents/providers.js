// server/agents/providers.js - Multi-Provider Free AI API Gateway
// Connects to free LLM providers (Pollinations.ai Free, Groq Free Tier, Gemini Free Tier, OpenRouter Free)

export async function callFreeAI({ systemPrompt, userPrompt, provider = 'pollinations', apiKey = null, model = null }) {
  // 1. Try Pollinations.ai (100% Free, zero API key required, high availability)
  if (provider === 'pollinations' || !apiKey) {
    try {
      const response = await fetch('https://text.pollinations.ai/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(12000),
        body: JSON.stringify({
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ],
          model: model || 'openai',
          jsonMode: true,
          seed: Math.floor(Math.random() * 1000000),
        }),
      });

      if (response.ok) {
        const text = await response.text();
        return text;
      }
    } catch (err) {
      console.warn('Pollinations API warning, using internal resilient agent:', err.message);
    }
  }

  // 2. Google Gemini Free Tier API (if key provided)
  if (apiKey && (provider === 'gemini' || apiKey.startsWith('AIzaSy'))) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              role: 'user',
              parts: [{ text: `${systemPrompt}\n\nTask: ${userPrompt}` }]
            }
          ]
        })
      });
      if (res.ok) {
        const data = await res.json();
        return data.candidates?.[0]?.content?.parts?.[0]?.text;
      }
    } catch (e) {
      console.warn('Gemini API call failed, falling back:', e.message);
    }
  }

  // 3. Groq Free Tier API (if key provided or gsk_ prefix)
  if (apiKey && (provider === 'groq' || apiKey.startsWith('gsk_'))) {
    try {
      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ],
          temperature: 0.6,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        return data.choices?.[0]?.message?.content;
      }
    } catch (e) {
      console.warn('Groq API call failed, falling back:', e.message);
    }
  }

  return null;
}
