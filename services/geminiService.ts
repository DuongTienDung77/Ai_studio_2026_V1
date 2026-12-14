
import { GoogleGenAI, Modality, Part } from "@google/genai";
import type { StudioConfig, UploadedFile, Preset, EditorAspectRatio, HairStyleToggles } from '../types';

// REMOVED: No global API_KEY check or GoogleGenAI instance here.
// API key will be passed to each function and GoogleGenAI instantiated locally.

const getBase64 = (dataUrl: string) => dataUrl.split(',')[1];

const getImageDimensions = (dataUrl: string): Promise<{ width: number; height: number }> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      resolve({ width: img.width, height: img.height });
    };
    img.onerror = (err) => {
      reject(new Error("Could not load image to determine dimensions."));
    };
    img.src = dataUrl;
  });
};

export async function analyzeImage(apiKey: string, file: UploadedFile): Promise<string> {
  try {
    const ai = new GoogleGenAI({ apiKey }); // Instantiate here
    const analyzePrompt = `You are an expert image analyst for a creative studio. Your task is to provide a structured analysis.
1.  **Categorize the primary clothing subject.** Choose ONLY ONE from this list: [Lingerie/Underwear, Swimwear, Activewear, Formalwear, Casualwear, Outerwear, Accessory, Other].
2.  **Provide a detailed description.** Describe the image's content, composition, style, subject, and environment.

**Format your response STRICTLY as follows:**
CATEGORY: [Your Classification]
DESCRIPTION: [Your Detailed Description]`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          { text: analyzePrompt },
          { inlineData: { mimeType: file.mimeType, data: getBase64(file.dataUrl) } },
        ],
      },
    });
    return response.text;
  } catch (error) {
    console.error("Error analyzing image:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to analyze image: ${error.message}`);
    }
    throw new Error("An unknown error occurred while analyzing the image.");
  }
}

export async function generateImage(
  apiKey: string, // Added API key parameter
  config: StudioConfig,
  images: {
    characterImages: UploadedFile[];
    sketchImages: UploadedFile[];
    contextImage: UploadedFile | null;
  }
): Promise<string> {
  try {
    const ai = new GoogleGenAI({ apiKey }); // Instantiate here
    const parts: Part[] = [];

    const rules = [];
    if (config.aspectRatio !== 'Auto') {
        rules.push(`**ASPECT RATIO:** The final output image's aspect ratio MUST BE exactly ${config.aspectRatio}. This is a critical command. Do not generate a 1:1 square image unless the ratio is explicitly '1:1'. Re-compose the shot to fit this new aspect ratio while keeping the full subject visible and well-framed.`);
    }
    rules.push(`**Identity Preservation:** You MUST preserve the identity, face, and body of the person(s) from the 'Character Reference Image(s)'. Do not change the person. The final image must be of the same person(s).`);
    rules.push(`**Shorthand Interpretation:** The 'Background Description' or 'General Instructions' may contain shorthand like "NV1 kết hợp NV2" (meaning "Character 1 combines with Character 2"). You must interpret this to mean you should generate a single image featuring the people from the specified reference images (NV1 and NV2) together in the described scene. If no such shorthand is used, and multiple character images are provided, assume the final image should be of the person from NV1, using the other images only as secondary references for style or features if needed.`);

    const rulesText = rules.map((rule, index) => `${index + 1}.  ${rule}`).join('\n');

    const mainInstruction = `Your primary task is to generate a photorealistic image. You will be given multiple Character Reference Images, each labeled (NV1, NV2, etc.).

**CRUCIAL RULES:**
${rulesText}

---
`;

    parts.push({ text: mainInstruction });

    // 1. Define the Character
    parts.push({ text: "--- 1. The Character (Preserve this person's identity) ---" });
    if (images.characterImages.length > 0) {
        images.characterImages.forEach((img, index) => {
            parts.push({ text: `Character Reference Image NV${index + 1}:` });
            parts.push({ inlineData: { mimeType: img.mimeType, data: getBase64(img.dataUrl) } });
        });
    }
    if (config.characterDescription) {
        parts.push({ text: `Character Description: ${config.characterDescription}` });
    }

    // 2. Define the Style to Apply
    parts.push({ text: "--- 2. The Style (Apply this style to the character) ---" });
    if (images.sketchImages.length > 0) {
        images.sketchImages.forEach(img => {
            parts.push({ text: "Style Reference Image (clothing, accessories, etc.):" });
            parts.push({ inlineData: { mimeType: img.mimeType, data: getBase64(img.dataUrl) } });
        });
    }
    if (config.sketchDescription) {
        parts.push({ text: `Style Description: ${config.sketchDescription}` });
    }

    // 3. Define the Background
    parts.push({ text: "--- 3. The Background (Place the character in this setting) ---" });
    if (images.contextImage) {
        parts.push({ text: "Background Reference Image:" });
        parts.push({ inlineData: { mimeType: images.contextImage.mimeType, data: getBase64(images.contextImage.dataUrl) } });
    }
    if (config.contextDescription) {
        parts.push({ text: `Background Description: ${config.contextDescription}` });
    }

    // 4. Final Composition & Constraints
    let finalInstructions = `--- 4. Final Composition & Constraints ---\n`;
    // Aspect ratio instruction is now in the main prompt. Only output format is needed here.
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
      model: 'gemini-2.5-flash-image',
      contents: { parts },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const base64ImageBytes: string = part.inlineData.data;
          const mimeType = part.inlineData.mimeType;
          return `data:${mimeType};base64,${base64ImageBytes}`;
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
    if (error instanceof Error) {
        throw new Error(`Failed to generate image: ${error.message}`);
    }
    throw new Error("An unknown error occurred while generating the image.");
  }
}

