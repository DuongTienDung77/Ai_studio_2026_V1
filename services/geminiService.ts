import type { StudioConfig, UploadedFile, Preset, EditorAspectRatio, HairStyleToggles } from '../types';

const getImageDimensions = (dataUrl: string): Promise<{ width: number; height: number }> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      resolve({ width: img.width, height: img.height });
    };
    img.onerror = () => {
      reject(new Error("Could not load image to determine dimensions."));
    };
    img.src = dataUrl;
  });
};

async function postToApi<T>(endpoint: string, payload: unknown): Promise<T> {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(typeof data?.error === 'string' ? data.error : `Request failed with status ${response.status}`);
  }
  return data as T;
}

export async function analyzeImage(file: UploadedFile): Promise<string> {
  const data = await postToApi<{ text: string }>('/api/gemini/analyze', { file });
  return data.text;
}

export async function generateImage(
  config: StudioConfig,
  images: {
    characterImages: UploadedFile[];
    sketchImages: UploadedFile[];
    contextImage: UploadedFile | null;
  }
): Promise<string> {
  const data = await postToApi<{ imageUrl: string }>('/api/gemini/generate', { config, images });
  return data.imageUrl;
}

export async function applyPostProcessing(
  originalImageUrl: string,
  preset: Preset,
  config: StudioConfig
): Promise<string> {
  const data = await postToApi<{ imageUrl: string }>('/api/gemini/post-process', {
    originalImageUrl,
    preset,
    config,
  });
  return data.imageUrl;
}

export async function cropPortrait(originalImageUrl: string): Promise<string> {
  const data = await postToApi<{ imageUrl: string }>('/api/gemini/crop-portrait', {
    originalImageUrl,
  });
  return data.imageUrl;
}

export async function applyCameraAngle(
  originalImageUrl: string,
  anglePrompt: string
): Promise<string> {
  const data = await postToApi<{ imageUrl: string }>('/api/gemini/camera-angle', {
    originalImageUrl,
    anglePrompt,
  });
  return data.imageUrl;
}

export async function extractItem(
  file: UploadedFile,
  description: string,
  style: 'Trải phẳng' | 'Treo trên móc' | 'Manocanh Vô hình'
): Promise<string> {
  const data = await postToApi<{ imageUrl: string }>('/api/gemini/extract-item', {
    file,
    description,
    style,
  });
  return data.imageUrl;
}

export async function describeImageContext(file: UploadedFile): Promise<string> {
  const data = await postToApi<{ description: string }>('/api/gemini/describe-context', { file });
  return data.description;
}

export async function processInpainting(
  imageFile: UploadedFile,
  prompt: string,
  maskDataUrl: string | null
): Promise<string> {
  const data = await postToApi<{ imageUrl: string }>('/api/gemini/inpaint', {
    imageFile,
    prompt,
    maskDataUrl,
  });
  return data.imageUrl;
}

export async function enhanceImage(file: UploadedFile, prompt: string): Promise<string> {
  const data = await postToApi<{ imageUrl: string }>('/api/gemini/enhance', { file, prompt });
  return data.imageUrl;
}

export async function editImageWithPrompt(
  file: UploadedFile,
  prompt: string,
  accessoryFiles: UploadedFile[],
  aspectRatio: EditorAspectRatio
): Promise<string> {
  const dimensions = aspectRatio === 'Auto' ? await getImageDimensions(file.dataUrl) : null;
  const data = await postToApi<{ imageUrl: string }>('/api/gemini/edit', {
    file,
    prompt,
    accessoryFiles,
    aspectRatio,
    dimensions,
  });
  return data.imageUrl;
}

export async function changeHairStyle(
  refImage: UploadedFile,
  hairRefImage: UploadedFile | null,
  hairPreset: string,
  hairColor: string,
  generalPrompt: string,
  toggles: HairStyleToggles,
  intensity: number
): Promise<string> {
  const data = await postToApi<{ imageUrl: string }>('/api/gemini/hair-style', {
    refImage,
    hairRefImage,
    hairPreset,
    hairColor,
    generalPrompt,
    toggles,
    intensity,
  });
  return data.imageUrl;
}
