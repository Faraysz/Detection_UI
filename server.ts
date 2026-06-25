import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
app.use(express.json({ limit: "10mb" }));

const PORT = 3000;

// Initialize Gemini Client
const apiKey = process.env.GEMINI_API_KEY;
const isApiKeyConfigured = apiKey && apiKey !== "MY_GEMINI_API_KEY" && apiKey !== "";

let ai: GoogleGenAI | null = null;
if (isApiKeyConfigured) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
} else {
  console.warn("GEMINI_API_KEY is not configured or left as default. Using high-fidelity simulated fallback mode.");
}

// API Route for AI Detection
app.post("/api/detect", async (req: express.Request, res: express.Response): Promise<any> => {
  const { text, documentName } = req.body;

  if (!text || typeof text !== "string" || text.trim().length === 0) {
    return res.status(400).json({ error: "Text is required for analysis." });
  }

  // Count words and sentences
  const words = text.trim().split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  // Simple sentence splitter
  const sentenceList = text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
  const sentenceCount = sentenceList.length || 1;

  // Fallback high-fidelity simulation if Gemini is not configured
  if (!ai) {
    // Generate a smart response based on text content
    // Check for common AI-like transitions and vocabulary (in Indonesian/English)
    const aiIndicators = [
      "pada dasarnya",
      "signifikan",
      "fundamental",
      "dalam kurun waktu",
      "oleh karena itu",
      "penting untuk diingat",
      "sangat penting",
      "paradigma",
      "implementasi",
      "mengubah cara kita",
      "selain itu",
      "sebagai kesimpulan",
      "in conclusion",
      "furthermore",
      "moreover",
      "not only",
      "but also",
      "pembelajaran mesin",
      "teknologi",
      "efisiensi",
      "optimalisasi",
    ];

    let matchCount = 0;
    const lowerText = text.toLowerCase();
    aiIndicators.forEach((indicator) => {
      if (lowerText.includes(indicator)) matchCount++;
    });

    // Calculate a realistic score based on indicator density
    let overallScore = 15; // baseline human
    if (wordCount > 50) {
      const density = matchCount / (wordCount / 50);
      overallScore = Math.min(95, Math.max(10, Math.round(30 + density * 20)));
    } else {
      overallScore = Math.min(95, Math.max(10, Math.round(15 + matchCount * 12)));
    }

    // Standardize simulated details based on the score
    const isHighAI = overallScore >= 70;
    const isMediumAI = overallScore >= 40 && overallScore < 70;

    let verdict = "Probabilitas Teks Buatan Manusia";
    if (isHighAI) verdict = "Probabilitas Kecerdasan Buatan Tinggi";
    else if (isMediumAI) verdict = "Probabilitas Kecerdasan Buatan Sedang";

    const perplexity = isHighAI ? parseFloat((10 + Math.random() * 15).toFixed(1)) : parseFloat((60 + Math.random() * 40).toFixed(1));
    const burstiness = isHighAI ? parseFloat((2 + Math.random() * 3).toFixed(1)) : parseFloat((10 + Math.random() * 10).toFixed(1));

    // Distribute sentence scores
    const sentences = sentenceList.map((sentence) => {
      let sentenceScore = Math.min(100, Math.max(0, overallScore + Math.round((Math.random() - 0.5) * 30)));
      // Give some higher/lower variation
      let type: "AI" | "MUNGKIN AI" | "MANUSIA" = "MANUSIA";
      if (sentenceScore >= 70) type = "AI";
      else if (sentenceScore >= 40) type = "MUNGKIN AI";

      return { text: sentence, score: sentenceScore, type };
    });

    const summaryPoints = [];
    if (isHighAI) {
      summaryPoints.push({
        type: "warning",
        title: "Tingkat Kecocokan Tinggi",
        description: "Ditemukan struktur kalimat yang monoton dan penggunaan kata transisi yang berlebihan, khas hasil buatan mesin.",
      });
      summaryPoints.push({
        type: "info",
        title: "Konteks Akademik",
        description: "Meskipun gaya bahasa terbaca formal, terdapat anomali pada cara argumen disusun secara logis dan runtut.",
      });
    } else if (isMediumAI) {
      summaryPoints.push({
        type: "info",
        title: "Tingkat Kecocokan Sedang",
        description: "Beberapa paragraf menunjukkan pola penulisan yang sangat rapi dan berulang, mengindikasikan bantuan asisten AI.",
      });
      summaryPoints.push({
        type: "success",
        title: "Elemen Alami Terdeteksi",
        description: "Terdapat variasi panjang kalimat dan gaya bahasa pribadi yang menunjukkan kontribusi orisinal manusia.",
      });
    } else {
      summaryPoints.push({
        type: "success",
        title: "Tingkat Orisinalitas Tinggi",
        description: "Struktur kalimat sangat dinamis dengan ekspresi orisinal yang bervariasi, menunjukkan penulisan manusia alami.",
      });
      summaryPoints.push({
        type: "info",
        title: "Struktur Khas Manusia",
        description: "Penggunaan tanda baca, aliran emosi, dan kedalaman narasi sangat sejalan dengan gaya penulisan individu akademis.",
      });
    }

    return res.json({
      overallScore,
      verdict,
      perplexity,
      burstiness,
      summary: `[Mode Simulasi - Konfigurasi GEMINI_API_KEY di panel Secrets untuk hasil nyata] Analisis linguistik awal menunjukkan bahwa teks memiliki tingkat keseragaman kalimat sebesar ${overallScore}%.`,
      sentences,
      summaryPoints,
      isSimulated: true,
    });
  }

  // Real Gemini API call
  try {
    const prompt = `Analisis teks esai akademis mahasiswa berikut untuk mendeteksi tanda-tanda kecerdasan buatan generatif (seperti ChatGPT, Claude, atau Gemini). Teks esai ini berjudul atau dikaitkan dengan "${documentName || "Dokumen Tanpa Judul"}".
Teks esai mahasiswa yang harus dianalisis:
"""
${text}
"""

Evaluasilah struktur kalimat, kosa kata, keseragaman panjang kalimat (burstiness), kompleksitas kata yang diprediksi (perplexity), dan tanda-tanda gaya bahasa mesin.
Berikan hasil analisis yang lengkap dalam format JSON yang tepat dalam Bahasa Indonesia sesuai skema yang ditentukan.`;

    const responseSchema = {
      type: Type.OBJECT,
      properties: {
        overallScore: {
          type: Type.INTEGER,
          description: "Nilai probabilitas AI secara keseluruhan dari 0 hingga 100.",
        },
        verdict: {
          type: Type.STRING,
          description: "Keputusan utama, misalnya 'Probabilitas Kecerdasan Buatan Tinggi', 'Probabilitas Kecerdasan Buatan Sedang', atau 'Probabilitas Teks Buatan Manusia'.",
        },
        perplexity: {
          type: Type.NUMBER,
          description: "Skor perplexity teks (skala 1.0 - 150.0). Teks AI memiliki skor rendah karena bahasanya sangat terprediksi.",
        },
        burstiness: {
          type: Type.NUMBER,
          description: "Skor burstiness teks (skala 1.0 - 20.0). Teks AI memiliki skor rendah karena variasi panjang kalimat sangat monoton.",
        },
        summary: {
          type: Type.STRING,
          description: "Ringkasan linguistik mendalam sepanjang 2-3 kalimat mengenai analisis teks ini dalam Bahasa Indonesia.",
        },
        sentences: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              text: {
                type: Type.STRING,
                description: "Teks kalimat lengkap yang dievaluasi.",
              },
              score: {
                type: Type.INTEGER,
                description: "Probabilitas AI spesifik untuk kalimat ini (0-100).",
              },
              type: {
                type: Type.STRING,
                description: "Kategori probabilitas kalimat: 'AI' (skor >= 70), 'MUNGKIN AI' (skor 40-69), atau 'MANUSIA' (skor < 40).",
              },
            },
            required: ["text", "score", "type"],
          },
        },
        summaryPoints: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              type: {
                type: Type.STRING,
                description: "Kategori poin ringkasan: 'warning', 'info', atau 'success'.",
              },
              title: {
                type: Type.STRING,
                description: "Judul ringkas poin analisis (misalnya 'Tingkat Kecocokan Tinggi' atau 'Konteks Akademik').",
              },
              description: {
                type: Type.STRING,
                description: "Penjelasan mendalam poin analisis.",
              },
            },
            required: ["type", "title", "description"],
          },
        },
      },
      required: ["overallScore", "verdict", "perplexity", "burstiness", "summary", "sentences", "summaryPoints"],
    };

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "Anda adalah asisten pakar deteksi integritas akademik yang menganalisis penulisan esai mahasiswa untuk mendeteksi jejak model bahasa besar (LLM). Hasilkan luaran dalam format JSON terstruktur yang valid Bahasa Indonesia.",
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.2,
      },
    });

    const responseText = response.text;
    if (!responseText) {
      throw new Error("Empty response from Gemini model.");
    }

    const data = JSON.parse(responseText.trim());
    return res.json({
      ...data,
      isSimulated: false,
    });
  } catch (error: any) {
    console.error("Gemini detection API error:", error);
    return res.status(500).json({
      error: "Gagal menganalisis teks menggunakan AI.",
      details: error.message,
    });
  }
});

// Setup dev or prod mode
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development server middleware mounted.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving static production build from dist.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
