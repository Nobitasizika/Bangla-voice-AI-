import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Modality } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry header
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY process variable is missing");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// Helper to convert raw PCM to WAV container
function pcmToWav(pcmBase64: string, sampleRate = 24000, numChannels = 1, bitsPerSample = 16): Buffer {
  const pcmBuffer = Buffer.from(pcmBase64, 'base64');
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const wavHeader = Buffer.alloc(44);

  // RIFF chunk header
  wavHeader.write('RIFF', 0);
  wavHeader.writeUInt32LE(36 + pcmBuffer.length, 4);
  wavHeader.write('WAVE', 8);

  // FMT sub-chunk
  wavHeader.write('fmt ', 12);
  wavHeader.writeUInt32LE(16, 16); // Subchunk1Size
  wavHeader.writeUInt16LE(1, 20);  // AudioFormat (PCM)
  wavHeader.writeUInt16LE(numChannels, 22);
  wavHeader.writeUInt32LE(sampleRate, 24);
  wavHeader.writeUInt32LE(byteRate, 28);
  wavHeader.writeUInt16LE(blockAlign, 32);
  wavHeader.writeUInt16LE(bitsPerSample, 34);

  // DATA sub-chunk
  wavHeader.write('data', 36);
  wavHeader.writeUInt32LE(pcmBuffer.length, 40);

  return Buffer.concat([wavHeader, pcmBuffer]);
}

// API Health Check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

// TTS Endpoint using gemini-3.1-flash-tts-preview
app.post("/api/generate-tts", async (req, res) => {
  try {
    const {
      text,
      voice = "Puck",
      tone = "hawker",
      district = "প্রমিত বাংলা",
      speakingStyle = "expressive",
      customInstruction,
    } = req.body;

    if (!text || typeof text !== "string") {
      return res.status(400).json({ error: "Text is required" });
    }

    const ai = getGeminiClient();

    let styleInstruction = customInstruction || `natural, energetic, clear Bangladeshi speaker with authentic ${district} district accent`;
    if (!customInstruction) {
      if (tone === "hawker") {
        styleInstruction = `vibrant, persuasive market announcement hawker (বাজারের মাইকের মাইকিং স্টাইল) with authentic ${district} regional Bangladeshi tone`;
      } else if (tone === "excited") {
        styleInstruction = `enthusiastic, cheerful, high-energy Bangladeshi speaker speaking in ${district} accent`;
      } else if (tone === "calm") {
        styleInstruction = `calm, polite, friendly Bangladeshi voice speaking with ${district} regional touch`;
      } else if (tone === "regional") {
        styleInstruction = `authentic traditional local dialect and accent of ${district} Bangladesh (বাংলাদেশি ${district} অঞ্চলের খাঁটি আঞ্চলিক কন্ঠস্বর)`;
      }
    }

    const prompt = `Speak in a ${styleInstruction} in pure Bengali language (বাংলাদেশি ${district} আঞ্চলিক সং সংলাপে বলুন):

${text}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-tts-preview",
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: {
              voiceName: voice, // 'Puck', 'Fenrir', 'Charon', 'Zephyr'
            },
          },
        },
      },
    });

    const candidate = response.candidates?.[0];
    const part = candidate?.content?.parts?.[0];
    const inlineData = part?.inlineData;

    if (!inlineData || !inlineData.data) {
      return res.status(500).json({
        error: "No audio data received from Gemini API. Please check your text prompt.",
      });
    }

    const rawData = inlineData.data;
    const rawMimeType = inlineData.mimeType || "audio/pcm;rate=24000";

    let finalDataUrl = "";
    let mimeType = "audio/wav";

    if (rawMimeType.includes("pcm")) {
      // Determine sample rate if specified in mimeType, default to 24000
      let rate = 24000;
      const rateMatch = rawMimeType.match(/rate=(\d+)/);
      if (rateMatch && rateMatch[1]) {
        rate = parseInt(rateMatch[1], 10);
      }
      const wavBuffer = pcmToWav(rawData, rate, 1, 16);
      finalDataUrl = `data:audio/wav;base64,${wavBuffer.toString("base64")}`;
    } else if (rawMimeType.includes("mp3") || rawMimeType.includes("mpeg")) {
      mimeType = "audio/mp3";
      finalDataUrl = `data:audio/mp3;base64,${rawData}`;
    } else if (rawMimeType.includes("wav")) {
      mimeType = "audio/wav";
      finalDataUrl = `data:audio/wav;base64,${rawData}`;
    } else {
      // Fallback: try raw PCM conversion
      const wavBuffer = pcmToWav(rawData, 24000, 1, 16);
      finalDataUrl = `data:audio/wav;base64,${wavBuffer.toString("base64")}`;
    }

    res.json({
      audioUrl: finalDataUrl,
      rawBase64: rawData,
      mimeType,
    });
  } catch (error: any) {
    console.error("Error in /api/generate-tts:", error);
    res.status(500).json({
      error: error.message || "Failed to generate speech audio.",
    });
  }
});

// Generate Market AI Prompts / Texts helper endpoint
app.post("/api/generate-market-text", async (req, res) => {
  try {
    const { item = "ইলিশ মাছ", location = "পাংশা বাজার", offerDetails = "বিশেষ মূল্য ছাড়" } = req.body;
    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `You are an expert Bangladeshi market announcer (বাজারের মাইকিং স্ক্রিপ্ট লেখক).
Write a short, catch, energetic 3-4 sentence announcement in Bengali for a market speaker (বাজারের মাইক).
Item: ${item}
Location: ${location}
Offer details: ${offerDetails}

Output ONLY the raw Bengali announcement text, without any quotes or explanations.`,
    });

    res.json({ text: response.text?.trim() || "" });
  } catch (error: any) {
    console.error("Error in /api/generate-market-text:", error);
    res.status(500).json({ error: error.message || "Failed to generate announcement script." });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
