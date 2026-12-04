---
name: `audio-scribe`
description: `Transcribe a voice memo or audio file with Gemini and polish it into clean text; Whisper on Workers AI is the fallback. Use when the user drops an audio file or says scribe, transcribe, 음성 메모 정리, 받아쓰기, voice memo to text, or dictation cleanup.`
autoInject:
  keywords:
      - `transcribe`
      - `voice memo`
      - `audio file`
      - `whisper`

---

# Audio scribe: voice memo to clean text

## Goal

Turn one audio file into clean, polished text in a single pass: Gemini transcribes the speech by default, then a cleanup model scribes the raw transcript into readable prose.

## Intent

The cleanup model is text-only and cannot hear, so speech-to-text runs first, then the raw transcript goes to a cleanup model for fillers, stutters, punctuation, and Korean spacing. Engine order, flipped 2026-10-27 by decision: the Gemini Live API (`gemini-3.5-transcribe-live`, over the BidiGenerateContent WebSocket) transcribes by default because it has UNLIMITED daily request quota on the free tier; `gemini-3.5-transcribe` (REST) is the second fallback, and Cloudflare Whisper (`@cf/openai/whisper-large-v3-turbo`) the third when Gemini 429s, 503s, or is unconfigured. Cleanup prefers a Cloudflare gemma-4 gateway entry when one is wired, else `google-ai-studio/gemini-2.5-flash`; it never guesses a provider. All hops are hosted, matching the standing no-local-models rule. Invoke when the user supplies an audio file or path and wants a transcript or clean text out of it. Do not invoke for text-only proofreading (that is gemma4-proofread) or for batch audio jobs better run as a routine.

## Procedure

1. Resolve the audio file: accept a dropped file or a path, and confirm it exists before processing.
2. Run the CLI (it reads both credentials itself; no secrets live in the repo):

```bash
export PATH="$HOME/.local/bin:$PATH"
node ~/Projects/audio-scribe/scribe.mjs <audio-file> [--lang auto|en|ko] [--engine auto|gemini|whisper] [--raw] [--json]
```

- `--engine auto` (default) tries Gemini Live (unlimited), then REST Gemini, then falls back to Whisper with a note on stderr. `--engine live` forces the Live API only (refuses fallback). `--engine gemini` forces REST Gemini only. `--engine whisper` forces the old lane.
- `--pace ms` (Live engine only) sets the per-chunk send interval. Default 20 ms, which streams roughly 5x real time; smaller is closer to real time and gentler on the API, larger is faster for long files. 3200 bytes of 16 kHz mono PCM are sent per tick (100 ms of audio).
- A header-only or silent container is refused before any API call: a silent payload makes a model invent a transcript rather than return empty text.
- `--raw` prints only the transcript and skips the cleanup pass.
- `--lang ko` forces Korean; omit for auto-detection.
- Supported formats: wav, mp3, m4a, mp4, mpeg, mpga, webm, ogg. AIFF/CAF must be converted to wav first (`afconvert -f WAVE -d LEI16 in.aiff out.wav`).
3. Print the result: the raw transcript followed by the cleaned text. Keep it short.

## Credentials

- Gemini: `GEMINI_API_KEY` env var, or `GEMINI_API_KEY=...` in `~/.aside/audio-scribe.env`, else the `google-ai-studio/*` Authorization header read from Aside `settings.json` customModels (no new secret to store). The Live engine uses the same key; `GEMINI_LIVE_TRANSCRIBE_MODEL` overrides the default `gemini-3.5-transcribe-live`.
- Whisper: `CLOUDFLARE_WORKERS_AI_TOKEN` env var, or a local file `~/.aside/audio-scribe.env` holding `CLOUDFLARE_WORKERS_AI_TOKEN=...` plus optional `CLOUDFLARE_ACCOUNT_ID=...` (chmod 600). The token must be an account token with Workers AI Edit scope; the gateway-scoped token is rejected by the run endpoint.
- Gemma: gateway auth read from Aside `settings.json` `customModels`, same as gemma4-proofread.
- Never print or log tokens.

## Verification

- The cleaned text preserves meaning while removing fillers and stutters and fixing punctuation and Korean spacing.
- An empty transcript usually means no speech detected: retry with `--lang` set, or use a longer clip.
- Truncated output (`finish_reason=length`) means retry with a larger `max_tokens` in the CLI.

## Failure recovery

- HTTP 1010 Cloudflare WAF from node fetch: retry the same payload with browser-context `fetch()` in the Aside REPL.
- Whisper HTTP 400 Invalid input: wrong `format` value or unsupported container; convert to wav.
- Whisper HTTP 401: token missing or gateway-scoped only; use the Workers AI account token.
- Whisper HTTP 429 with `used up your daily free allocation of 10,000 neurons`: the Cloudflare free tier is spent for the day (observed 2026-09-13). The fallback lane is dead until the daily reset; the Gemini default is unaffected.
- Cleanup `HTTP 503 no eligible account`: that error comes from the command-code proxy, not from a gateway. It means the cleanup provider was silently resolved to `customModels[0]`. Fixed on 2026-09-13 by explicit provider selection; if it recurs, wire a real cleanup entry (Cloudflare gemma-4 or google-ai-studio) instead of letting the selector guess.
- Gemini HTTP 400 `Request contains an invalid argument`: usually a zero-byte or silent audio payload; check the file's real audio bytes before blaming the model.
- Gateway HTTP 401/2009: gateway token invalid; re-check `settings.json`.
- Never fall back to local models on sov; that path is retired.

## Notes

- Speech-to-text runs on the Gemini `interactions` endpoint (inline base64 audio; the text arrives in `steps[].type === model_output`); the Live engine runs on the BidiGenerateContent WebSocket; Whisper runs through the Workers AI run endpoint; cleanup runs on an OpenAI-compatible chat endpoint.
- Live-verified 2026-09-13: a 6.6s gTTS clip transcribed word for word in 1.8 to 2.2s (166 tokens) on `gemini-3.5-transcribe`.
- **Live engine, verified 2026-10-27 (key type AQ.Ab8..., free tier):** the Live API always streams over WebSocket; there is no REST endpoint for the live models (`interactions` rejects `gemini-3.5-transcribe-live` with 400). Setup needs `{ model: "models/gemini-3.5-transcribe-live", generationConfig: { responseModalities: ["TEXT"] } }`; the final text arrives in `serverContent.inputTranscription.text` and interim text in `serverContent.interimInputTranscription.text`. Long audio yields several final frames; join in order. Stream raw PCM (16 kHz mono s16le) in 3200-byte chunks; containers (wav headers, mp3) are rejected silently (no error, no transcript), so conversion to raw PCM is mandatory (ffmpeg, then afconvert fallback). `inputAudioTranscription.languageCodes` accepts a language hint (verified with `ko`; auto-detection already handled Korean without it). `systemInstruction` is accepted in setup but had no visible effect on transcription output. `gemini-3.8-live` never emitted transcription frames even with `inputAudioTranscription` set; only the transcribe-live models do. Frame rate measured: a 12.7s clip in 3.8s wall (~4x real time).
- Free tier covers personal use: 10k Neurons/day and Whisper billed per audio minute.
