import "dotenv/config";
import dotenv from "dotenv";
import express, { type Request, type Response } from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, Modality, type Part } from "@google/genai";
import type {
  StudioConfig,
  UploadedFile,
  Preset,
  EditorAspectRatio,
  HairStyleToggles,
} from "./types";

dotenv.config({ path: ".env.local" });

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "PLACEHOLDER_API_KEY") {
    throw new Error("GEMINI_API_KEY is not configured on the server.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function getBase64(dataUrl: string): string {
  if (typeof dataUrl !== "string" || !dataUrl.includes(",")) {
    throw new Error("Invalid image data URL.");
  }
  const base64 = dataUrl.split(",")[1];
  if (!base64) {
    throw new Error("Empty image data in data URL.");
  }
  return base64;
}

function extractMimeType(dataUrl: string): string {
  if (typeof dataUrl !== "string" || !dataUrl.startsWith("data:")) {
    throw new Error("Could not determine MIME type from image data URL.");
  }
  const mimeType = dataUrl.split(";")[0]?.split(":")[1];
  if (!mimeType) {
    throw new Error("Could not determine MIME type from image data URL.");
  }
  return mimeType;
}

function isValidUploadedFile(file: unknown): file is UploadedFile {
  if (!file || typeof file !== "object") return false;
  const candidate = file as Record<string, unknown>;
  return (
    typeof candidate.dataUrl === "string" &&
    candidate.dataUrl.startsWith("data:") &&
    typeof candidate.mimeType === "string" &&
    candidate.mimeType.length > 0
  );
}

function extractErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof Error) {
    return error.message;
  }
  return fallback;
}

function sendError(res: Response, status: number, message: string): void {
  res.status(status).json({ error: message });
}

const app = express();
app.use(express.json({ limit: "50mb" }));

app.get("/api/health", (_req: Request, res: Response) => {
  res.json({ ok: true });
});

app.post("/api/gemini/analyze", async (req: Request, res: Response) => {
  try {
    const { file } = req.body as { file?: unknown };
    if (!isValidUploadedFile(file)) {
      sendError(res, 400, "Invalid image file provided for analysis.");
      return;
    }

    const ai = getAiClient();
    const analyzePrompt = `You are an expert image analyst for a creative studio. Your task is to provide a structured analysis.
1.  **Categorize the primary clothing subject.** Choose ONLY ONE from this list: [Lingerie/Underwear, Swimwear, Activewear, Formalwear, Casualwear, Outerwear, Accessory, Other].
2.  **Provide a detailed description.** Describe the image's content, composition, style, subject, and environment.

**Format your response STRICTLY as follows:**
CATEGORY: [Your Classification]
DESCRIPTION: [Your Detailed Description]`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [
          { text: analyzePrompt },
          { inlineData: { mimeType: file.mimeType, data: getBase64(file.dataUrl) } },
        ],
      },
    });

    res.json({ text: response.text ?? "" });
  } catch (error) {
    console.error("Error analyzing image:", error);
    sendError(res, 500, `Failed to analyze image: ${extractErrorMessage(error, "An unknown error occurred while analyzing the image.")}`);
  }
});

