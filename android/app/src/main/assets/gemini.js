/* Optional Gemini AI Tutor & Quiz Generator (BYOK via Official Gemini Interactions REST API) */
window.GEMINI_MODELS = [
  { id: 'gemini-4-hydrogen', label: 'Gemini 4 Hydrogen (Fast & Smart)' },
  { id: 'gemini-3.5-flash-lite', label: 'Gemini 3.5 Flash-Lite (Ultra-Fast)' },
  { id: 'gemini-4-carbon', label: 'Gemini 4 Carbon (Deep Reasoning)' }
];

window.GeminiClient = (() => {
  'use strict';
  const ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/interactions';

  function extractText(data) {
    if (!data || typeof data !== 'object') return '';
    if (typeof data.output_text === 'string' && data.output_text.trim()) return data.output_text.trim();
    if (Array.isArray(data.steps)) {
      const parts = [];
      for (const step of data.steps) {
        if (step && step.type === 'model_output' && Array.isArray(step.content)) {
          for (const item of step.content) {
            if (item && item.type === 'text' && typeof item.text === 'string') parts.push(item.text);
          }
        }
      }
      if (parts.length > 0) return parts.join('\n').trim();
    }
    if (Array.isArray(data.outputs)) {
      for (let i = data.outputs.length - 1; i >= 0; i--) {
        if (data.outputs[i] && typeof data.outputs[i].text === 'string') return data.outputs[i].text.trim();
      }
    }
    return '';
  }

  async function callInteractions({ apiKey, model, input, systemInstruction, responseFormat }) {
    if (!apiKey || !apiKey.trim()) throw new Error('NO_KEY');
    const body = {
      model: model || 'gemini-4-hydrogen',
      input,
      store: false
    };
    if (systemInstruction) body.system_instruction = systemInstruction;
    if (responseFormat) body.response_format = responseFormat;

    const resp = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey.trim()
      },
      body: JSON.stringify(body)
    });

    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      const msg = (data && data.error && data.error.message) || `HTTP ${resp.status}`;
      throw new Error(msg);
    }
    const text = extractText(data);
    if (!text) throw new Error('Empty response from Gemini');
    return text;
  }

  function langName(code) {
    return code === 'ar' ? 'Arabic' : code === 'fr' ? 'French' : 'English';
  }

  function ageDesc(ageKey) {
    const map = {
      kg: '4-5 year old preschool/kindergarten child',
      g1: '6 year old Grade 1 (1st Primary) student',
      g2: '7 year old Grade 2 (2nd Primary) student',
      g3: '8 year old Grade 3 (3rd Primary) student',
      g4: '9 year old Grade 4 (4th Primary) student',
      g5: '10 year old Grade 5 (5th Primary) student',
      g6: '11-12 year old Grade 6 (6th Primary) student',
      age4_5: '4-5 year old kindergarten child',
      age6_7: '6-7 year old child',
      age8_9: '8-9 year old child',
      age10_12: '10-12 year old child'
    };
    return map[ageKey] || '7 year old primary school child';
  }

  async function testConnection(apiKey, model) {
    const out = await callInteractions({
      apiKey,
      model,
      input: 'Reply with only the word: READY'
    });
    return out.slice(0, 40);
  }

  async function explainQuestion(q, lang, ageKey, apiKey, model, schoolNote = '') {
    const ped = schoolNote ? ` Follow the pedagogical style of: ${schoolNote}` : '';
    const sys = `You are a warm, encouraging children's tutor for a ${ageDesc(ageKey)}.${ped} Respond ONLY in ${langName(lang)} in 2-3 very short, clear sentences. Use simple words and 1-2 friendly emojis. Do not use markdown asterisks.`;
    const prompt = `Question: "${q.plainPrompt}"\nCorrect answer: "${q.answer}"\nExplain kindly step-by-step why this is the answer so the child really understands!`;
    return callInteractions({ apiKey, model, input: prompt, systemInstruction: sys });
  }

  async function generateTopicQuiz(topic, count, lang, ageKey, apiKey, model, schoolNote = '') {
    const safeCount = Math.max(3, Math.min(12, Number(count) || 5));
    const schema = {
      type: 'object',
      properties: {
        questions: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              q: { type: 'string', description: 'Short kid-friendly question with 1 emoji at start' },
              ans: { type: 'string', description: 'The exact correct answer (must match one of opts)' },
              opts: {
                type: 'array',
                items: { type: 'string' },
                description: 'Exactly 4 unique answer choices including ans'
              },
              hint: { type: 'string', description: 'Short helpful hint for a child' }
            },
            required: ['q', 'ans', 'opts', 'hint']
          }
        }
      },
      required: ['questions']
    };

    const ped = schoolNote ? ` Align strictly with: ${schoolNote}` : '';
    const sys = `You create safe, accurate, joyful educational quizzes for a ${ageDesc(ageKey)}.${ped} Write ALL text strictly in ${langName(lang)}. For Islamic topics, adhere to authentic mainstream Sunni teachings respectfully. Every question must have exactly 4 distinct short options and ans must exactly equal one of opts.`;
    const raw = await callInteractions({
      apiKey,
      model,
      input: `Create ${safeCount} multiple-choice quiz questions about: "${topic}".`,
      systemInstruction: sys,
      responseFormat: {
        type: 'text',
        mime_type: 'application/json',
        schema
      }
    });

    const parsed = JSON.parse(raw);
    const list = Array.isArray(parsed.questions) ? parsed.questions : [];
    const cleaned = [];
    for (const item of list) {
      if (!item || typeof item.q !== 'string' || typeof item.ans !== 'string' || !Array.isArray(item.opts)) continue;
      const uniq = Array.from(new Set(item.opts.map(x => String(x).trim()).filter(Boolean)));
      if (!uniq.includes(item.ans.trim())) uniq.unshift(item.ans.trim());
      if (uniq.length >= 2) {
        cleaned.push({
          q: item.q.trim(),
          ans: item.ans.trim(),
          opts: uniq.slice(0, 4),
          hint: String(item.hint || '').trim(),
          sub: topic.slice(0, 24)
        });
      }
    }
    if (cleaned.length === 0) throw new Error('Could not parse quiz questions');
    return cleaned;
  }

  async function generateParentPlan(summaryText, lang, apiKey, model) {
    const sys = `You are a supportive children's learning coach writing to a parent in ${langName(lang)}. Give a concise 4-bullet weekly study plan (under 120 words total) based on the child's mastery data. No markdown bolding.`;
    return callInteractions({
      apiKey,
      model,
      input: `Child progress summary:\n${summaryText}\nSuggest a gentle, encouraging weekly practice plan.`,
      systemInstruction: sys
    });
  }

  return { testConnection, explainQuestion, generateTopicQuiz, generateParentPlan };
})();
