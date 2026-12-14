
import type { Concept } from '../types';

export const MASTER_MECHANISM_CONCEPT: Concept = {
  "concept_name": "StudioAI Master Presets",
  "category": "Photo-Realistic Character Pipeline",
  "core_DNA": {
    "theme": "Studio-quality photorealism, anti-CGI",
    "tone": "Cinematic, authentic, high-fidelity",
    "lighting": "Coherent, natural, studio-like",
    "camera": "85mm equivalent, f/2.0-f/2.8",
    "detail_level": "Ultra-sharp, micro-texture, high-frequency details"
  },
  "presets": [
    {
      "name": "StudioAI Master Portrait v2",
      "prompt": "Apply the master portrait style. This is the main preset for studio character photos. Ensure the final image is anti-waxy, avoids a CGI look, and is ready for a full professional pipeline including inpainting and relighting. Focus on a confident posture and cinematic color grade.",
      "negative_prompt": "deviating from the core photorealistic style, looking like a raw render"
    },
    {
      "name": "CanCanh Master Portrait v1",
      "prompt": "Apply a master close-up portrait style. Emphasize extreme detail at the pore-level. Show subtle skin imperfections, fine lines (crow's feet), and realistic hand textures. The goal is raw, unfiltered realism.",
      "negative_prompt": "airbrushed skin, smoothed out pores, plastic-like hands"
    },
    {
      "name": "CanCanh Beauty v1",
      "prompt": "Apply a commercial beauty close-up style. Achieve a 'glass-skin' look but with authentic, visible skin texture; it must not look waxy or fake. The lighting should be flattering and clean, suitable for a high-end cosmetic advertisement.",
      "negative_prompt": "waxy skin, unnatural glow, blurry skin texture, poor lighting"
    },
    {
      "name": "CanCanh Fashion v1",
      "prompt": "Apply a fashion editorial close-up style. Feature bold, artistic makeup and dramatic, high-contrast lighting. The mood should be striking and high-fashion. Emphasize the interplay of light and shadow on the face and makeup.",
      "negative_prompt": "flat lighting, boring makeup, washed out colors"
    }
  ],
  "modules": {
    "environment_kits": [],
    "accessory_kits": [],
    "pose_hair_kits": []
  },
  "prompt_snippets": {}
};