app.post("/api/gemini/generate", async (req: Request, res: Response) => {
  try {
    const { config, images } = req.body as {
      config?: StudioConfig;
      images?: {
        characterImages?: UploadedFile[];
        sketchImages?: UploadedFile[];
        contextImage?: UploadedFile | null;
      };
    };

    if (!config || typeof config !== "object" || !images || typeof images !== "object") {
      sendError(res, 400, "Invalid generation configuration or images payload.");
      return;
    }

    const characterImages = Array.isArray(images.characterImages) ? images.characterImages : [];
    const sketchImages = Array.isArray(images.sketchImages) ? images.sketchImages : [];
    const contextImage = images.contextImage ?? null;

    const ai = getAiClient();
    const parts: Part[] = [];

    const rules: string[] = [];
    if (config.aspectRatio !== "Auto") {
      rules.push(`**ASPECT RATIO:** The final output image's aspect ratio MUST BE exactly ${config.aspectRatio}. This is a critical command. Do not generate a 1:1 square image unless the ratio is explicitly '1:1'. Re-compose the shot to fit this new aspect ratio while keeping the full subject visible and well-framed.`);
    }
    rules.push(`**Identity Preservation:** You MUST preserve the identity, face, and body of the person(s) from the 'Character Reference Image(s)'. Do not change the person. The final image must be of the same person(s).`);
    rules.push(`**Shorthand Interpretation:** The 'Background Description' or 'General Instructions' may contain shorthand like "NV1 kết hợp NV2" (meaning "Character 1 combines with Character 2"). You must interpret this to mean you should generate a single image featuring the people from the specified reference images (NV1 and NV2) together in the described scene. If no such shorthand is used, and multiple character images are provided, assume the final image should be of the person from NV1, using the other images only as secondary references for style or features if needed.`);

    const rulesText = rules.map((rule, index) => `${index + 1}.  ${rule}`).join("\n");

    const mainInstruction = `Your primary task is to generate a photorealistic image. You will be given multiple Character Reference Images, each labeled (NV1, NV2, etc.).

**CRUCIAL RULES:**
${rulesText}

---
`;

    parts.push({ text: mainInstruction });

    // 1. Define the Character
    parts.push({ text: "--- 1. The Character (Preserve this person's identity) ---" });
    if (characterImages.length > 0) {
      characterImages.forEach((img, index) => {
        if (isValidUploadedFile(img)) {
          parts.push({ text: `Character Reference Image NV${index + 1}:` });
          parts.push({ inlineData: { mimeType: img.mimeType, data: getBase64(img.dataUrl) } });
        }
      });
    }
    if (config.characterDescription) {
      parts.push({ text: `Character Description: ${config.characterDescription}` });
    }

    // 2. Define the Style to Apply
    parts.push({ text: "--- 2. The Style (Apply this style to the character) ---" });
    if (sketchImages.length > 0) {
      sketchImages.forEach((img) => {
        if (isValidUploadedFile(img)) {
          parts.push({ text: "Style Reference Image (clothing, accessories, etc.):" });
          parts.push({ inlineData: { mimeType: img.mimeType, data: getBase64(img.dataUrl) } });
        }
      });
    }
    if (config.sketchDescription) {
      parts.push({ text: `Style Description: ${config.sketchDescription}` });
    }

    // 3. Define the Background
    parts.push({ text: "--- 3. The Background (Place the character in this setting) ---" });
    if (contextImage && isValidUploadedFile(contextImage)) {
      parts.push({ text: "Background Reference Image:" });
      parts.push({ inlineData: { mimeType: contextImage.mimeType, data: getBase64(contextImage.dataUrl) } });
    }
    if (config.contextDescription) {
      parts.push({ text: `Background Description: ${config.contextDescription}` });
    }

    // 4. Final Composition & Constraints
    let finalInstructions = `--- 4. Final Composition & Constraints ---\n`;
    finalInstructions += `\n**CRITICAL: The output image file format SHOULD be high-quality ${config.outputFormat}.**`;

    if (config.generalInstructions) {
      finalInstructions += `\nGeneral Instructions: ${config.generalInstructions}\n`;
    }
    finalInstructions += `\n---Positive Prompt---\n${config.positivePrompt}`;
    if (config.negativePrompt) {
      finalInstructions += `\n\n---Negative Prompt (Things to Avoid)---\n${config.negativePrompt}`;
    }
    parts.push({ text: finalInstructions });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: { parts },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData?.data) {
          const base64ImageBytes = part.inlineData.data;
          const mimeType = part.inlineData.mimeType ?? "image/png";
          res.json({ imageUrl: `data:${mimeType};base64,${base64ImageBytes}` });
          return;
        }
      }
    }

    const refusalText = response.text;
    if (refusalText) {
      throw new Error(`Image generation failed. The model responded with: ${refusalText}`);
    }
    if (response.promptFeedback?.blockReason) {
      throw new Error(`Request was blocked due to safety settings. Reason: ${response.promptFeedback.blockReason}`);
    }

    throw new Error("No image was generated by the model, and no specific reason was provided.");
  } catch (error) {
    console.error("Error generating image:", error);
    sendError(res, 500, `Failed to generate image: ${extractErrorMessage(error, "An unknown error occurred while generating the image.")}`);
  }
});

