/* Optional Gemini AI Tutor, Quiz Generator & Studio AI Voice (BYOK via Official Gemini Interactions REST API) */
window.GEMINI_MODELS = [
  { id: 'gemini-helium', label: 'Gemini Helium (Recommended Default)' },
  { id: 'gemini-4-hydrogen', label: 'Gemini 4 Hydrogen (Fast & Smart)' },
  { id: 'gemini-3.5-flash-lite', label: 'Gemini 3.5 Flash-Lite (Ultra-Fast)' },
  { id: 'gemini-4-carbon', label: 'Gemini 4 Carbon (Deep Reasoning)' }
];

window.GEMINI_TTS_MODELS = [
  { id: 'gemini-3.8-flash-lite-tts', label: 'Gemini 3.8 Flash-Lite TTS (Fast & Cost-Efficient)' },
  { id: 'gemini-3.8-flash-tts', label: 'Gemini 3.8 Flash TTS (Studio Expressive)' }
];

window.GEMINI_TTS_VOICES = [
  { id: 'Sulafat', label: 'Sulafat · Warm Teacher (Default)', tone: 'warm' },
  { id: 'Leda', label: 'Leda · Youthful Storyteller', tone: 'youthful' },
  { id: 'Achird', label: 'Achird · Friendly Tutor', tone: 'friendly' },
  { id: 'Puck', label: 'Puck · Upbeat Quiz Host', tone: 'upbeat' },
  { id: 'Zephyr', label: 'Zephyr · Bright & Crisp', tone: 'bright' },
  { id: 'Vindemiatrix', label: 'Vindemiatrix · Gentle & Calm', tone: 'gentle' },
  { id: 'Sadaltager', label: 'Sadaltager · Clear Narrator', tone: 'clear' }
];

