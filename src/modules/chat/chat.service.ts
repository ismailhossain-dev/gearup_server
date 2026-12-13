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

const stream = async () => {
  const ai = new GoogleGenAI({ apiKey: config.gemeni_api_key });

  const stream = await ai.interactions.create({
    model: config.gemeni_model,
    input: "Explain how AI works in a few words",
    stream: true,
  });

  for await (const event of stream) {
    console.log(event);
  }

  return stream;
};
export const chatService = {
  chat,
  stream,
};