app.post("/api/gemini/post-process", async (req: Request, res: Response) => {
  try {
    const { originalImageUrl, preset, config } = req.body as {
      originalImageUrl?: string;
      preset?: Preset;
      config?: StudioConfig;
    };

    if (!originalImageUrl || typeof originalImageUrl !== "string" || !preset || !config) {
      sendError(res, 400, "Invalid post-processing request payload.");
      return;
    }

    const mimeType = extractMimeType(originalImageUrl);
    const ai = getAiClient();
    const parts: Part[] = [
      {
        inlineData: {
          mimeType,
          data: getBase64(originalImageUrl),
        },
      },
    ];

    let fullPrompt = `You are an expert art director. Re-style the provided image based on the following instructions. It is crucial to preserve the identity of the person in the image—do not change their face, body, or core characteristics. This is a re-styling, not a replacement.\n\n---Base Style---\n${config.positivePrompt}\n\n---Specific Art Direction---\n${preset.prompt}`;

    const negativePrompts = [config.negativePrompt, preset.negative_prompt].filter(Boolean).join(", ");
    if (negativePrompts) {
      fullPrompt += `\n\n---Things to Strictly Avoid---\n${negativePrompts}`;
    }

    parts.push({ text: fullPrompt });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: { parts },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData?.data) {
          const base64ImageBytes = part.inlineData.data;
          const outMimeType = part.inlineData.mimeType ?? "image/png";
          res.json({ imageUrl: `data:${outMimeType};base64,${base64ImageBytes}` });
          return;
        }
      }
    }

    const refusalText = response.text;
    if (refusalText) {
      throw new Error(`Post-processing failed. The model responded with: ${refusalText}`);
    }
    if (response.promptFeedback?.blockReason) {
      throw new Error(`Request was blocked during post-processing. Reason: ${response.promptFeedback.blockReason}`);
    }

    throw new Error("No image was generated from the model during post-processing.");
  } catch (error) {
    console.error("Error applying post-processing:", error);
    sendError(res, 500, `Failed to apply post-processing: ${extractErrorMessage(error, "An unknown error occurred during post-processing.")}`);
  }
});

app.post("/api/gemini/crop-portrait", async (req: Request, res: Response) => {
  try {
    const { originalImageUrl } = req.body as { originalImageUrl?: string };
    if (!originalImageUrl || typeof originalImageUrl !== "string") {
      sendError(res, 400, "Invalid image URL for portrait cropping.");
      return;
    }

    const mimeType = extractMimeType(originalImageUrl);
    const ai = getAiClient();
    const parts: Part[] = [
      {
        inlineData: {
          mimeType,
          data: getBase64(originalImageUrl),
        },
      },
    ];

    const cropPrompt = `Nhiệm vụ duy nhất của bạn là đóng vai trò là một biên tập viên ảnh và người chỉnh sửa ảnh chuyên nghiệp. Bạn phải sắp xếp lại bố cục và hiển thị hình ảnh được cung cấp thành một bức chân dung dọc siêu sắc nét, chất lượng 8K với tỷ lệ khung hình 3:4.

**HƯỚNG DẪN CỰC KỲ QUAN TRỌNG VÀ NGHIÊM NGẶT:**
1.  **KHUNG HÌNH CHÂN DUNG CẬN MẶT (HEADSHOT):**
    *   Bố cục PHẢI là 'chân dung cận mặt' (headshot hoặc đầu và vai trên).
    *   KHUÔN MẶT PHẢI LÀ YẾU TỐ CHỦ ĐẠO và chiếm **60-70% chiều dọc của khung hình**.
    *   Chỉ đóng khung người từ đỉnh đầu xuống VAI TRÊN hoặc ngang cổ.
    *   Giữ khoảng trống tối thiểu nhưng đủ trên đỉnh đầu.
    *   TUYỆT ĐỐI KHÔNG CẮT QUÁ SÂU, không cắt ngang trán hay cằm.
2.  **Tỷ lệ khung hình:** Tỷ lệ khung hình của hình ảnh cuối cùng PHẢI LÀ chính xác 3:4 (dọc).
3.  **Chất lượng & Độ phân giải:** Đầu ra phải là hình ảnh độ phân giải 8K cực kỳ chi tiết. Duy trì và nâng cao kết cấu da người thực với các lỗ chân lông, chi tiết siêu nhỏ và sợi vải mịn có thể nhìn thấy. Bảo toàn ánh sáng chân thực và độ rõ nét như ảnh chụp. Nhấn mạnh các chi tiết tự nhiên quanh mắt, môi và tóc mà không làm sắc nét quá mức.
4.  **Bảo toàn danh tính:** KHÔNG thay đổi người, khuôn mặt, biểu cảm, quần áo hoặc tư thế của họ. Hình ảnh cuối cùng phải là của cùng một người với cùng phong cách.
5.  **Không thay đổi phong cách:** KHÔNG thay đổi phông nền, ánh sáng hoặc phong cách nghệ thuật gốc. Đây CHỈ là nhiệm vụ CẮT, TÁI BỐ CỤC và NÂNG CAO CHẤT LƯỢNG.

**Những điều cần tránh tuyệt đối (NEGATIVE PROMPT TUYỆT ĐỐI):**
Làm mịn bằng AI, da nhựa, kết cấu sáp, bộ lọc hoạt hình, hiệu ứng HDR, các cạnh sắc nét quá mức, làm nổi bật giả, nhiễu kỹ thuật số, thay đổi danh tính hoặc đối xứng khuôn mặt, độ phân giải thấp, ảnh toàn thân, ảnh bán thân, ảnh ngang ngực (bust shot), ảnh ngang eo (waist-up), tỷ lệ khung hình không chính xác.`;

    parts.push({ text: cropPrompt });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: { parts },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData?.data) {
          const base64ImageBytes = part.inlineData.data;
          const outMimeType = part.inlineData.mimeType ?? "image/png";
          res.json({ imageUrl: `data:${outMimeType};base64,${base64ImageBytes}` });
          return;
        }
      }
    }

    const refusalText = response.text;
    if (refusalText) {
      throw new Error(`Portrait cropping failed. The model responded with: ${refusalText}`);
    }
    if (response.promptFeedback?.blockReason) {
      throw new Error(`Request was blocked during portrait cropping. Reason: ${response.promptFeedback.blockReason}`);
    }

    throw new Error("No image was generated from the model during portrait cropping.");
  } catch (error) {
    console.error("Error during portrait cropping:", error);
    sendError(res, 500, `Failed to crop portrait: ${extractErrorMessage(error, "An unknown error occurred during portrait cropping.")}`);
  }
});

