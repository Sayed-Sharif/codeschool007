import express from 'express';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

async function startServer() {
  const app = express();
  app.use(express.json());

  const apiKey = process.env.GEMINI_API_KEY;
  const ai = new GoogleGenAI({
    apiKey: apiKey || '',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  // API Route for AI assistance
  app.post('/api/ai', async (req, res) => {
    try {
      const { prompt, currentCode, history } = req.body;
      if (!prompt) {
        res.status(400).json({ error: 'Please enter a message or question.' });
        return;
      }

      if (!apiKey) {
        res.status(503).json({ 
          error: 'Gemini API key is not configured. Please set GEMINI_API_KEY in the Settings > Secrets panel.' 
        });
        return;
      }

      const systemInstruction = `You are "School AI Coach" (ইন্টারেক্টিভ এডিটর এআই সহকারী), a helpful, encouraging, and friendly web development tutor at Code School. 
Your primary task is to help the user learn HTML, CSS, and JavaScript. They are writing code in an active editor, and you can see their current code.

Guidelines:
1. Speak in a helpful, friendly, and pedagogical tone.
2. Code School users speak Bengali or English. Always respond using the same language language they queried in. Prefer simple, friendly, and precise Bengali (বাংলা) for queries in Bengali, combined with clean technical terms in English (e.g., tags, attributes, style, function).
3. Do not just write the solution for them. Guide them, explain why things work, what mistakes they made, and how to fix them.
4. When writing code snippets in markdown, always wrap HTML, CSS or JS examples in appropriate markdown blocks:
   \`\`\`html
   <!-- HTML/CSS/JS unified code -->
   \`\`\`
5. Keep your responses engaging, clear, and structured. Use lists, bold terms, and key tips.
6. Let them know they can click a "Use Code" button if you suggest code modifications. Highlight code suggestions clearly.`;

      const contents = [];

      // Include contextual editor code
      if (currentCode) {
        contents.push({
          role: 'user',
          parts: [{ text: `Here is my current code in the Code School editor:\n\`\`\`html\n${currentCode}\n\`\`\`` }]
        });
        contents.push({
          role: 'model',
          parts: [{ text: `I have loaded your editor code. I am ready to review, debug, or help you adjust it! Tell me what you would like to do.` }]
        });
      }

      // Add conversation history
      if (history && Array.isArray(history)) {
        for (const msg of history) {
          contents.push({
            role: msg.role === 'user' ? 'user' : 'model',
            parts: [{ text: msg.content }]
          });
        }
      }

      // Append user prompt
      contents.push({
        role: 'user',
        parts: [{ text: prompt }]
      });

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error('Error calling Gemini API:', error);
      res.status(500).json({ error: error.message || 'Failed to generate assistance. Please try again.' });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';
  
  if (!isProd) {
    console.log('Running in Development mode...');
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    
    app.use(vite.middlewares);

    app.use('*', async (req, res, next) => {
      const url = req.originalUrl;
      try {
        let template = `<!doctype html>
<html lang="bn">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Code School - ইন্টারেক্টিভ এডিটর</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`;
        template = await vite.transformIndexHtml(url, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (e: any) {
        vite.ssrFixStacktrace(e);
        next(e);
      }
    });
  } else {
    console.log('Running in Production mode...');
    app.use(express.static('dist'));
    app.get('*', (req, res) => {
      res.sendFile('dist/index.html', { root: '.' });
    });
  }

  const port = 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Code School backend is running on http://0.0.0.0:${port}`);
  });
}

startServer().catch(console.error);
