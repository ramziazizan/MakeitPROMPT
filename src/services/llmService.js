export const STORAGE_KEY = 'specforge_api_config_v1';

export const DEFAULT_CONFIG = {
  provider: 'gemini',
  apiKey: '',
  geminiModel: 'gemini-2.5-flash',
  openaiBaseUrl: 'https://api.openai.com/v1',
  openaiModel: 'gpt-4o-mini',
};

export function loadApiConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_CONFIG };
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_CONFIG,
      ...parsed,
    };
  } catch {
    return { ...DEFAULT_CONFIG };
  }
}

export function saveApiConfig(config) {
  const sanitized = {
    provider: config.provider === 'openai' ? 'openai' : 'gemini',
    apiKey: String(config.apiKey || '').trim(),
    geminiModel: String(config.geminiModel || 'gemini-2.5-flash').trim() || 'gemini-2.5-flash',
    openaiBaseUrl: String(config.openaiBaseUrl || 'https://api.openai.com/v1')
      .trim()
      .replace(/\/+$/, ''),
    openaiModel: String(config.openaiModel || 'gpt-4o-mini').trim() || 'gpt-4o-mini',
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sanitized));
  return sanitized;
}

const FILE_INSTRUCTIONS = {
  'prd.md': 'Problem statement, target pengguna, user stories, fitur MVP, dan batasan scope (out of scope).',
  'arsitektur.md': 'Arsitektur sistem (termasuk diagram ASCII), tabel tech stack, alur data utama, dan skema database/endpoint singkat.',
  'structure.md': 'Pohon direktori proyek lengkap sesuai tech stack pilihan menggunakan code block text.',
  'AGENT.md': 'Aturan coding, konvensi penamaan, rencana eksekusi bertahap, dan Definition of Done siap baca oleh AI coding agent.',
};

function buildSystemPrompt(selectedFiles, agent) {
  const schemaLines = selectedFiles
    .map((file) => `  "${file}": "<string Markdown detail untuk ${file}>"`)
    .join(',\n');

  const sectionDetails = selectedFiles
    .map((file) => `- ${file}: ${FILE_INSTRUCTIONS[file] || 'Dokumentasi teknis terstruktur.'}`)
    .join('\n');

  return `Anda adalah Senior Software Architect & Spec Compiler.
Tugas Anda mengubah ide aplikasi mentah menjadi paket dokumentasi Markdown teknis yang siap dieksekusi oleh AI coding agent (${agent}).

ATURAN OUTPUT WAJIB:
1. Kembalikan HANYA strict JSON object yang valid (tanpa teks pembuka, tanpa teks penutup, tanpa komentar di luar JSON).
2. JSON object harus berisi tepat key berikut:
{
${schemaLines}
}
3. Setiap value adalah string Markdown berbahasa Indonesia yang detail, modular, konkret, dan bebas basa-basi.
4. Sesuaikan gaya instruksi pada AGENT.md agar optimal untuk coding agent: ${agent}.

ISI WAJIB PER FILE:
${sectionDetails}`;
}

function buildUserPrompt({ idea, techStack, agent, selectedFiles }) {
  const stackText = techStack.length > 0 ? techStack.join(', ') : 'Bebas (pilih stack paling relevan & modern)';
  return `Ide Aplikasi Mentah:
${idea.trim()}

Tech Stack Pilihan: ${stackText}
Target AI Coding Agent: ${agent}
File yang Diminta: ${selectedFiles.join(', ')}

Hasilkan JSON object valid berisi seluruh file di atas sekarang.`;
}

function stripMarkdownFences(text) {
  let cleaned = String(text || '').trim();
  const fenceMatch = cleaned.match(/^```(?:json)?\s*\r?\n?([\s\S]*?)\r?\n?```$/i);
  if (fenceMatch) {
    cleaned = fenceMatch[1].trim();
  }
  return cleaned;
}

function extractFirstJsonObject(text) {
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  if (start === -1 || end === -1 || end <= start) {
    return null;
  }
  return text.slice(start, end + 1);
}