app.post("/api/gemini/camera-angle", async (req: Request, res: Response) => {
  try {
    const { originalImageUrl, anglePrompt } = req.body as {
      originalImageUrl?: string;
      anglePrompt?: string;
    };

    if (!originalImageUrl || typeof originalImageUrl !== "string" || typeof anglePrompt !== "string") {
      sendError(res, 400, "Invalid camera angle request payload.");
      return;
    }

    const mimeType = extractMimeType(originalImageUrl);
    const ai = getAiClient();
    const parts: Part[] = [
      {
        inlineData: {
          mimeType,
          data: getBase64(originalImageUrl),
        },
      },
    ];

    const generalInstruction = `CRITICAL AI INSTRUCTION BLOCK:
Preserve the original image's character, pose, outfit, lighting, and background.
ONLY change the camera angle, perspective, and framing according to the following formula.
DO NOT generate new content, change the pose, or alter the original elements.
All changes are strictly limited to camera position, direction, and crop.`;

    const fullPrompt = `${generalInstruction}\n\n--- Specific Camera Angle Instruction ---\n${anglePrompt}`;
    parts.push({ text: fullPrompt });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: { parts },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData?.data) {
          const base64ImageBytes = part.inlineData.data;
          const outMimeType = part.inlineData.mimeType ?? "image/png";
          res.json({ imageUrl: `data:${outMimeType};base64,${base64ImageBytes}` });
          return;
        }
      }
    }

    const refusalText = response.text;
    if (refusalText) {
      throw new Error(`Applying camera angle failed. The model responded with: ${refusalText}`);
    }
    if (response.promptFeedback?.blockReason) {
      throw new Error(`Request was blocked while applying camera angle. Reason: ${response.promptFeedback.blockReason}`);
    }

    throw new Error("No image was generated from the model while applying camera angle.");
  } catch (error) {
    console.error("Error applying camera angle:", error);
    sendError(res, 500, `Failed to apply camera angle: ${extractErrorMessage(error, "An unknown error occurred during camera angle processing.")}`);
  }
});

