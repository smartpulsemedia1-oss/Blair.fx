
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { ChartImage, AnalysisResponse } from "../types";

export const analyzeCharts = async (charts: ChartImage[]): Promise<AnalysisResponse> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

  // Prepare images for Gemini
  const parts = charts.map(chart => ({
    inlineData: {
      mimeType: "image/png",
      data: chart.base64Data.split(',')[1] // Remove the data:image/png;base64, prefix
    }
  }));

  const textPart = {
    text: `
      Analyze these three MetaTrader 5 (MT5) chart screenshots. 
      The charts are for three timeframes: 4H, 1H, and 15M.
      
      Your tasks:
      1. Determine the market bias (BULLISH, BEARISH, or NEUTRAL) for each timeframe based on market structure (Break of Structure, Change of Character).
      2. Identify any significant Order Block (OB). An Order Block is the last candle before an impulsive move that breaks structure.
      3. Define the Order Block type (Supply or Demand), price range, and its strength.
      4. If a valid entry model exists, provide specific Entry, Stop Loss, and Take Profit suggestions.
      5. Summarize the top-down confluence.
      
      Respond STRICTLY with a valid JSON object following this schema:
      {
        "biases": [
          { "timeframe": "4H", "bias": "BULLISH", "justification": "..." },
          { "timeframe": "1H", "bias": "...", "justification": "..." },
          { "timeframe": "15M", "bias": "...", "justification": "..." }
        ],
        "confluence": "...",
        "orderBlock": {
          "present": true,
          "type": "Demand",
          "priceRange": "...",
          "strength": "High",
          "details": "..."
        },
        "entryModel": {
          "entry": "...",
          "stopLoss": "...",
          "takeProfit": "...",
          "description": "..."
        },
        "overallConfidence": 85
      }
    `
  };

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: { parts: [...parts, textPart] },
      config: {
        responseMimeType: "application/json",
        // We use responseSchema to ensure precise typing
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            biases: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  timeframe: { type: Type.STRING },
                  bias: { type: Type.STRING },
                  justification: { type: Type.STRING }
                },
                required: ["timeframe", "bias", "justification"]
              }
            },
            confluence: { type: Type.STRING },
            orderBlock: {
              type: Type.OBJECT,
              properties: {
                present: { type: Type.BOOLEAN },
                type: { type: Type.STRING },
                priceRange: { type: Type.STRING },
                strength: { type: Type.STRING },
                details: { type: Type.STRING }
              }
            },
            entryModel: {
              type: Type.OBJECT,
              properties: {
                entry: { type: Type.STRING },
                stopLoss: { type: Type.STRING },
                takeProfit: { type: Type.STRING },
                description: { type: Type.STRING }
              }
            },
            overallConfidence: { type: Type.NUMBER }
          },
          required: ["biases", "confluence", "orderBlock", "entryModel", "overallConfidence"]
        }
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Analysis failed:", error);
    throw new Error("Failed to analyze charts. Please ensure images are clear and try again.");
  }
};
