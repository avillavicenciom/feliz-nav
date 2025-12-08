import { GoogleGenAI } from "@google/genai";

// Helper to remove data URL prefix for API
const cleanBase64 = (dataUrl: string) => {
  return dataUrl.split(',')[1] || dataUrl;
};

export const generateImageEdit = async (
  apiKey: string,
  imageBase64: string | null,
  stylePrompt: string,
  userPrompt: string,
  textMessage: string
): Promise<string> => {
  // Initialize with the user-provided key
  const ai = new GoogleGenAI({ apiKey: apiKey });
  
  try {
    const modelId = 'gemini-3-pro-image-preview';
    
    const parts: any[] = [];
    let fullPrompt = "";

    if (imageBase64) {
       // --- EDITING MODE (METICULOUS) ---
       parts.push({
        inlineData: {
          data: cleanBase64(imageBase64),
          mimeType: 'image/jpeg', 
        },
      });

      // Strict instruction for meticulous editing
      fullPrompt = `You are an expert image editor. Your task is to modify the attached image with extreme precision.

      CRITICAL INSTRUCTIONS:
      1. PRESERVE THE ORIGINAL IMAGE: You must keep the original composition, main subjects (people, faces, poses), and core details EXACTLY as they are. Do not distort faces or change the identity of the subjects.
      2. APPLY SPECIFIC CHANGES: Only modify the parts of the image relevant to the user's specific instructions or the selected style.
      3. INTEGRATION: Any added elements must be photorealistic and lighting-consistent with the original image.
      4. TEXT: You MUST incorporate the text "${textMessage}" directly into the image design. The text should be written clearly, elegantly, and be easily readable.

      SPECIFIC REQUESTS:
      `;

      if (userPrompt) {
          fullPrompt += `\n- User Edit Request: "${userPrompt}" (Execute this change meticulously).`;
      }

      if (stylePrompt) {
          fullPrompt += `\n- Style/Atmosphere: "${stylePrompt}" (Apply this mood/background subtlely without altering the subjects).`;
      }
      
      fullPrompt += `\n\nEnsure the output is a high-quality vertical (3:4 aspect ratio) image.`;

    } else {
      // --- GENERATION MODE (FROM SCRATCH) ---
      fullPrompt = `Generate a high quality vertical (3:4 aspect ratio) Christmas card image.`;
    
      if (stylePrompt) {
        fullPrompt += ` Style context: ${stylePrompt}.`;
      }
      
      if (userPrompt) {
        fullPrompt += ` Specific instructions: ${userPrompt}.`;
      } else {
        fullPrompt += ` Make it festive and high quality.`;
      }

      if (textMessage) {
          fullPrompt += ` CRITICAL INSTRUCTION: You MUST incorporate the text "${textMessage}" directly into the image design. The text should be written clearly, elegantly, and be easily readable. Integrate the typography artistically with the Christmas theme.`;
      }
    }

    parts.push({ text: fullPrompt });

    const response = await ai.models.generateContent({
      model: modelId,
      contents: {
        parts: parts,
      },
      config: {
        imageConfig: {
            aspectRatio: '3:4'
        }
      }
    });

    // Parse the response to find the image
    const candidates = response.candidates;
    if (candidates && candidates.length > 0) {
      const parts = candidates[0].content?.parts;
      if (parts) {
        for (const part of parts) {
          if (part.inlineData && part.inlineData.data) {
             return `data:image/png;base64,${part.inlineData.data}`;
          }
        }
      }
    }

    throw new Error("No image generated in response");
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};