app.post("/api/gemini/extract-item", async (req: Request, res: Response) => {
  try {
    const { file, description, style } = req.body as {
      file?: unknown;
      description?: string;
      style?: "Trải phẳng" | "Treo trên móc" | "Manocanh Vô hình";
    };

    if (!isValidUploadedFile(file)) {
      sendError(res, 400, "Invalid image file provided for item extraction.");
      return;
    }

    const ai = getAiClient();
    const imagePart: Part = {
      inlineData: {
        mimeType: file.mimeType,
        data: getBase64(file.dataUrl),
      },
    };

    let styleInstruction = "";
    switch (style) {
      case "Treo trên móc":
        styleInstruction = "Present the final item hanging naturally on a simple, modern clothes hanger against a clean, light gray studio background.";
        break;
      case "Manocanh Vô hình":
        styleInstruction = "Present the final item on an 'invisible' or 'ghost' mannequin, giving it a 3D shape as if worn by a person, but with the person completely removed. The background should be a clean, light gray studio.";
        break;
      case "Trải phẳng":
      default:
        styleInstruction = "Present the final item as a 'flat lay' photograph, neatly arranged on a clean, light gray studio background. It should look like it was photographed from directly above.";
        break;
    }

    const prompt = `You are an expert AI photo editor for e-commerce. Your task is to meticulously isolate a specific item from the provided image, remove the person/background, and reconstruct the item as a complete, professional product shot.

Item to Isolate: ${description || "Isolate the most prominent piece of clothing or the central object in the image."}

Output Style: ${styleInstruction}

**CRITICAL INSTRUCTION**: Reconstruct any parts of the item that were occluded in the original photo (e.g., the back of the collar, the area behind an arm). The final product must look whole and photorealistic, ready for an e-commerce website. Avoid any text, watermarks, or logos.

**Universal Photorealism Rules**:
- The final image must be indistinguishable from a high-resolution DSLR photograph.
- Fabric: Ensure fabric has authentic textures, seams, and natural wrinkles.
- Lighting & Shadows: Use realistic light sources. Shadows must be soft and fall naturally.
- Background: The background MUST be a clean, neutral, light gray studio background.
- Overall Realism: Add subtle imperfections for a natural feel.
- Negative Prompt (Strictly Avoid): distorted anatomy, unrealistic shadows, blurred edges, halo artifacts, over-smoothed textures, cartoonish, anime, CGI, 3d, fake, blurry, low quality, jpeg artifacts, ugly, duplicate, morbid.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: { parts: [imagePart, { text: prompt }] },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData?.data) {
          const base64ImageBytes = part.inlineData.data;
          const outMimeType = part.inlineData.mimeType ?? "image/png";
          res.json({ imageUrl: `data:${outMimeType};base64,${base64ImageBytes}` });
          return;
        }
      }
    }

    const refusalText = response.text;
    if (refusalText) {
      throw new Error(`Item extraction failed. The model responded with: ${refusalText}`);
    }
    if (response.promptFeedback?.blockReason) {
      throw new Error(`Request was blocked during item extraction. Reason: ${response.promptFeedback.blockReason}`);
    }

    throw new Error("No image was generated by the model for item extraction.");
  } catch (error) {
    console.error("Error extracting item:", error);
    sendError(res, 500, `Failed to extract item: ${extractErrorMessage(error, "An unknown error occurred during item extraction.")}`);
  }
});

app.post("/api/gemini/describe-context", async (req: Request, res: Response) => {
  try {
    const { file } = req.body as { file?: unknown };
    if (!isValidUploadedFile(file)) {
      sendError(res, 400, "Invalid image file provided for context description.");
      return;
    }

    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: file.mimeType,
              data: getBase64(file.dataUrl),
            },
          },
          {
            text: `Analyze this image in detail. Describe its background, setting, lighting, color palette, textures, and overall artistic style. Focus on the elements that would be needed to realistically reconstruct a part of the scene if an object were removed. Provide a concise but comprehensive description. For example: "A fine-art campaign set with a pastel green wall, organic curved tree branches, lush leaves, and colorful birds in soft natural light. The style is high-end editorial with a velvet texture rendering and cinematic balance."`,
          },
        ],
      },
    });

    const description = response.text;
    if (!description) {
      throw new Error("AI could not generate a description for the image.");
    }

    res.json({ description });
  } catch (error) {
    console.error("Error calling Gemini API for description:", error);
    sendError(res, 500, `Failed to analyze image with AI. ${extractErrorMessage(error, "An unknown error occurred.")}`);
  }
});

app.post("/api/gemini/inpaint", async (req: Request, res: Response) => {
  try {
    const { imageFile, prompt, maskDataUrl } = req.body as {
      imageFile?: unknown;
      prompt?: string;
      maskDataUrl?: string | null;
    };

    if (!isValidUploadedFile(imageFile) || typeof prompt !== "string") {
      sendError(res, 400, "Invalid inpainting request payload.");
      return;
    }

    const ai = getAiClient();
    const parts: Part[] = [
      {
        inlineData: {
          data: getBase64(imageFile.dataUrl),
          mimeType: imageFile.mimeType,
        },
      },
    ];

    if (maskDataUrl && typeof maskDataUrl === "string") {
      parts.push({
        inlineData: {
          data: getBase64(maskDataUrl),
          mimeType: "image/png",
        },
      });
    }

    parts.push({ text: prompt });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: { parts },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData?.data) {
          res.json({ imageUrl: `data:image/png;base64,${part.inlineData.data}` });
          return;
        }
      }
    }

    const refusalText = response.text;
    if (refusalText) {
      throw new Error(`Inpainting failed. The model responded with: ${refusalText}`);
    }
    if (response.promptFeedback?.blockReason) {
      throw new Error(`Request was blocked during inpainting. Reason: ${response.promptFeedback.blockReason}`);
    }

    throw new Error("AI did not return an image for inpainting.");
  } catch (error) {
    console.error("Error calling Gemini API for inpainting:", error);
    sendError(res, 500, `Failed to process image with AI. ${extractErrorMessage(error, "An unknown error occurred.")}`);
  }
});

app.post("/api/gemini/enhance", async (req: Request, res: Response) => {
  try {
    const { file, prompt } = req.body as {
      file?: unknown;
      prompt?: string;
    };

    if (!isValidUploadedFile(file) || typeof prompt !== "string") {
      sendError(res, 400, "Invalid enhancement request payload.");
      return;
    }

    const ai = getAiClient();
    const imagePart: Part = {
      inlineData: {
        mimeType: file.mimeType,
        data: getBase64(file.dataUrl),
      },
    };

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: { parts: [imagePart, { text: prompt }] },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData?.data) {
          const base64ImageBytes = part.inlineData.data;
          const outMimeType = part.inlineData.mimeType ?? "image/png";
          res.json({ imageUrl: `data:${outMimeType};base64,${base64ImageBytes}` });
          return;
        }
      }
    }

    const refusalText = response.text;
    if (refusalText) {
      throw new Error(`Image enhancement failed. The model responded with: ${refusalText}`);
    }
    if (response.promptFeedback?.blockReason) {
      throw new Error(`Request was blocked during image enhancement. Reason: ${response.promptFeedback.blockReason}`);
    }

    throw new Error("No image was generated by the model for image enhancement.");
  } catch (error) {
    console.error("Error enhancing image:", error);
    sendError(res, 500, `Failed to enhance image: ${extractErrorMessage(error, "An unknown error occurred during image enhancement.")}`);
  }
});

app.post("/api/gemini/edit", async (req: Request, res: Response) => {
  try {
    const { file, prompt, accessoryFiles, aspectRatio, dimensions } = req.body as {
      file?: unknown;
      prompt?: string;
      accessoryFiles?: unknown[];
      aspectRatio?: EditorAspectRatio;
      dimensions?: { width: number; height: number } | null;
    };

    if (!isValidUploadedFile(file) || typeof prompt !== "string" || !aspectRatio) {
      sendError(res, 400, "Invalid image edit request payload.");
      return;
    }

    const validAccessories = Array.isArray(accessoryFiles)
      ? accessoryFiles.filter(isValidUploadedFile)
      : [];

    const ai = getAiClient();
    const parts: Part[] = [];

    let aspectRatioInstruction = "";
    const imageConfig: Record<string, string> = {};

    if (aspectRatio === "Auto") {
      if (dimensions && typeof dimensions.width === "number" && typeof dimensions.height === "number") {
        aspectRatioInstruction = `CRITICAL RULE - PRESERVE FRAME: The output image MUST have the exact same dimensions and aspect ratio as the original image (${dimensions.width}px by ${dimensions.height}px). Do not crop, zoom, or alter the original framing in any way. This is the most important rule.`;
      } else {
        aspectRatioInstruction = `CRITICAL RULE - PRESERVE FRAME: The output image MUST have the exact same dimensions and aspect ratio as the original image. Do not crop, zoom, or alter the original framing in any way. This is the most important rule.`;
      }
    } else {
      imageConfig.aspectRatio = aspectRatio;
      aspectRatioInstruction = `
**CRITICAL OUTPUT RULE: ASPECT RATIO ${aspectRatio}**
You MUST convert the reference image to the aspect ratio ${aspectRatio}.
1.  **Canvas Expansion (Outpainting):** If the target aspect ratio is different from the original, EXTEND the background naturally to fill the new space. Match the original background's lighting, color, blur, noise, and texture.
2.  **Subject Preservation:** Do NOT scale, stretch, distort, or crop the main subject (character). Keep the character's face, outfit, pose, and expression exactly 100% identical to the original.
3.  **Lighting & Style:** Maintain the exact same lighting direction, temperature, and photographic style.
4.  **No New Objects:** Do not add random objects. Just expand the environment contextually.
The final image MUST be exactly ${aspectRatio}.`;
    }

    if (validAccessories.length === 0) {
      parts.push({
        inlineData: {
          mimeType: file.mimeType,
          data: getBase64(file.dataUrl),
        },
      });
      const finalPrompt = `${prompt}\n\n${aspectRatioInstruction}`;
      parts.push({ text: finalPrompt });
    } else {
      const tryOnPrompt = `You are an expert AI virtual try-on artist. Your primary task is to dress the person from the 'Reference Image' with the clothing from the 'Clothing/Accessory Image(s)'.

**--- ABSOLUTE CRITICAL RULES ---**
1.  **FRAME & ASPECT RATIO:** ${aspectRatioInstruction}
2.  **PRESERVE IDENTITY & POSE:** You MUST keep the person's face, body, identity, and pose exactly the same as in the 'Reference Image'. Do not change the person's appearance or how they are standing/sitting.
3.  **PRESERVE BACKGROUND:** You MUST keep the original background from the 'Reference Image'. Do NOT change the setting, lighting, or any objects in the background.

**--- TASK ---**
-   Seamlessly replace the clothing on the person in the 'Reference Image' with the item(s) from the 'Clothing/Accessory Image(s)'.
-   The new clothing must fit the person's body and pose naturally, adopting realistic wrinkles, shadows, and lighting that matches the original photo's environment.
-   Follow any additional user instructions provided in the 'General Instructions' text prompt.

---

**1. Reference Image (The Person, Frame, and Background to preserve):**`;

      parts.push({ text: tryOnPrompt });
      parts.push({
        inlineData: {
          mimeType: file.mimeType,
          data: getBase64(file.dataUrl),
        },
      });

      parts.push({ text: "\n--- 2. Clothing/Accessory Image(s) (Items to wear): ---" });
      validAccessories.forEach((accFile) => {
        parts.push({
          inlineData: {
            mimeType: accFile.mimeType,
            data: getBase64(accFile.dataUrl),
          },
        });
      });

      parts.push({
        text: `\n--- 3. General Instructions: ---\n${prompt || "Apply the clothing and accessories to the person naturally."}`,
      });
    }

    const attemptGenerate = async (model: string) => {
      return await ai.models.generateContent({
        model,
        contents: { parts },
        config: {
          responseModalities: [Modality.IMAGE],
          imageConfig: Object.keys(imageConfig).length > 0 ? imageConfig : undefined,
        },
      });
    };

    let response;
    try {
      response = await attemptGenerate("gemini-3-pro-image-preview");
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "";
      if (
        message.includes("403") ||
        message.includes("PERMISSION_DENIED") ||
        message.includes("404") ||
        message.includes("not found")
      ) {
        console.warn("Permission denied or model not found for gemini-3-pro-image-preview, falling back to gemini-2.5-flash-image");
        response = await attemptGenerate("gemini-2.5-flash-image");
      } else {
        throw error;
      }
    }

    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData?.data) {
          const base64ImageBytes = part.inlineData.data;
          const outMimeType = part.inlineData.mimeType ?? "image/png";
          res.json({ imageUrl: `data:${outMimeType};base64,${base64ImageBytes}` });
          return;
        }
      }
    }

    const refusalText = response.text;
    if (refusalText) {
      throw new Error(`Image editing failed. The model responded with: ${refusalText}`);
    }
    if (response.promptFeedback?.blockReason) {
      throw new Error(`Request was blocked during image editing. Reason: ${response.promptFeedback.blockReason}`);
    }

    throw new Error("No image was generated by the model for image editing.");
  } catch (error) {
    console.error("Error editing image with prompt:", error);
    sendError(res, 500, `Failed to edit image: ${extractErrorMessage(error, "An unknown error occurred during image editing.")}`);
  }
});

app.post("/api/gemini/hair-style", async (req: Request, res: Response) => {
  try {
    const {
      refImage,
      hairRefImage,
      hairPreset,
      hairColor,
      generalPrompt,
      toggles,
      intensity,
    } = req.body as {
      refImage?: unknown;
      hairRefImage?: unknown;
      hairPreset?: string;
      hairColor?: string;
      generalPrompt?: string;
      toggles?: HairStyleToggles;
      intensity?: number;
    };

    if (!isValidUploadedFile(refImage) || !toggles || typeof intensity !== "number") {
      sendError(res, 400, "Invalid hair styling request payload.");
      return;
    }

    const ai = getAiClient();
    const parts: Part[] = [];

    const systemPrompt = `You are an expert AI 'Hair Style' tool for the Beauty/Idol/Model industry. Your task is to replace the hairstyle on the female character in the reference photo.

**--- CRITICAL, NON-NEGOTIABLE RULES ---**
1.  **PRESERVE IDENTITY & POSE:** You MUST perfectly preserve the person's identity, face, expression, and pose from the 'Reference Image'. Do NOT change the person.
2.  **PRESERVE BACKGROUND & FRAME:** You MUST keep the original background, lighting, and environment. The final image MUST have the exact same aspect ratio and framing as the original. Do NOT crop, zoom, or alter the composition.
3.  **PHOTOREALISM:** The new hair must be hyper-realistic, with fine, individual strands, natural shine, and soft, believable edges where it meets the skin and background. It should perfectly match the original photo's lighting, color temperature, and grain. Avoid a "helmet" look at all costs.
`;
    parts.push({ text: systemPrompt });

    parts.push({ text: "\n--- 1. Reference Image (Preserve this person, pose, and background) ---" });
    parts.push({ inlineData: { mimeType: refImage.mimeType, data: getBase64(refImage.dataUrl) } });

    parts.push({ text: "\n--- 2. Hairstyle Source ---" });
    if (isValidUploadedFile(hairRefImage)) {
      parts.push({ text: "Apply the hairstyle from the following 'Hair Reference Image':" });
      parts.push({ inlineData: { mimeType: hairRefImage.mimeType, data: getBase64(hairRefImage.dataUrl) } });
    } else if (hairPreset) {
      parts.push({ text: `Apply the following preset hairstyle: ${hairPreset}.` });
    } else {
      throw new Error("You must provide either a hair reference image or select a preset hairstyle.");
    }

    let instructions = "\n--- 3. Detailed Styling Instructions ---";
    if (hairColor) {
      instructions += `\n- **Hair Color:** ${hairColor}.`;
    }
    if (generalPrompt) {
      instructions += `\n- **General Style Notes:** ${generalPrompt}.`;
    }

    instructions += `\n- **Refinements:**`;
    instructions += `\n  - **Background:** ${toggles.keepBackground ? "Keep the original background completely unchanged." : "A new, clean studio background can be generated if necessary."}`;
    if (toggles.cleanFlyaway) instructions += `\n  - Clean up excessive flyaway hairs for a neater look.`;
    if (toggles.boostHairGloss) instructions += `\n  - Add a healthy, natural-looking gloss and shine to the hair.`;
    if (toggles.softEdgeBlend) instructions += `\n  - Ensure the hairline and edges are soft and blend seamlessly.`;
    if (toggles.whiteBalanceMatch) instructions += `\n  - It is critical that the color temperature and white balance of the new hair perfectly match the original photo's lighting.`;

    let intensityDesc = "moderate";
    if (intensity < 0.33) intensityDesc = "subtle and natural";
    else if (intensity > 0.66) intensityDesc = "complete and dramatic";
    instructions += `\n- **Change Intensity:** The hairstyle change should be ${intensityDesc}.`;

    parts.push({ text: instructions });

    const negativePrompt = `\n--- 4. Things to Strictly Avoid (Negative Prompt) ---
face warp, identity change, different person, double face, helmet hair, harsh edge, plastic skin, blur skin, eyebrow duplication, ear duplication, light mismatch, color banding, watermark, text overlay, artifacts, hair intersect accessories, wrong occlusion, changing the background unless specifically asked, changing the pose, cropping the image, changing aspect ratio.`;
    parts.push({ text: negativePrompt });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: { parts },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData?.data) {
          const base64ImageBytes = part.inlineData.data;
          const outMimeType = part.inlineData.mimeType ?? "image/png";
          res.json({ imageUrl: `data:${outMimeType};base64,${base64ImageBytes}` });
          return;
        }
      }
    }

    const refusalText = response.text;
    if (refusalText) {
      throw new Error(`Hair styling failed. The model responded with: ${refusalText}`);
    }
    if (response.promptFeedback?.blockReason) {
      throw new Error(`Request was blocked during hair styling. Reason: ${response.promptFeedback.blockReason}`);
    }

    throw new Error("No image was generated by the model for hair styling.");
  } catch (error) {
    console.error("Error changing hair style:", error);
    sendError(res, 500, `Failed to change hair style: ${extractErrorMessage(error, "An unknown error occurred during hair styling.")}`);
  }
});

app.use("/api/{*splat}", (_req: Request, res: Response) => {
  sendError(res, 404, "API route not found.");
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("/{*splat}", (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
