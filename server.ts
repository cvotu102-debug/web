import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Chatbot Endpoint
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      
      const systemInstruction = `Bạn là trợ lý AI ảo của ĐOÀN TRUNG TÂM GDNN-GDTX HOÀI NHƠN (Trung tâm Giáo dục Nghề nghiệp - Giáo dục Thường xuyên Hoài Nhơn). Bạn có nhiệm vụ hỗ trợ người dùng, giải đáp các thắc mắc về tuyển sinh, hồ sơ nhập học, học phí, lịch học, các ngành nghề đào tạo và hoạt động Đoàn. Luôn trả lời lịch sự, chuyên nghiệp, ngắn gọn và hữu ích.`;
      
      const chat = ai.chats.create({
        model: "gemini-3.5-flash",
        config: {
          systemInstruction,
        },
      });
      
      // We don't restore history exactly via API because chat.sendMessage doesn't inherently take history,
      // So we will just use a simple contents prompt if it's a new turn, or we could just use ai.models.generateContent
      // For simplicity, let's use generateContent if we want to pass a string manually, or use chat instance.
      
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `${history.map((h: any) => `${h.role}: ${h.content}`).join('\n')}\nuser: ${message}`,
        config: {
          systemInstruction,
        }
      });
      
      res.json({ text: response.text });
    } catch (error) {
      console.error("Chat API Error:", error);
      res.status(500).json({ error: "Failed to generate response." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production serving
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*all", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