export async function applyPostProcessing(
    apiKey: string, // Added API key parameter
    originalImageUrl: string,
    preset: Preset,
    config: StudioConfig
  ): Promise<string> {
    try {
      const ai = new GoogleGenAI({ apiKey }); // Instantiate here
      const parts: Part[] = [];
      
      const mimeType = originalImageUrl.split(';')[0].split(':')[1];
      if (!mimeType) {
        throw new Error("Could not determine MIME type from image data URL.");
      }
      
      parts.push({
        inlineData: {
          mimeType: mimeType,
          data: getBase64(originalImageUrl),
        },
      });
      
      let fullPrompt = `You are an expert art director. Re-style the provided image based on the following instructions. It is crucial to preserve the identity of the person in the image—do not change their face, body, or core characteristics. This is a re-styling, not a replacement.\n\n---Base Style---\n${config.positivePrompt}\n\n---Specific Art Direction---\n${preset.prompt}`;
      
      const negativePrompts = [config.negativePrompt, preset.negative_prompt].filter(Boolean).join(', ');

      if (negativePrompts) {
          fullPrompt += `\n\n---Things to Strictly Avoid---\n${negativePrompts}`;
      }

      parts.push({ text: fullPrompt });
  
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts },
        config: {
          responseModalities: [Modality.IMAGE],
        },
      });
  
      if (response.candidates?.[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            const base64ImageBytes: string = part.inlineData.data;
            const mimeType = part.inlineData.mimeType;
            return `data:${mimeType};base64,${base64ImageBytes}`;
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
        if (error instanceof Error) {
            throw new Error(`Failed to apply post-processing: ${error.message}`);
        }
        throw new Error("An unknown error occurred during post-processing.");
    }
}

export async function cropPortrait(
    apiKey: string, // Added API key parameter
    originalImageUrl: string,
  ): Promise<string> {
    try {
      const ai = new GoogleGenAI({ apiKey }); // Instantiate here
      const parts: Part[] = [];
      
      const mimeType = originalImageUrl.split(';')[0].split(':')[1];
      if (!mimeType) {
        throw new Error("Could not determine MIME type from image data URL.");
      }
      
      parts.push({
        inlineData: {
          mimeType: mimeType,
          data: getBase64(originalImageUrl),
        },
      });
      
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
        model: 'gemini-2.5-flash-image',
        contents: { parts },
        config: {
          responseModalities: [Modality.IMAGE],
        },
      });
  
      if (response.candidates?.[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            const base64ImageBytes: string = part.inlineData.data;
            const mimeType = part.inlineData.mimeType;
            return `data:${mimeType};base64,${base64ImageBytes}`;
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
        if (error instanceof Error) {
            throw new Error(`Failed to crop portrait: ${error.message}`);
        }
        throw new Error("An unknown error occurred during portrait cropping.");
    }
}

