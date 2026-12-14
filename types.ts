
export type AspectRatio = "Auto" | "9:16" | "16:9" | "3:4" | "4:3" | "1:1";
export type OutputFormat = "PNG" | "JPG" | "WEBP";
// FIX: Updated Quality type to include "2K" and "4K" resolutions.
export type Quality = "2K" | "DCI 4K" | "4K" | "8K" | "10K";
export type EditorAspectRatio = "Auto" | "1:1" | "3:4" | "4:3" | "9:16" | "16:9";

export interface StudioConfig {
  characterDescription: string;
  lockDna: boolean;
  sketchDescription: string;
  contextDescription: string;
  generalInstructions: string;
  aspectRatio: AspectRatio;
  outputFormat: OutputFormat;
  quality: Quality;
  positivePrompt: string;
  negativePrompt: string;
  showGoldenBorder: boolean; // Added for golden border feature
  outputWidth?: number; // Added to store the target output width
  outputHeight?: number; // Added to store the target output height
}

export type UploadedFile = {
  name: string;
  dataUrl: string;
  mimeType: string;
};

export interface Preset {
  name: string;
  prompt: string;
  negative_prompt: string;
  id?: string; // Temporarily added for concept mapping convenience
}

export interface Concept {
  concept_name: string;
  category: string;
  core_DNA: {
    theme: string;
    tone: string;
    lighting: string;
    camera: string;
    detail_level: string;
  };
  presets: Preset[];
  modules: {
    environment_kits: string[];
    accessory_kits: string[];
    pose_hair_kits: string[];
  };
  prompt_snippets: {
    [key: string]: string;
  };
}

export interface CameraAngle {
  name: string;
  prompt: string;
}

export interface HairStyleToggles {
  keepBackground: boolean;
  cleanFlyaway: boolean;
  boostHairGloss: boolean;
  whiteBalanceMatch: boolean;
  softEdgeBlend: boolean;
}

// FIX: Define and export the CameraLens interface.
export interface CameraLens {
  brand: string;
  name: string;
  prompt: string;
}