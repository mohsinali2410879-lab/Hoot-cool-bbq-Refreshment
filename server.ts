import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { GoogleGenAI } from '@google/genai';

const ALLOWED_VOICES = ['Puck', 'Charon', 'Kore', 'Fenrir', 'Zephyr'] as const;
type PrebuiltVoice = (typeof ALLOWED_VOICES)[number];

const ttsAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

interface VoiceRequestBody {
  text?: string;
  mode?: 'single' | 'dual';
  voiceName?: string;
  secondaryVoiceName?: string;
  style?: string;
}

function isAllowedVoice(v: unknown): v is PrebuiltVoice {
  return typeof v === 'string' && (ALLOWED_VOICES as readonly string[]).includes(v);
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '1mb' }));

  app.post('/api/voice', async (req: Request, res: Response) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        res.status(500).json({
          error:
            'GEMINI_API_KEY is not configured. Please add your Gemini API key in Settings > Secrets.',
        });
        return;
      }

      const body = (req.body ?? {}) as VoiceRequestBody;
      const rawText = typeof body.text === 'string' ? body.text.trim() : '';

      if (!rawText) {
        res.status(400).json({ error: 'Please enter a script to generate voice audio.' });
        return;
      }

      if (rawText.length > 2500) {
        res.status(400).json({ error: 'Script is too long. Please keep it under 2,500 characters.' });
        return;
      }

      const mode = body.mode === 'dual' ? 'dual' : 'single';
      const voiceName: PrebuiltVoice = isAllowedVoice(body.voiceName) ? body.voiceName : 'Puck';
      const secondaryVoiceName: PrebuiltVoice = isAllowedVoice(body.secondaryVoiceName)
        ? body.secondaryVoiceName
        : 'Kore';
      const style =
        typeof body.style === 'string' && body.style.trim()
          ? body.style.trim().slice(0, 200)
          : 'Warm, energetic Pakistani commercial announcer speaking clear Urdu and English';

      let response;

      if (mode === 'dual') {
        const lines = rawText
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean);

        const parts = lines.map((line, index) => {
          const isSecondSpeaker =
            line.toLowerCase().startsWith('host 2:') ||
            line.toLowerCase().startsWith('ayesha:') ||
            (index % 2 === 1 &&
              !line.toLowerCase().startsWith('host 1:') &&
              !line.toLowerCase().startsWith('ali:'));

          const speaker = isSecondSpeaker ? 'Host2' : 'Host1';
          const cleanLine = line.replace(/^(Host\s*[12]|Ali|Ayesha)\s*:\s*/i, '');
          const formattedText = `${speaker}: ${cleanLine}`;

          return {
            text: formattedText,
            speechMetadata: {
              speaker,
              style: isSecondSpeaker
                ? 'Bright, welcoming Pakistani female co-host with clear Urdu diction'
                : 'Warm, enthusiastic Pakistani male presenter with clear Urdu diction',
            },
          };
        });

        response = await ttsAi.models.generateContent({
          model: 'gemini-3.8-flash-tts',
          contents: [
            {
              role: 'user',
              parts: parts.length >= 2
                ? parts
                : [
                    {
                      text: `Host1: ${rawText}`,
                      speechMetadata: { speaker: 'Host1', style },
                    },
                    {
                      text: 'Host2: Bilkul! Abhi order karein 0302-5846170 par!',
                      speechMetadata: {
                        speaker: 'Host2',
                        style: 'Bright, welcoming Pakistani co-host',
                      },
                    },
                  ],
            },
          ],
          config: {
            responseModalities: ['AUDIO'],
            speechConfig: {
              multiSpeakerVoiceConfig: {
                speakerVoiceConfigs: [
                  {
                    speaker: 'Host1',
                    voiceConfig: { prebuiltVoiceConfig: { voiceName } },
                  },
                  {
                    speaker: 'Host2',
                    voiceConfig: { prebuiltVoiceConfig: { voiceName: secondaryVoiceName } },
                  },
                ],
              },
            },
          },
        });
      } else {
        response = await ttsAi.models.generateContent({
          model: 'gemini-3.8-flash-lite-tts',
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text: rawText,
                  speechMetadata: { style },
                },
              ],
            },
          ],
          config: {
            responseModalities: ['AUDIO'],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName },
              },
            },
          },
        });
      }

      const inlineData = response.candidates?.[0]?.content?.parts?.[0]?.inlineData;
      const base64Audio = inlineData?.data;

      if (!base64Audio) {
        res.status(502).json({
          error: 'Voice model returned an empty audio response. Please try again.',
        });
        return;
      }

      res.json({
        audioBase64: base64Audio,
        mimeType: inlineData?.mimeType || 'audio/wav',
      });
    } catch (err: unknown) {
      const errorObj = err as { status?: number; message?: string };
      const message = errorObj?.message || 'Failed to generate voice audio.';
      const status = typeof errorObj?.status === 'number' && errorObj.status >= 400 ? errorObj.status : 500;
      console.error('Voice generation error:', message);
      res.status(status).json({ error: message });
    }
  });

  const isProduction = process.env.NODE_ENV === 'production';

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${port}`);
  });
}

startServer();
