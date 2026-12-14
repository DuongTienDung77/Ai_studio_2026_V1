import type { Concept } from '../types';

export const IMAGE_PROCESSING_CONCEPT: Concept = {
  "concept_name": "Xử lý & Nâng Cấp Ảnh",
  "category": "Photorealistic Upscaling & Finishing",
  "core_DNA": {
    "theme": "Photorealistic enhancement, texture preservation",
    "tone": "Natural, cinematic, true-to-life",
    "lighting": "Preserve original lighting, avoid HDR",
    "camera": "Upscale with prime lens profile (e.g., 85mm f/1.8)",
    "detail_level": "Micro-detail fidelity, visible pores, fabric weave"
  },
  "presets": [
    {
      "name": "Upscale Siêu Thực 8K",
      "prompt": "Ultra detailed 8K (8192x12288) upscale of the original image, maintaining real human skin texture with visible pores, micro hair, fine fabric fibers, and natural color tones. Preserve authentic lighting, cinematic contrast, and photorealistic clarity. Emphasize natural micro-details around eyes, lips, and hair without over-sharpening. Render as true photographic realism, filmic quality, simulating an 85mm f/1.8 lens.",
      "negative_prompt": "AI smoothing, plastic skin, wax texture, cartoon filter, HDR bloom, oversharp edges, fake highlights, overexposed whites, digital noise, changing facial identity or symmetry, low resolution."
    },
    {
      "name": "Upscale Siêu Thực 4K (Nhanh)",
      "prompt": "High-quality 4K (DCI 2160x4096) upscale of the original image. Focus on speed while maintaining real human skin texture with visible pores, fine fabric fibers, and natural color tones. Preserve authentic lighting and photorealistic clarity without over-sharpening. Render as true photographic realism.",
      "negative_prompt": "AI smoothing, plastic skin, wax texture, cartoon filter, HDR bloom, oversharp edges, fake highlights, digital noise, changing facial identity, blurry."
    },
    {
      "name": "Upscale RAW Filmic (Cổ điển)",
      "prompt": "Upscale the original image with a RAW, filmic quality. Preserve and enhance natural film grain (subtle, not digital noise). Maintain authentic skin texture and micro-details. Apply a soft cinematic contrast curve and color grade reminiscent of classic film stock (e.g., Kodak Portra). The result should feel like a high-resolution scan from a vintage film camera.",
      "negative_prompt": "AI smoothing, plastic skin, digital noise, HDR effect, overly sharp, modern digital look, cartoon filter, wax texture."
    }
  ],
  "modules": {
    "environment_kits": [],
    "accessory_kits": [],
    "pose_hair_kits": []
  },
  "prompt_snippets": {}
};
