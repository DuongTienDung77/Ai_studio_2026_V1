
import type { Concept, Preset } from '../types';

// Helper to generate a detailed prompt from variant adjustments
const generateSkinTonePrompt = (variant: any): string => {
  const adjustmentsJson = JSON.stringify(variant.adjustments, null, 2);
  const recommendedLighting = variant.recommended_lighting.join(', ');

  return `Apply the following skin tone adjustments to the provided image, strictly preserving identity, face, and body. Focus on achieving a natural, photorealistic result for a '${variant.target}' skin tone. Do not change the original lighting, pose, or background, unless explicitly specified in the adjustments.

**CRITICAL INSTRUCTIONS:**
*   **Identity Preservation:** You MUST perfectly preserve the person's identity, face, expression, and pose from the 'Reference Image'. Do NOT change the person.
*   **Background Preservation:** You MUST keep the original background, lighting, and environment. The final image MUST have the exact same aspect ratio and framing as the original. Do NOT crop, zoom, or alter the composition.
*   **Photorealism:** The skin must be hyper-realistic, with fine, individual pores, natural sheen, and soft, believable transitions. It should perfectly match the original photo's lighting, color temperature, and grain, while applying the specific tone adjustments.

**Target Skin Tone:** ${variant.name} (targeting: ${variant.target})
**Recommended Lighting:** ${recommendedLighting}

**JSON_ADJUSTMENTS:**
\`\`\`json
${adjustmentsJson}
\`\`\`

**Key Adjustment Directives Based on JSON_ADJUSTMENTS:**
-   **White Balance:** Adjust the global color temperature and tint to match the specified values, ensuring the skin tone is corrected without affecting the overall scene's white balance unless necessary for skin.
-   **Skin HSL:** Apply hue, saturation, and luminance shifts specifically within the skin tone range (${variant.adjustments.skin_hsl?.range_deg ? variant.adjustments.skin_hsl.range_deg.join('° to ') + '°' : 'default skin range'}).
-   **Cheek Warmth:** Subtly add warmth to the cheek areas as defined.
-   **Under-Eye Correction:** Gently reduce cyan and/or purple undertones under the eyes while meticulously preserving natural skin texture.
-   **Shine Control:** Refine highlights and specular reflections to create a healthy glow, avoiding an oily or plastic look, and enhance subsurface scattering glow.
-   **Microcontrast:** Adjust clarity and texture for skin without over-sharpening, actively protecting pore visibility.
-   **Lip Tone:** Adjust the hue, saturation, and luminance of the lips, with a soft edge blend if specified.
-   **Neck Match:** Ensure seamless blending of skin tone, white balance, and luminance between the face and neck/chest.
-   **Background Isolation:** Subtly enhance depth of field and bokeh if specified, ensuring the background remains consistent with the original.
-   **Olive Cast Reduction:** If present, gently reduce green/yellow undertones in olive skin.
-   **Freckle Preservation:** Actively preserve and enhance the visibility of freckles and moles.
-   **Shadow/Midtone/Highlight Adjustments:** Apply specific color/luminance shifts in different tonal ranges as defined.
-   **Jawline Definition:** Subtly enhance jawline definition using dodge and burn techniques.
-   **Tone/WB Equalizer:** For uniform matching, blend tones and white balance across different skin areas.
-   **Edge Guard:** Protect edges during blending to maintain sharpness.

The output must only be the edited image.
`;
};

const skinToneNegativePrompt = `plastic skin, waxy, airbrushed, porcelain finish, watercolor skin, low-frequency blur, fake beauty filter, AI artifacts, changing facial identity, inconsistent identity, changing character DNA, morphed face, blurry, low quality, jpeg artifacts, ugly, duplicate, morbid, unnatural color shift, over-smoothed skin, loss of pores, exaggerated shine, cartoonish, anime, CGI, 3d, fake, blurry, low quality, jpeg artifacts.`;