export async function applyCameraAngle(
  apiKey: string, // Added API key parameter
  originalImageUrl: string,
  anglePrompt: string
): Promise<string> {
  try {
    const ai = new GoogleGenAI({ apiKey }); // Instantiate here
    const parts: Part[] = [];
    
    const mimeType = originalImageUrl.split(';')[0].split(':')[1];
    if (!mimeType) {
      throw new Error("Could not determine MIME type from image data URL.");
    }
    
    parts.push({
      inlineData: {
        mimeType: mimeType,
        data: getBase64(originalImageUrl),
      },
    });
    
    const generalInstruction = `CRITICAL AI INSTRUCTION BLOCK:
Preserve the original image's character, pose, outfit, lighting, and background.
ONLY change the camera angle, perspective, and framing according to the following formula.
DO NOT generate new content, change the pose, or alter the original elements.
All changes are strictly limited to camera position, direction, and crop.`;

    const fullPrompt = `${generalInstruction}\n\n--- Specific Camera Angle Instruction ---\n${anglePrompt}`;
    
    parts.push({ text: fullPrompt });

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { parts },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const base64ImageBytes: string = part.inlineData.data;
          const mimeType = part.inlineData.mimeType;
          return `data:${mimeType};base64,${base64ImageBytes}`;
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
      if (error instanceof Error) {
          throw new Error(`Failed to apply camera angle: ${error.message}`);
      }
      throw new Error("An unknown error occurred during camera angle processing.");
  }
}

