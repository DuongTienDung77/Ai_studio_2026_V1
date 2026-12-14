import type { Concept } from '../types';

export const EDITORIAL_CONCEPT: Concept = {
  concept_name: "Tạp Chí Editorial– Master Collection",
  category: "Bộ preset chân dung nghệ thuật phong cách tạp chí",
  core_DNA: {
    theme: "Editorial, Cinematic, High-Fashion",
    tone: "Varies, from pastel to high-contrast noir",
    lighting: "Cinematic, studio, and natural light",
    camera: "9:16 Portrait, various focal lengths",
    detail_level: "Ultra-sharp, high-fidelity, print-ready"
  },
  presets: [
    {
      name: "Hơi Thở Ban Mai",
      prompt: "Soft cinematic portrait collage with pastel tones and diffused morning light. Gentle wind motion, dreamy spring color palette, clean 9:16 editorial layout.",
      negative_prompt: "cartoon, anime, overexposed, flat lighting, harsh HDR, watermark, text"
    },
    {
      name: "Ánh Nắng Trên Vai",
      prompt: "Diagonal frame composition with warm sunlight streaking across shoulders. Fashion editorial tone, cinematic realism, soft shadows, elegant expression.",
      negative_prompt: "cartoon, unrealistic reflections, text, low-res"
    },
    {
      name: "Hồi Ức Trong Ánh Vàng",
      prompt: "Golden-hour cinematic portrait. Warm nostalgic color grade, glowing skin tone, artistic editorial framing with shallow depth.",
      negative_prompt: "flat HDR, over-saturation, text"
    },
    {
      name: "Khoảnh Khắc Trong Gió",
      prompt: "Editorial close-up portrait with wind motion through hair; cool daylight tone, cinematic diffusion, minimalist 9:16 composition.",
      negative_prompt: "over-smoothed skin, fake HDR, text"
    },
    {
      name: "Dưới Bầu Trời Xanh",
      prompt: "Vivid cinematic portrait under open blue sky. Natural sunlight, airy tone, balanced composition for vertical story layout.",
      negative_prompt: "unnatural sky, flat light, watermark, text"
    },
    {
      name: "Giữa Biển Ánh Sáng",
      prompt: "High-contrast summer portrait with ocean reflection light. Warm golden tone, crisp focus, fashion editorial vibe, clean negative space.",
      negative_prompt: "cartoon, neon glow, text"
    },
    {
      name: "Bình Minh Trong Kính",
      prompt: "Cinematic morning portrait reflected through glass. Soft orange light, realistic reflection, calm and luxurious editorial tone.",
      negative_prompt: "CGI, over-sharp glass, text"
    },
    {
      name: "Dáng Thu Trong Gió",
      prompt: "Warm editorial portrait with autumn wind motion. Golden leaves, directional light, cinematic orange tone, elegant 9:16 design.",
      negative_prompt: "overexposed sky, HDR halo, text"
    },
    {
      name: "Hơi Thở Của Đêm",
      prompt: "Low-light cinematic portrait illuminated by soft street lamps. Deep tones, realistic shadows, mood-driven editorial composition.",
      negative_prompt: "noise artifacts, fake neon, text"
    },
    {
      name: "Cơn Gió Lạnh",
      prompt: "Winter editorial portrait in wind and snow; gray-blue palette, subtle motion, soft cinematic contrast, high-end magazine aesthetic.",
      negative_prompt: "blown highlights, flat snow, text"
    },
    {
      name: "Ánh Nhìn Mùa Đông",
      prompt: "Close-up winter portrait with frost reflection; subtle breath haze, cinematic blue lighting, emotional 9:16 editorial framing.",
      negative_prompt: "cartoon, fake frost, text"
    },
    {
      name: "Dưới Ánh Đèn Tuyết",
      prompt: "Night cinematic portrait under lamplight snow; warm glow, visible snowflakes, high-fashion composition, luxury editorial style.",
      negative_prompt: "fake glow, HDR bloom, text"
    },
    {
      name: "Bóng Chiều Tan",
      prompt: "Sunset lifestyle portrait; soft flare glow, orange/pink palette, cinematic emotion, elegant composition, 9:16 format.",
      negative_prompt: "flat tone, neon hue, text"
    },
    {
      name: "Nắng Cuối Mùa",
      prompt: "Late-afternoon cinematic light across warm landscape; nostalgic and soft film tonality, premium fashion mood.",
      negative_prompt: "cartoonish color, HDR halos, text"
    },
    {
      name: "Khoảnh Khắc Mờ Sương",
      prompt: "Soft misty portrait; cool diffusion lighting, realistic moisture glow, poetic composition, cinematic film depth.",
      negative_prompt: "overexposed fog, flat shadows, text"
    },
    {
      name: "Giữa Trời Trắng Xóa",
      prompt: "Minimalist high-key portrait in a whiteout environment; subject isolated, elegant fashion posture, cinematic snow ambience.",
      negative_prompt: "blown highlights, overexposure, text"
    },
    {
      name: "Tĩnh Lặng Trong Đêm",
      prompt: "Night portrait with cinematic moody lighting; minimal background, controlled glow, calm emotional expression, 9:16 framing.",
      negative_prompt: "neon noise, HDR bloom, text"
    },
    {
      name: "Gió Đầu Ngõ",
      prompt: "Editorial fashion shot with gentle wind; long coat flowing, urban minimal background, muted color palette, vertical cinematic design.",
      negative_prompt: "cartoon motion, HDR overlight, text"
    },
    {
      name: "Giấc Ngủ Trưa",
      prompt: "Soft indoor portrait with diffused light through curtains; calm emotion, natural tone, luxury cinematic bedroom atmosphere.",
      negative_prompt: "over-bright shadows, text"
    },
    {
      name: "Ánh Sáng Cuối Ngày",
      prompt: "Final light of day hitting subject's profile; warm-orange ambient tone, cinematic contrast, emotional farewell atmosphere.",
      negative_prompt: "cartoon, over-hdr, text"
    },
    {
      name: "RAW – Poster Editorial Đơn Sắc",
      prompt: "High-fashion editorial poster in black & white. Dramatic side lighting, female model close-up, deep shadows. Central title 'RAW' with bold serif headline and thin sans-serif tagline. Minimalist luxury magazine layout, precise kerning, clean negative space.",
      negative_prompt: "cartoon, anime, low-res, harsh HDR, oversaturated, cluttered layout, poor typography, watermark"
    },
    {
      name: "BEYOND THE LINE – Poster Chuyển Động Điện Ảnh",
      prompt: "Cinematic travel-inspired poster. Model looking to horizon with warm sunlight and teal shadows (amber/teal grade). Headline 'Beyond The Line' in tall cinematic sans-serif. Golden Ratio composition, subtle motion blur, film-poster color grading.",
      negative_prompt: "cluttered background, neon oversaturation, poor alignment, low-res, watermark"
    },
    {
      name: "RETRACTION – Poster Phim Noir Tâm Lý",
      prompt: "Noir-style movie poster: close-up portrait half in shadow, crimson rim light. Title 'RETRACTION' in condensed serif with distressed texture. Strong chiaroscuro, minimal palette (black/crimson/muted white), psychological tension.",
      negative_prompt: "flat contrast, neon tint, low-res, cluttered layout, watermark"
    },
    {
      name: "POPULUM – Poster Đô Thị Hiện Đại",
      prompt: "Urban fashion poster with bold uppercase 'POPULUM'. Model in streetwear against cityscape. Strong grid, geometric blocks, navy/beige/off-white palette. Wide sans-serif with tight tracking, premium editorial tone.",
      negative_prompt: "busy background, misaligned type, low-res, oversharpened edges, watermark"
    },
    {
      name: "SOUL OF CONCERT – Poster Biểu Diễn Âm Nhạc",
      prompt: "Concert poster of guitarist on stage. Warm neon glow (orange/red), dynamic diagonal composition, motion streaks. Large headline 'SOUL OF CONCERT' with bold slab-serif; cursive subtext, balanced hierarchy.",
      negative_prompt: "blown neon, heavy noise, messy layout, low-res, watermark"
    },
    {
      name: "COMING SOON – Poster Teaser Tối Giản",
      prompt: "Minimal teaser poster: blurred silhouette on soft gradient background (black/grey/white). Centered all-caps sans-serif 'COMING SOON'. Deep cinematic depth, ample negative space.",
      negative_prompt: "visual clutter, gradient banding, low-res, watermark"
    },
    {
      name: "TOKYO – Poster Editorial Lifestyle",
      prompt: "Editorial collage poster of Tokyo: portrait panel + street slices + newspaper-style layout. Off-white/navy/rust palette. Serif headline with Japanese sans aesthetic subheads. Clean grid with subtle texture.",
      negative_prompt: "overcrowded collage, clashing fonts, low-res, watermark"
    },
    {
      name: "BETRAYAL – Poster Tâm Lý Kịch Điện Ảnh",
      prompt: "Psychological drama poster: close-up emotional face on textured paper backdrop. Elegant serif headline 'BETRAYAL', minimal body copy, controlled contrast lighting.",
      negative_prompt: "overblown texture, random text, low-res, watermark"
    },
    {
      name: "SAIL OF FATE – Poster Lãng Mạn Mơ Mộng",
      prompt: "Dreamy romantic poster of a couple walking by the sea. Pastel beige/light blue/cream palette, soft focus bloom. Title 'Sail of Fate' in italic serif, delicate handwritten subline, minimal layout.",
      negative_prompt: "kitschy colors, heavy vignette, low-res, watermark"
    },
    {
      name: "DEFINE YOU – Tuyên Ngôn Thời Trang Hiện Đại",
      prompt: "Monochrome high-fashion portrait with strong typography overlay 'Define Your Look'. Mix bold serif headline and thin sans-serif body. Crisp lighting, luxury brand campaign aesthetic, minimal yet powerful.",
      negative_prompt: "poor kerning, misaligned grid, low-res, watermark"
    }
  ],
  modules: {
    environment_kits: [],
    accessory_kits: [],
    pose_hair_kits: []
  },
  prompt_snippets: {}
};
