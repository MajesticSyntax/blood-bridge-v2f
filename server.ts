import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // AI Assist Endpoint
  app.post('/api/extract-request', async (req, res) => {
    try {
      const { text } = req.body;
      
      if (!text) {
        return res.status(400).json({ error: 'Text is required' });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: 'Gemini API key is not configured' });
      }

      const ai = new GoogleGenAI({ apiKey });
      
      const prompt = `
        You are an assistant for a blood donation application. 
        Extract the following information from the provided text to auto-fill a blood request form:
        - Blood Group (Must be exactly one of: A+, A-, B+, B-, AB+, AB-, O+, O-. If not found, output nothing)
        - Units Needed (Extract the number of bags/units needed. Just the number, e.g. 2. Default to 1 if unknown)
        - Urgency (Infer urgency. Options: Normal, Urgent, Very Urgent. Default to Urgent if words like 'urgent', 'emergency', 'immediately' are used, 'Very Urgent' if extremely critical like 'dying', otherwise Normal)
        - Guardian Name (Extract contact name if present)
        - Contact Number (Extract phone number if present)
        
        Respond ONLY with a valid JSON object matching exactly this schema, without any markdown formatting or extra text:
        {
          "bloodGroup": "...",
          "units": ...,
          "urgency": "...",
          "guardianName": "...",
          "contactNumber": "..."
        }
        
        Text to extract from:
        "${text}"
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          temperature: 0.1,
          responseMimeType: 'application/json',
        }
      });
      
      let parsed = null;
      try {
         parsed = JSON.parse(response.text || '{}');
      } catch (e) {
         console.error('Failed to parse Gemini response', response.text);
         return res.status(500).json({ error: 'Failed to extract information' });
      }

      res.json(parsed);
    } catch (error) {
      console.error('Extraction error:', error);
      res.status(500).json({ error: 'Internal server error during extraction' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch(console.error);