export async function extractItem(
  apiKey: string, // Added API key parameter
  file: UploadedFile,
  description: string,
  style: 'Trải phẳng' | 'Treo trên móc' | 'Manocanh Vô hình'
): Promise<string> {
  try {
    const ai = new GoogleGenAI({ apiKey }); // Instantiate here
    const imagePart: Part = {
      inlineData: {
        mimeType: file.mimeType,
        data: getBase64(file.dataUrl),
      },
    };

    let styleInstruction = '';
    switch (style) {
      case 'Treo trên móc':
        styleInstruction = "Present the final item hanging naturally on a simple, modern clothes hanger against a clean, light gray studio background.";
        break;
      case 'Manocanh Vô hình':
        styleInstruction = "Present the final item on an 'invisible' or 'ghost' mannequin, giving it a 3D shape as if worn by a person, but with the person completely removed. The background should be a clean, light gray studio.";
        break;
      case 'Trải phẳng':
      default:
        styleInstruction = "Present the final item as a 'flat lay' photograph, neatly arranged on a clean, light gray studio background. It should look like it was photographed from directly above.";
        break;
    }

    const prompt = `You are an expert AI photo editor for e-commerce. Your task is to meticulously isolate a specific item from the provided image, remove the person/background, and reconstruct the item as a complete, professional product shot.

Item to Isolate: ${description || 'Isolate the most prominent piece of clothing or the central object in the image.'}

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
      model: 'gemini-2.5-flash-image',
      contents: { parts: [imagePart, { text: prompt }] },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const base64ImageBytes: string = part.inlineData.data;
          const mimeType = part.inlineData.mimeType;
          return `data:${mimeType};base64,${base64ImageBytes}`;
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
    if (error instanceof Error) {
      throw new Error(`Failed to extract item: ${error.message}`);
    }
    throw new Error("An unknown error occurred during item extraction.");
  }
}

export async function describeImageContext(apiKey: string, file: UploadedFile): Promise<string> {
    try {
        const ai = new GoogleGenAI({ apiKey }); // Instantiate here
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: {
                parts: [
                    {
                        inlineData: {
                            mimeType: file.mimeType,
                            data: getBase64(file.dataUrl),
                        },
                    },
                    {
                        text: `Analyze this image in detail. Describe its background, setting, lighting, color palette, textures, and overall artistic style. Focus on the elements that would be needed to realistically reconstruct a part of the scene if an object were removed. Provide a concise but comprehensive description. For example: "A fine-art campaign set with a pastel green wall, organic curved tree branches, lush leaves, and colorful birds in soft natural light. The style is high-end editorial with a velvet texture rendering and cinematic balance."`
                    }
                ]
            },
        });
        const description = response.text;
        if (!description) {
            throw new Error("AI could not generate a description for the image.");
        }
        return description;
    } catch(error) {
        console.error("Error calling Gemini API for description:", error);
        if (error instanceof Error) {
            throw new Error(`Failed to analyze image with AI. ${error.message}`);
        }
        throw new Error("Failed to analyze image with AI. An unknown error occurred.");
    }
}

export async function processInpainting(
    apiKey: string, // Added API key parameter
    imageFile: UploadedFile,
    prompt: string,
    maskDataUrl: string | null
): Promise<string> {
    try {
        const ai = new GoogleGenAI({ apiKey }); // Instantiate here
        const parts: Part[] = [
            {
                inlineData: {
                    data: getBase64(imageFile.dataUrl),
                    mimeType: imageFile.mimeType,
                },
            },
        ];

        if (maskDataUrl) {
            parts.push({
                inlineData: {
                    data: getBase64(maskDataUrl),
                    mimeType: 'image/png',
                },
            });
        }

        parts.push({ text: prompt });

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: { parts },
            config: {
                responseModalities: [Modality.IMAGE],
            },
        });

        if (response.candidates?.[0]?.content?.parts) {
            for (const part of response.candidates[0].content.parts) {
                if (part.inlineData?.data) {
                    return `data:image/png;base64,${part.inlineData.data}`;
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
        if (error instanceof Error) {
            throw new Error(`Failed to process image with AI. ${error.message}`);
        }
        throw new Error("Failed to process image with AI. An unknown error occurred.");
    }
}

export async function enhanceImage(
    apiKey: string, // Added API key parameter
    file: UploadedFile,
    prompt: string,
  ): Promise<string> {
    try {
      const ai = new GoogleGenAI({ apiKey }); // Instantiate here
      const imagePart: Part = {
        inlineData: {
          mimeType: file.mimeType,
          data: getBase64(file.dataUrl),
        },
      };
      
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts: [imagePart, { text: prompt }] },
        config: {
          responseModalities: [Modality.IMAGE],
        },
      });
  
      if (response.candidates?.[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            const base64ImageBytes: string = part.inlineData.data;
            const mimeType = part.inlineData.mimeType;
            return `data:${mimeType};base64,${base64ImageBytes}`;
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
      if (error instanceof Error) {
        throw new Error(`Failed to enhance image: ${error.message}`);
      }
      throw new Error("An unknown error occurred during image enhancement.");
    }
  }

export async function editImageWithPrompt(
    apiKey: string, // Added API key parameter
    file: UploadedFile,
    prompt: string,
    accessoryFiles: UploadedFile[],
    aspectRatio: EditorAspectRatio
  ): Promise<string> {
    try {
      const ai = new GoogleGenAI({ apiKey }); // Instantiate here
      const parts: Part[] = [];

      let aspectRatioInstruction = '';
      let imageConfig: any = {};

      if (aspectRatio === 'Auto') {
          const dimensions = await getImageDimensions(file.dataUrl);
          aspectRatioInstruction = `CRITICAL RULE - PRESERVE FRAME: The output image MUST have the exact same dimensions and aspect ratio as the original image (${dimensions.width}px by ${dimensions.height}px). Do not crop, zoom, or alter the original framing in any way. This is the most important rule.`;
      } else {
          // Use the Nano Banana Pro model capability to handle aspect ratio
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

      if (accessoryFiles.length === 0) {
        // Simple text-based edit
        parts.push({
          inlineData: {
            mimeType: file.mimeType,
            data: getBase64(file.dataUrl),
          },
        });
        const finalPrompt = `${prompt}\n\n${aspectRatioInstruction}`;
        parts.push({ text: finalPrompt });

      } else {
        // Virtual try-on task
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
        accessoryFiles.forEach(accFile => {
          parts.push({
            inlineData: {
              mimeType: accFile.mimeType,
              data: getBase64(accFile.dataUrl),
            },
          });
        });

        parts.push({ text: `\n--- 3. General Instructions: ---\n${prompt || 'Apply the clothing and accessories to the person naturally.'}` });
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
        // Try using gemini-3-pro-image-preview first for higher quality
        response = await attemptGenerate('gemini-3-pro-image-preview');
      } catch (error: any) {
         // Fallback to gemini-2.5-flash-image if permission denied (403) or not found (404)
         if (error.message?.includes('403') || error.message?.includes('PERMISSION_DENIED') || error.message?.includes('404') || error.message?.includes('not found')) {
             console.warn('Permission denied or model not found for gemini-3-pro-image-preview, falling back to gemini-2.5-flash-image');
             response = await attemptGenerate('gemini-2.5-flash-image');
         } else {
             throw error;
         }
      }
  
      if (response.candidates?.[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            const base64ImageBytes: string = part.inlineData.data;
            const mimeType = part.inlineData.mimeType;
            return `data:${mimeType};base64,${base64ImageBytes}`;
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
      if (error instanceof Error) {
        throw new Error(`Failed to edit image: ${error.message}`);
      }
      throw new Error("An unknown error occurred during image editing.");
    }
}

export async function changeHairStyle(
  apiKey: string, // Added API key parameter
  refImage: UploadedFile,
  hairRefImage: UploadedFile | null,
  hairPreset: string,
  hairColor: string,
  generalPrompt: string,
  toggles: HairStyleToggles,
  intensity: number,
): Promise<string> {
  try {
    const ai = new GoogleGenAI({ apiKey }); // Instantiate here
    const parts: Part[] = [];

    // System Prompt
    const systemPrompt = `You are an expert AI 'Hair Style' tool for the Beauty/Idol/Model industry. Your task is to replace the hairstyle on the female character in the reference photo.

**--- CRITICAL, NON-NEGOTIABLE RULES ---**
1.  **PRESERVE IDENTITY & POSE:** You MUST perfectly preserve the person's identity, face, expression, and pose from the 'Reference Image'. Do NOT change the person.
2.  **PRESERVE BACKGROUND & FRAME:** You MUST keep the original background, lighting, and environment. The final image MUST have the exact same aspect ratio and framing as the original. Do NOT crop, zoom, or alter the composition.
3.  **PHOTOREALISM:** The new hair must be hyper-realistic, with fine, individual strands, natural shine, and soft, believable edges where it meets the skin and background. It should perfectly match the original photo's lighting, color temperature, and grain. Avoid a "helmet" look at all costs.
`;
    parts.push({ text: systemPrompt });
    
    // 1. Reference Image (The person)
    parts.push({ text: "\n--- 1. Reference Image (Preserve this person, pose, and background) ---" });
    parts.push({ inlineData: { mimeType: refImage.mimeType, data: getBase64(refImage.dataUrl) } });

    // 2. Hair Style Source
    parts.push({ text: "\n--- 2. Hairstyle Source ---" });
    if (hairRefImage) {
        parts.push({ text: "Apply the hairstyle from the following 'Hair Reference Image':" });
        parts.push({ inlineData: { mimeType: hairRefImage.mimeType, data: getBase64(hairRefImage.dataUrl) } });
    } else if (hairPreset) {
        parts.push({ text: `Apply the following preset hairstyle: ${hairPreset}.` });
    } else {
        throw new Error("You must provide either a hair reference image or select a preset hairstyle.");
    }

    // 3. Detailed Instructions
    let instructions = "\n--- 3. Detailed Styling Instructions ---";
    if (hairColor) {
        instructions += `\n- **Hair Color:** ${hairColor}.`;
    }
    if (generalPrompt) {
        instructions += `\n- **General Style Notes:** ${generalPrompt}.`;
    }

    // Toggles
    instructions += `\n- **Refinements:**`;
    instructions += `\n  - **Background:** ${toggles.keepBackground ? 'Keep the original background completely unchanged.' : 'A new, clean studio background can be generated if necessary.'}`;
    if (toggles.cleanFlyaway) instructions += `\n  - Clean up excessive flyaway hairs for a neater look.`;
    if (toggles.boostHairGloss) instructions += `\n  - Add a healthy, natural-looking gloss and shine to the hair.`;
    if (toggles.softEdgeBlend) instructions += `\n  - Ensure the hairline and edges are soft and blend seamlessly.`;
    if (toggles.whiteBalanceMatch) instructions += `\n  - It is critical that the color temperature and white balance of the new hair perfectly match the original photo's lighting.`;

    // Intensity mapping
    let intensityDesc = "moderate";
    if (intensity < 0.33) intensityDesc = "subtle and natural";
    else if (intensity > 0.66) intensityDesc = "complete and dramatic";
    instructions += `\n- **Change Intensity:** The hairstyle change should be ${intensityDesc}.`;
    
    parts.push({ text: instructions });

    // Negative Prompt
    const negativePrompt = `\n--- 4. Things to Strictly Avoid (Negative Prompt) ---
face warp, identity change, different person, double face, helmet hair, harsh edge, plastic skin, blur skin, eyebrow duplication, ear duplication, light mismatch, color banding, watermark, text overlay, artifacts, hair intersect accessories, wrong occlusion, changing the background unless specifically asked, changing the pose, cropping the image, changing aspect ratio.`;
    parts.push({ text: negativePrompt });

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts },
        config: {
            responseModalities: [Modality.IMAGE],
        },
    });

    if (response.candidates?.[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                const base64ImageBytes: string = part.inlineData.data;
                const mimeType = part.inlineData.mimeType;
                return `data:${mimeType};base64,${base64ImageBytes}`;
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
    if (error instanceof Error) {
      throw new Error(`Failed to change hair style: ${error.message}`);
    }
    throw new Error("An unknown error occurred during hair styling.");
  }
}
