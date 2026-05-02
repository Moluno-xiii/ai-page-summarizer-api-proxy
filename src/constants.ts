const GEMINI_MODEL = 'gemini-2.5-flash';
const SUMMARIZER_ENPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;
const MAX_CONTENT_LENGTH = 50_000;
const MIN_CONTENT_LENGTH = 200;
const RESPONSE_TEMPERATURE = 0.4;
const DEFAULT_WPM = 220;
const SUMMARY_SCHEMA = {
  type: 'object',
  properties: {
    bullets: { type: 'array', items: { type: 'string' } },
    insights: { type: 'array', items: { type: 'string' } },
    readingTimeMinutes: { type: 'integer' },
    keySentences: { type: 'array', items: { type: 'string' } },
  },
  required: ['bullets', 'insights', 'readingTimeMinutes', 'keySentences'],
};

export {
  GEMINI_MODEL,
  SUMMARIZER_ENPOINT,
  MAX_CONTENT_LENGTH,
  MIN_CONTENT_LENGTH,
  SUMMARY_SCHEMA,
  RESPONSE_TEMPERATURE,
  DEFAULT_WPM,
};