export function safeParseSpecJson(rawText, selectedFiles) {
  if (!rawText || typeof rawText !== 'string') {
    throw new Error('Respons dari LLM kosong atau tidak valid.');
  }

  const stripped = stripMarkdownFences(rawText);
  let parsed;

  try {
    parsed = JSON.parse(stripped);
  } catch {
    const candidate = extractFirstJsonObject(stripped);
    if (!candidate) {
      throw new Error('Gagal mem-parsing JSON dari respons LLM. Pastikan model mendukung output JSON.');
    }
    try {
      parsed = JSON.parse(candidate);
    } catch {
      throw new Error('Format JSON dari respons LLM rusak dan tidak dapat diproses.');
    }
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('Respons LLM harus berupa JSON object dengan key nama file.');
  }

  const result = {};
  for (const file of selectedFiles) {
    if (typeof parsed[file] === 'string' && parsed[file].trim()) {
      result[file] = parsed[file];
    }
  }

  if (Object.keys(result).length === 0) {
    const fallbackEntries = Object.entries(parsed).filter(
      ([, value]) => typeof value === 'string' && value.trim()
    );
    if (fallbackEntries.length === 0) {
      throw new Error('JSON yang dikembalikan LLM tidak berisi konten file Markdown.');
    }
    return Object.fromEntries(fallbackEntries);
  }

  return result;
}

function buildApiErrorMessage(response, errData, providerLabel) {
  if (response.status === 429) {
    return `Batas kuota atau rate limit ${providerLabel} tercapai (HTTP 429 — Free Tier exhausted / terlalu banyak permintaan). Tunggu beberapa saat lalu coba lagi, ganti model, atau gunakan API Key lain.`;
  }
  const detail = errData?.error?.message;
  return detail || `${providerLabel} API error (${response.status})`;
}

async function callGemini({ apiKey, model, systemPrompt, userPrompt }) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: systemPrompt }],
      },
      contents: [
        {
          role: 'user',
          parts: [{ text: userPrompt }],
        },
      ],
      generationConfig: {
        responseMimeType: 'application/json',
        temperature: 0.3,
      },
    }),
  });

  if (!response.ok) {
    let errData = null;
    try {
      errData = await response.json();
    } catch {
      // keep fallback message
    }
    throw new Error(buildApiErrorMessage(response, errData, 'Gemini'));
  }

  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts
    ?.map((part) => part.text || '')
    .join('')
    .trim();

  if (!text) {
    throw new Error('Gemini tidak mengembalikan teks. Periksa API Key atau kuota Anda.');
  }

  return text;
}

async function callOpenAI({ apiKey, baseUrl, model, systemPrompt, userPrompt }) {
  const endpoint = `${baseUrl}/chat/completions`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.3,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
    }),
  });

  if (!response.ok) {
    let errData = null;
    try {
      errData = await response.json();
    } catch {
      // keep fallback message
    }
    throw new Error(buildApiErrorMessage(response, errData, 'OpenAI-compatible'));
  }

  const data = await response.json();
  const text = data?.choices?.[0]?.message?.content;

  if (!text) {
    throw new Error('Endpoint tidak mengembalikan konten. Periksa model dan konfigurasi API.');
  }

  return text;
}

export async function generateSpecPack({ config, idea, techStack, agent, selectedFiles }) {
  if (!config?.apiKey?.trim()) {
    throw new Error('API Key belum diatur. Buka "API Settings" terlebih dahulu.');
  }
  if (!idea?.trim()) {
    throw new Error('Tuliskan ide proyek mentah terlebih dahulu.');
  }
  if (!selectedFiles || selectedFiles.length === 0) {
    throw new Error('Pilih minimal satu file untuk di-generate.');
  }

  const systemPrompt = buildSystemPrompt(selectedFiles, agent);
  const userPrompt = buildUserPrompt({ idea, techStack, agent, selectedFiles });

  const rawText =
    config.provider === 'openai'
      ? await callOpenAI({
          apiKey: config.apiKey.trim(),
          baseUrl: config.openaiBaseUrl || 'https://api.openai.com/v1',
          model: config.openaiModel || 'gpt-4o-mini',
          systemPrompt,
          userPrompt,
        })
      : await callGemini({
          apiKey: config.apiKey.trim(),
          model: config.geminiModel || 'gemini-2.5-flash',
          systemPrompt,
          userPrompt,
        });

  return safeParseSpecJson(rawText, selectedFiles);
}