export const SKIN_TONE_VARIANTS_CONCEPT: Concept = {
  concept_name: "Biến thể màu da",
  category: "Màu da tự nhiên & Kết cấu",
  core_DNA: {
    theme: "Photorealistic skin grading, natural texture",
    tone: "Natural, healthy, consistent",
    lighting: "Respect original lighting, balanced",
    camera: "Portrait focal lengths, shallow DOF",
    detail_level: "Pore-level, micro-texture preservation"
  },
  presets: [
    {
      id: "STV_PORCELAIN_COOL",
      name: "Porcelain Cool (Rosa-Peach)",
      target: "very_fair_cool",
      recommended_lighting: ["daylight_soft", "studio_softbox"],
      adjustments: {
        white_balance: { temp: -400, tint: +5 },
        skin_hsl: {
          hue_shift_deg: -4,
          sat: +0.06,
          lum: +0.08,
          range_deg: [10, 55]
        },
        cheek_warmth: { hue_deg: 15, sat: 0.08, lum: 0.02, radius_px: 220, strength: 0.6 },
        under_eye_correct: { cyan_reduce: 0.22, purple_reduce: 0.18, texture_keep: 0.85 },
        shine_control: { highlight_rolloff: 0.32, specular_compress: 0.28, sssc_glow: 0.08 },
        microcontrast: { clarity: -0.08, texture: -0.04, pore_protect: 0.9 },
        lip_tone: { hue_deg: 5, sat: 0.06, lum: 0.03, edge_soften: 0.25 },
        neck_match: { wb_blend: 0.35, lum_blend: 0.15 },
        background_isolation: { depth_boost: 0.1, bokeh_enhance: 0.06 }
      }
    },
    {
      id: "STV_FAIR_NEUTRAL",
      name: "Fair Neutral (Neutral-Pink)",
      target: "fair_neutral",
      recommended_lighting: ["daylight_window", "bounce_board"],
      adjustments: {
        white_balance: { temp: -150, tint: 0 },
        skin_hsl: { hue_shift_deg: -2, sat: +0.04, lum: +0.06, range_deg: [12, 50] },
        cheek_warmth: { hue_deg: 18, sat: 0.06, lum: 0.02, radius_px: 240, strength: 0.55 },
        under_eye_correct: { cyan_reduce: 0.18, purple_reduce: 0.16, texture_keep: 0.9 },
        shine_control: { highlight_rolloff: 0.28, specular_compress: 0.24, sssc_glow: 0.06 },
        microcontrast: { clarity: -0.05, texture: -0.03, pore_protect: 0.9 },
        lip_tone: { hue_deg: 8, sat: 0.05, lum: 0.02, edge_soften: 0.22 },
        neck_match: { wb_blend: 0.3, lum_blend: 0.12 }
      }
    },
    {
      id: "STV_LIGHT_WARM",
      name: "Light Warm (Peach-Gold)",
      target: "light_warm",
      recommended_lighting: ["window_warm", "softbox_warm_gel"],
      adjustments: {
        white_balance: { temp: +200, tint: +2 },
        skin_hsl: { hue_shift_deg: +3, sat: +0.03, lum: +0.05, range_deg: [20, 60] },
        cheek_warmth: { hue_deg: 22, sat: 0.05, lum: 0.02, radius_px: 230, strength: 0.5 },
        under_eye_correct: { cyan_reduce: 0.15, purple_reduce: 0.12, texture_keep: 0.92 },
        shine_control: { highlight_rolloff: 0.24, specular_compress: 0.22, sssc_glow: 0.07 },
        microcontrast: { clarity: -0.03, texture: -0.02, pore_protect: 0.92 },
        lip_tone: { hue_deg: 10, sat: 0.05, lum: 0.02, edge_soften: 0.2 }
      }
    },
    {
      id: "STV_MEDIUM_NEUTRAL",
      name: "Medium Neutral (Balanced Beige)",
      target: "medium_neutral",
      recommended_lighting: ["softbox_neutral", "overcast_daylight"],
      adjustments: {
        white_balance: { temp: +80, tint: 0 },
        skin_hsl: { hue_shift_deg: 0, sat: +0.02, lum: +0.04, range_deg: [22, 65] },
        under_eye_correct: { cyan_reduce: 0.12, purple_reduce: 0.12, texture_keep: 0.94 },
        shine_control: { highlight_rolloff: 0.22, specular_compress: 0.2, sssc_glow: 0.06 },
        microcontrast: { clarity: 0.0, texture: -0.01, pore_protect: 0.93 },
        lip_tone: { hue_deg: 12, sat: 0.04, lum: 0.02 },
        jawline_define: { dodge: 0.03, burn: 0.04, radius_px: 140 }
      }
    },
    {
      id: "STV_OLIVE_NEUTRAL",
      name: "Olive Neutral (Green-Undertone Control)",
      target: "olive_neutral",
      recommended_lighting: ["daylight_shade", "side_softbox"],
      adjustments: {
        white_balance: { temp: +120, tint: +4 },
        skin_hsl: { hue_shift_deg: +2, sat: -0.02, lum: +0.04, range_deg: [35, 85] },
        olive_cast_reduce: { magenta_mix: 0.08, yellow_mix: 0.05 },
        under_eye_correct: { green_reduce: 0.15, purple_reduce: 0.1, texture_keep: 0.94 },
        shine_control: { highlight_rolloff: 0.24, specular_compress: 0.22, sssc_glow: 0.07 },
        microcontrast: { clarity: -0.02, texture: -0.01, pore_protect: 0.94 },
        lip_tone: { hue_deg: 8, sat: 0.05, lum: 0.02 }
      }
    },
    {
      id: "STV_TAN_GOLDEN",
      name: "Tan Golden (Sun-kissed)",
      target: "tan_warm",
      recommended_lighting: ["window_backlight", "golden_hour"],
      adjustments: {
        white_balance: { temp: +350, tint: +3 },
        skin_hsl: { hue_shift_deg: +4, sat: +0.03, lum: +0.02, range_deg: [30, 75] },
        bronze_blend: { strength: 0.18, midtone_bias: 0.65 },
        under_eye_correct: { cyan_reduce: 0.1, purple_reduce: 0.1, texture_keep: 0.95 },
        shine_control: { highlight_rolloff: 0.2, specular_compress: 0.18, sssc_glow: 0.08 },
        microcontrast: { clarity: +0.02, texture: 0.0, pore_protect: 0.93 },
        lip_tone: { hue_deg: 10, sat: 0.04, lum: 0.01 }
      }
    },
    {
      id: "STV_DEEP_WARM",
      name: "Deep Warm (Amber Chestnut)",
      target: "deep_warm",
      recommended_lighting: ["softbox_large", "negative_fill"],
      adjustments: {
        white_balance: { temp: +250, tint: +2 },
        skin_hsl: { hue_shift_deg: +3, sat: +0.02, lum: +0.03, range_deg: [35, 80] },
        shadow_lift: { amount: 0.08, gamma: 0.95 },
        midtone_color: { r: 0.02, g: 0.015, b: -0.005 },
        highlight_protect: { rolloff: 0.18 },
        shine_control: { highlight_rolloff: 0.18, specular_compress: 0.2, sssc_glow: 0.1 },
        microcontrast: { clarity: +0.03, texture: 0.0, pore_protect: 0.92 },
        lip_tone: { hue_deg: 6, sat: 0.04, lum: 0.02 }
      }
    },
    {
      id: "STV_DEEP_NEUTRAL",
      name: "Deep Neutral (Balanced Ebony)",
      target: "deep_neutral",
      recommended_lighting: ["beauty_dish_diffused", "flagged_backlight"],
      adjustments: {
        white_balance: { temp: +120, tint: 0 },
        skin_hsl: { hue_shift_deg: 0, sat: +0.01, lum: +0.04, range_deg: [38, 85] },
        shadow_lift: { amount: 0.1, gamma: 0.92 },
        microcontrast: { clarity: +0.04, texture: +0.01, pore_protect: 0.9 },
        specular_balance: { reduce_hotspots: 0.18, add_soft_sheen: 0.06 },
        lip_tone: { hue_deg: 4, sat: 0.03, lum: 0.02 }
      }
    },
    {
      id: "STV_ASIAN_NEUTRAL_PINK",
      name: "East-Asian Neutral Pink",
      target: "east_asian_neutral_pink",
      recommended_lighting: ["window_soft", "grey_backdrop"],
      adjustments: {
        white_balance: { temp: +60, tint: +1 },
        skin_hsl: { hue_shift_deg: -1, sat: +0.03, lum: +0.05, range_deg: [12, 55] },
        cheek_warmth: { hue_deg: 16, sat: 0.05, lum: 0.02, radius_px: 230, strength: 0.5 },
        freckle_preserve: { enable: true, strength: 0.85 },
        shine_control: { highlight_rolloff: 0.25, specular_compress: 0.22, sssc_glow: 0.07 },
        microcontrast: { clarity: -0.02, texture: -0.01, pore_protect: 0.94 },
        lip_tone: { hue_deg: 9, sat: 0.05, lum: 0.02 }
      }
    },
    {
      id: "STV_SOUTH_ASIAN_GOLD_OLIVE",
      name: "South-Asian Golden Olive",
      target: "south_asian_golden_olive",
      recommended_lighting: ["side_softbox_warm", "negative_fill_black"],
      adjustments: {
        white_balance: { temp: +320, tint: +6 },
        skin_hsl: { hue_shift_deg: +4, sat: +0.02, lum: +0.03, range_deg: [35, 80] },
        olive_cast_reduce: { magenta_mix: 0.06, yellow_mix: 0.03 },
        midtone_bronze: { strength: 0.14 },
        shine_control: { highlight_rolloff: 0.22, specular_compress: 0.2, sssc_glow: 0.09 },
        microcontrast: { clarity: +0.01, texture: 0.0, pore_protect: 0.93 },
        lip_tone: { hue_deg: 8, sat: 0.04, lum: 0.02 }
      }
    },
    {
      id: "STV_UNIFORM_MATCH",
      name: "Uniform Match (Face–Neck–Chest)",
      target: "any",
      recommended_lighting: ["any"],
      adjustments: {
        tone_equalizer: { blend: 0.45, luma_radius_px: 120 },
        wb_equalizer: { temp_blend: 0.35, tint_blend: 0.2 },
        edge_guard: { strength: 0.9 },
        microcontrast: { clarity: -0.01, texture: -0.01, pore_protect: 0.95 }
      }
    }
  ].map((variant: any) => ({
    name: variant.name,
    prompt: generateSkinTonePrompt(variant),
    negative_prompt: skinToneNegativePrompt
  })),
  modules: {
    environment_kits: [],
    accessory_kits: [],
    pose_hair_kits: []
  },
  prompt_snippets: {}
};