window.GeminiClient = (() => {
  'use strict';
  const ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/interactions';
  const MEM_AUDIO_CACHE = new Map();
  const MAX_MEM_AUDIO = 40;
  const MAX_IDB_AUDIO = 80;
  const IDB_NAME = 'kbq_ai_voice_cache_v1';
  const IDB_STORE = 'clips';

  function openAudioDb() {
    return new Promise((resolve) => {
      if (typeof indexedDB === 'undefined') return resolve(null);
      try {
        const req = indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(IDB_STORE)) {
            db.createObjectStore(IDB_STORE, { keyPath: 'key' });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }

  async function idbGetAudio(key) {
    const db = await openAudioDb();
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(IDB_STORE, 'readonly');
        const req = tx.objectStore(IDB_STORE).get(key);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }

  async function idbPutAudio(key, data, mimeType) {
    const db = await openAudioDb();
    if (!db) return;
    try {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      const store = tx.objectStore(IDB_STORE);
      store.put({ key, data, mimeType, ts: Date.now() });
      const countReq = store.count();
      countReq.onsuccess = () => {
        if (countReq.result > MAX_IDB_AUDIO) {
          const allReq = store.getAll();
          allReq.onsuccess = () => {
            const sorted = (allReq.result || []).sort((a, b) => (a.ts || 0) - (b.ts || 0));
            const toDel = sorted.slice(0, sorted.length - MAX_IDB_AUDIO);
            toDel.forEach((entry) => store.delete(entry.key));
          };
        }
      };
    } catch {
      // Ignore storage quota errors
    }
  }

  async function clearVoiceCache() {
    MEM_AUDIO_CACHE.clear();
    const db = await openAudioDb();
    if (!db) return;
    try {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).clear();
    } catch {
      // Ignore
    }
  }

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

  function extractAudio(data) {
    if (!data || typeof data !== 'object') return null;
    if (data.output_audio && typeof data.output_audio.data === 'string' && data.output_audio.data) {
      return { data: data.output_audio.data, mimeType: data.output_audio.mime_type || 'audio/wav' };
    }
    if (Array.isArray(data.steps)) {
      for (let i = data.steps.length - 1; i >= 0; i--) {
        const step = data.steps[i];
        if (step && step.type === 'model_output' && Array.isArray(step.content)) {
          for (let j = step.content.length - 1; j >= 0; j--) {
            const item = step.content[j];
            if (item && item.type === 'audio' && typeof item.data === 'string' && item.data) {
              return { data: item.data, mimeType: item.mime_type || 'audio/wav' };
            }
          }
        }
      }
    }
    return null;
  }

  async function callInteractions({ apiKey, model, input, systemInstruction, responseFormat }) {
    if (!apiKey || !apiKey.trim()) throw new Error('NO_KEY');
    const body = {
      model: model || 'gemini-helium',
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

  /**
   * Studio-quality AI Text-to-Speech via Gemini 3.8 TTS (Interactions API, v1beta).
   * Returns complete 24 kHz WAV base64 audio with in-memory + IndexedDB caching.
   */
  async function synthesizeSpeech({ text, lang = 'en', style, voice = 'Sulafat', ttsModel = 'gemini-3.8-flash-lite-tts', apiKey, signal }) {
    if (!apiKey || !apiKey.trim()) throw new Error('NO_KEY');
    const cleanText = String(text || '').trim().slice(0, 600);
    if (!cleanText) throw new Error('EMPTY_TEXT');

    const safeModel = ttsModel === 'gemini-3.8-flash-tts' ? 'gemini-3.8-flash-tts' : 'gemini-3.8-flash-lite-tts';
    const safeVoice = String(voice || 'Sulafat').trim();
    const safeStyle = style || (
      lang === 'ar'
        ? 'warm, clear, gentle children teacher speaking Modern Standard Arabic clearly and encouragingly'
        : lang === 'fr'
          ? 'warm, cheerful, clear children teacher speaking natural French at a gentle easy pace'
          : 'warm, cheerful, clear children teacher speaking naturally at an easy pace'
    );

    const cacheKey = `${safeModel}|${safeVoice}|${lang}|${cleanText}`;
    if (MEM_AUDIO_CACHE.has(cacheKey)) {
      return MEM_AUDIO_CACHE.get(cacheKey);
    }
    const cachedIdb = await idbGetAudio(cacheKey);
    if (cachedIdb && cachedIdb.data) {
      const hit = { data: cachedIdb.data, mimeType: cachedIdb.mimeType || 'audio/wav', cached: true };
      MEM_AUDIO_CACHE.set(cacheKey, hit);
      return hit;
    }

    const body = {
      model: safeModel,
      store: false,
      input: [{
        type: 'user_input',
        content: [{
          type: 'text',
          text: cleanText,
          annotations: [{
            type: 'speech_metadata',
            style: safeStyle
          }]
        }]
      }],
      response_format: {
        type: 'audio',
        mime_type: 'audio/wav'
      },
      generation_config: {
        speech_config: [{ voice: safeVoice }]
      }
    };

    const resp = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey.trim()
      },
      body: JSON.stringify(body),
      signal
    });

    const payload = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      const msg = (payload && payload.error && payload.error.message) || `HTTP ${resp.status}`;
      throw new Error(msg);
    }
    const audio = extractAudio(payload);
    if (!audio || !audio.data) throw new Error('No audio returned by Gemini TTS');

    if (MEM_AUDIO_CACHE.size >= MAX_MEM_AUDIO) {
      const firstKey = MEM_AUDIO_CACHE.keys().next().value;
      if (firstKey) MEM_AUDIO_CACHE.delete(firstKey);
    }
    MEM_AUDIO_CACHE.set(cacheKey, audio);
    idbPutAudio(cacheKey, audio.data, audio.mimeType);
    return audio;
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

  return { testConnection, explainQuestion, generateTopicQuiz, generateParentPlan, synthesizeSpeech, clearVoiceCache };
})();
