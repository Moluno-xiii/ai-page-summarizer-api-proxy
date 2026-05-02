# Page Summarizer API Proxy

A small NestJS proxy that sits in front of the Gemini API for the
[AI Page Summarizer Chrome extension](https://github.com/Moluno-xiii/ai-page-summarizer-hng14-stage-4-fe).

The extension cannot call Gemini directly without shipping the API key
inside the extension bundle, where any user could read it. This proxy
holds the key server-side and exposes a single endpoint the extension
calls instead.

## What it does

- Accepts the page content from the extension
- Forwards it to Gemini with a fixed prompt and JSON response schema
- Returns the summarized result (bullets, insights, key sentences,
  estimated reading time) back to the extension

## Endpoint

`POST /summarize`

```json
{
  "content": "<page text>",
  "brevity": "brief" | "explanatory" | "standard"
}
```

## Running locally

```bash
git clone https://github.com/Moluno-xiii/ai-page-summarizer-api-proxy
cd ai-page-summarizer-api-proxy
pnpm install
echo "GEMINI_API_KEY=your_key_here" > .env
pnpm start:dev
```
