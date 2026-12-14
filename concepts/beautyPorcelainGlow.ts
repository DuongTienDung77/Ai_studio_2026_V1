
import type { Concept } from '../types';

const beautyPorcelainGlowNegativePrompt = "no face replacement, no new identity, no hairstyle change, no plastic blur, no waxy skin, no pore deletion, no fake makeup, no halo/sharpen artifacts, cartoon, anime, flat lighting, HDR bloom, unrealistic fabric, oversaturated colors, low-resolution, distorted anatomy, heavy vignette, text, watermark, changing facial identity, inconsistent identity, blurry, low quality, jpeg artifacts, ugly, duplicate, morbid";

export const BEAUTY_PORCELAIN_GLOW_CONCEPT: Concept = {
  "concept_name": "Beauty Porcelain Glow – Studio AI Presets",
  "category": "Beauty Portrait Enhancement",
  "core_DNA": {
    "theme": "Studio-quality beauty portraits",
    "tone": "Clean, glowing, natural",
    "lighting": "Controlled studio, soft diffused",
    "camera": "Portrait focal lengths (e.g., 85mm)",
    "detail_level": "Pore-level, micro-texture preserved"
  },
  "presets": [
    {
      "name": "Porcelain Glow – Neutral Ivory",
      "prompt": "Use the uploaded person as the only reference. Keep exact face structure and hairstyle. Clean studio portrait on ivory background, large softbox 45° left, natural glass-skin glow, preserve skin texture, controlled highlights on nose bridge, cheekbones, cupid's bow; peach blush, glossy lips; soft highlight roll-off.",
      "negative_prompt": beautyPorcelainGlowNegativePrompt
    },
    {
      "name": "Porcelain Glow – Warm Peach",
      "prompt": "Uploaded subject only. Subtle warm-peach lift in midtones; whites stay neutral; preserve pores and micro sheen.",
      "negative_prompt": beautyPorcelainGlowNegativePrompt
    },
    {
      "name": "Porcelain Glow – Cool Rose",
      "prompt": "Uploaded subject only. Cool-rose correction to neutralize yellow cast; preserve texture; glossy lips; soft peach blush.",
      "negative_prompt": beautyPorcelainGlowNegativePrompt
    },
    {
      "name": "Porcelain Glow – Freckle Friendly",
      "prompt": "Reference-only. Keep freckles/pores intact; even out blotchy color only; zero blur on cheeks and nose.",
      "negative_prompt": beautyPorcelainGlowNegativePrompt
    },
    {
      "name": "Porcelain Glow – Oily Control",
      "prompt": "Reference-only. Reduce T-zone hotspots; keep cheekbone glow; avoid matte-flat look.",
      "negative_prompt": beautyPorcelainGlowNegativePrompt
    },
    {
      "name": "Porcelain Glow – Jewelry Macro",
      "prompt": "Reference-only macro grade. Preserve metallic specular on jewelry; selective sharpen for eyes, lashes, lips edge, jewelry; maintain skin softness.",
      "negative_prompt": beautyPorcelainGlowNegativePrompt
    },
    {
      "name": "Porcelain Glow – High Key Ivory",
      "prompt": "Reference-only. High-key clean beauty; lift exposure/whites while protecting skin highlights; zero clipping.",
      "negative_prompt": beautyPorcelainGlowNegativePrompt
    },
    {
      "name": "Porcelain Glow – Low Key Cocoa",
      "prompt": "Reference-only. Low-key cocoa background, soft rim; maintain porcelain glow without over-brightening face.",
      "negative_prompt": beautyPorcelainGlowNegativePrompt
    },
    {
      "name": "Porcelain Glow – Soft Film",
      "prompt": "Reference-only. Filmic soft curve, gentle halation, fine grain; keep natural texture.",
      "negative_prompt": beautyPorcelainGlowNegativePrompt
    },
    {
      "name": "Porcelain Glow – Quick Mobile",
      "prompt": "Reference-only. Mobile cleanup: normalize WB (5200–5600K), reduce in-camera oversharpen/HDR, preserve texture, soften jaggies.",
      "negative_prompt": beautyPorcelainGlowNegativePrompt
    }
  ],
  "modules": {
    "environment_kits": [],
    "accessory_kits": [],
    "pose_hair_kits": []
  },
  "prompt_snippets": {}
};
