import type { Concept } from '../types';

export const AUTOMOTIVE_CONCEPT: Concept = {
  concept_name: "Phong Cách Xe – Luxury",
  category: "Bộ preset thiết kế poster quảng cáo xe hơi cao cấp chuẩn high-end marketing.",
  core_DNA: {
    theme: "Luxury Automotive, High-End Marketing",
    tone: "Varies by brand, from elegant to fierce",
    lighting: "Cinematic, Studio, Professional",
    camera: "Varies, wide to telephoto",
    detail_level: "Ultra-sharp, high-fidelity, print-ready"
  },
  presets: [
    {
      name: "Toyota GR86 – The Privilege of Driving Pure",
      prompt: "Luxury automotive banner of Toyota GR86 (white) with elegant model in royal blue gown. Scene: high-end night showroom, black marbled floor, LED geometry lights, city backdrop. Headline: 'The Privilege of Driving Pure'. Subheadline: 'Beyond Performance. It’s a Statement.' Include small interior details and CTA: 'DISCOVER THE GR86'. Mood: Elegant, Clean, Cinematic.",
      negative_prompt: "cartoon, anime, fake reflection, harsh HDR, poor layout, low-res, oversaturated"
    },
    {
      name: "VinFast VF 8 – The Future of Driving",
      prompt: "Luxury tech-futuristic poster for VinFast VF 8 (black) with elegant model in emerald green gown. Scene: futuristic metallic showroom with ambient LED strips. Headline: 'The Future of Driving, Now Fully Accessible'. Subheadline: 'Experience Electric Luxury. Redefined.' Add UI frames for tech features. CTA: 'RESERVE YOUR VF 8 TODAY'. Mood: Modern, Tech, Premium.",
      negative_prompt: "anime, cluttered background, unrealistic glow, fake chrome"
    },
    {
      name: "Porsche Taycan – Timeless Motion",
      prompt: "Luxury cinematic poster for Porsche Taycan (silver) with model in black couture gown. Scene: glass architecture studio, warm gold backlight. Headline: 'Timeless Motion'. Subheadline: 'Where Power Meets Purity.' Include details of headlights and cockpit. CTA: 'EXPERIENCE THE TAYCAN'. Mood: Artistic, Refined, Elegant.",
      negative_prompt: "over-saturated, anime, fake metal, cluttered layout"
    },
    {
      name: "BMW M4 Competition – Pure Power, Redefined",
      prompt: "Luxury automotive ad for BMW M4 Competition (frozen grey). Male model in tailored tuxedo beside car under strong studio lights. Headline: 'Pure Power. Redefined.' Subheadline: 'Precision Engineering. Perfected.' Add close-up M logo and carbon fiber details. CTA: 'EXPLORE THE M4'. Mood: Bold, Modern, Masculine.",
      negative_prompt: "fake light, overcontrast, low-res texture, poor shadow"
    },
    {
      name: "Lexus LFA – Precision of Emotion",
      prompt: "Luxury cinematic poster for Lexus LFA (pearl white). Female model in deep red gown, illuminated by dramatic top lighting. Headline: 'Precision of Emotion'. Subheadline: 'Every Rev, a Symphony.' Include insets: tachometer and carbon weave. CTA: 'FEEL THE LFA LEGEND'. Mood: Emotional, Refined, Classic.",
      negative_prompt: "anime, fake chrome, poor text spacing"
    },
    {
      name: "Mercedes-AMG GT – The Art of Performance",
      prompt: "Luxury poster of Mercedes-AMG GT (metallic gold) with model in black silk gown. Scene: luxury gallery with golden reflections and spotlight on bodylines. Headline: 'The Art of Performance'. Subheadline: 'Where Design Meets Speed.' CTA: 'DISCOVER AMG GT'. Mood: Powerful, Elegant, Artistic.",
      negative_prompt: "over-bright HDR, unrealistic reflection"
    },
    {
      name: "Lamborghini Huracán Evo – Unleash the Extraordinary",
      prompt: "Luxury supercar poster of Lamborghini Huracán Evo (verde mantis). Model: female in gold-sequined gown, standing beside the car in dim luxury tunnel with golden reflections. Headline: 'Unleash the Extraordinary'. Subheadline: 'Born to Perform. Designed to Amaze.' Include detail shots: hexagonal lights, badge close-up. CTA: 'EXPLORE HURACÁN EVO'. Mood: Dynamic, Fierce, Iconic.",
      negative_prompt: "over-saturated yellow, fake reflection, cartoonish"
    },
    {
      name: "Ferrari Roma – La Nuova Dolce Vita",
      prompt: "Luxury cinematic lifestyle poster for Ferrari Roma (rosso corsa). Model: female in flowing champagne gown beside car at Italian villa terrace at dusk. Headline: 'La Nuova Dolce Vita'. Subheadline: 'The New Sweet Life of Speed.' Typography: serif in white-gold tone. CTA: 'DISCOVER FERRARI ROMA'. Mood: Romantic, Classic, Luxurious.",
      negative_prompt: "cartoon, neon effect, harsh HDR, anime"
    },
    {
      name: "Aston Martin DB12 – Intelligence. Beautifully Driven.",
      prompt: "Luxury poster of Aston Martin DB12 (emerald green). Male model in charcoal suit leaning on car in minimalist British showroom. Headline: 'Intelligence. Beautifully Driven.' Subheadline: 'Where Craft Meets Power.' Typography: white with green accent. CTA: 'DISCOVER THE DB12'. Mood: Elegant, British, Sophisticated.",
      negative_prompt: "cartoon, oversharpened, fake chrome, harsh shadow"
    },
    {
      name: "Rolls-Royce Spectre – Electric Majesty",
      prompt: "Ultra-luxury poster for Rolls-Royce Spectre (black diamond). Model: female in white silk gown, standing beside car in luxury mansion with chandelier reflections. Headline: 'Electric Majesty'. Subheadline: 'The Future of Elegance is Silent.' Typography: gold serif with luminous halo. CTA: 'EXPERIENCE SPECTRE'. Mood: Regal, Serene, Cinematic.",
      negative_prompt: "fake glow, overexposed gold, low contrast"
    }
  ],
  modules: {
    environment_kits: [],
    accessory_kits: [],
    pose_hair_kits: []
  },
  "prompt_snippets": {}
};