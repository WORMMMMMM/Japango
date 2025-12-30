import { GoogleGenAI, Type, Schema } from "@google/genai";
import { WordItem } from "../types";

// Using gemini-2.0-flash-exp for reliable multimodal performance
const MODEL_NAME = "gemini-2.0-flash-exp";

export const extractVocabularyFromPdf = async (
  base64Data: string,
  mimeType: string
): Promise<WordItem[]> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const responseSchema: Schema = {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          japanese: {
            type: Type.STRING,
            description: "The Japanese word written in Kanji (or Kana if no Kanji exists). e.g., '学生' or 'りんご'",
          },
          reading: {
            type: Type.STRING,
            description: "The Hiragana/Katakana reading of the word. e.g., 'がくせい'",
          },
          chinese: {
            type: Type.STRING,
            description: "The Chinese translation/meaning. e.g., '学生'",
          },
        },
        required: ["japanese", "reading", "chinese"],
      },
    };

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Data,
              mimeType: mimeType,
            },
          },
          {
            text: `你是一个专业的日语老师。请分析这份上传的文件（通常是日语单词书或讲义的PDF）。
            
            任务：
            1. 提取文件中列出的所有日语单词。
            2. 对于每个单词，识别它的日文写法（japanese）、假名读音（reading）和中文意思（chinese）。
            3. 如果文件中只有日文，请根据你的知识补充准确的中文意思。
            4. 如果文件中包含例句或其他无关文本，请忽略，只提取核心词汇。
            
            输出要求：
            请严格按照JSON格式返回一个单词列表。`,
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No data returned from Gemini.");
    }

    const words = JSON.parse(text) as Omit<WordItem, 'id'>[];
    
    // Add IDs and validate
    return words
      .filter(w => w.japanese && w.chinese)
      .map(w => ({
        ...w,
        id: Math.random().toString(36).substring(2) + Date.now().toString(36)
      }));

  } catch (error) {
    console.error("Error extracting vocabulary:", error);
    throw error;
  }
};