import { GoogleGenAI } from "@google/genai";
import config from "../../config";

const chat = async () => {
  const ai = new GoogleGenAI({ apiKey: config.gemeni_api_key });

  const interactions = await ai.interactions.create({
    model: config.gemeni_model,
    input: "How eart rotes",
  });

  return interactions.output_text;
};

export const chatService = {
  chat,
};
