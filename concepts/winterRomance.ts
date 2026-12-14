import type { Concept } from '../types';

const winterRomanceNegativePrompt = "AI smoothing, plastic skin, wax texture, cartoon filter, HDR bloom, oversharp edges, fake highlights, overexposed whites, digital noise, changing facial identity or symmetry, low resolution, blurry, low quality, jpeg artifacts, ugly, duplicate, morbid, watermark, text, inconsistent identity, cropped, zooming, altered framing.";

export const WINTER_ROMANCE_CONCEPT: Concept = {
  concept_name: "Winter Romance – The Golden Snow Series",
  category: "Bộ concept ghi lại câu chuyện tình đôi trẻ trong rừng tuyết Bắc Âu",
  core_DNA: {
    theme: "Romantic, Cinematic, Winter",
    tone: "Beige, Brown, White, Golden Light",
    lighting: "Golden hour, soft backlight, cinematic",
    camera: "Portrait focal lengths (35mm, 50mm, 85mm)",
    detail_level: "Ultra-sharp, photorealistic, natural textures"
  },
  presets: [
    {
      name: "Khoảnh khắc ôm nhau giữa tuyết",
      prompt: "Ultra-photorealistic portrait of the same couple (based on uploaded reference DNA) embracing in a snowy pine forest. Golden sunlight shines through snow-covered trees, forming a halo around their faces. Snowflakes fall gently; warmth and laughter are visible in their eyes. The man wears a beige coat and brown scarf; the woman wears a knitted ivory dress, wool hat, and over-knee boots. Lighting is cinematic golden hour, tone beige-white-gold. Training intent: Huấn luyện AI nhận diện và tái hiện khoảnh khắc ôm nhau giữa tuyết của đôi tình nhân Bắc Âu, trong ánh sáng hoàng hôn vàng nhẹ, giữ nguyên cấu trúc khuôn mặt, ánh mắt và cảm xúc thân mật tự nhiên. Đảm bảo chi tiết thật của da, texture tuyết, ánh sáng vàng mềm và trang phục tông beige – nâu – trắng. --ar 3:4 --v 6 --style photographic --q 2 --uplight --upbeta",
      negative_prompt: winterRomanceNegativePrompt
    },
    {
      name: "Cùng vuốt ve chú nai nhỏ",
      prompt: "Cinematic half-body portrait of the same couple kneeling in the snow, petting a small reindeer. The sunlight glows softly behind them, creating bokeh between falling snow. Emotion is gentle and joyful. Skin tone warm beige, snow pure white, background blurred pine forest. Training intent: Huấn luyện AI tái tạo cảnh đôi tình nhân quỳ giữa tuyết trắng, vuốt ve chú nai nhỏ, ánh sáng ngược vàng nhẹ, thể hiện cảm xúc dịu dàng và sự ấm áp của mùa đông Bắc Âu. Giữ nguyên DNA khuôn mặt, ánh mắt và nụ cười. --ar 3:4 --v 6 --style photographic --q 2",
      negative_prompt: winterRomanceNegativePrompt
    },
    {
      name: "Nắm tay nhau giữa con đường tuyết",
      prompt: "Full-body cinematic shot of the same couple walking hand in hand along a snowy forest lane. Their faces lit by soft golden rays breaking through trees. Snow dust sparkles around them. The man’s beige coat moves slightly with motion. Training intent: Huấn luyện AI tái hiện chuyển động tự nhiên của đôi tình nhân nắm tay nhau giữa rừng tuyết Bắc Âu, ánh sáng hoàng hôn phản chiếu trên tuyết, cảm xúc tươi vui, chân thật. Giữ nguyên tỉ lệ dáng, nụ cười, trang phục beige – nâu. --ar 3:4 --v 6 --q 2",
      negative_prompt: winterRomanceNegativePrompt
    },
    {
      name: "Cõng nhau giữa rừng tuyết",
      prompt: "Full-body portrait of the same couple, man carrying woman on his back amid a forest of snow-covered pines. Golden rays pass through misty air, forming warm halos around them. Training intent: Huấn luyện AI tái tạo khoảnh khắc cõng nhau giữa tuyết, ánh sáng chiều vàng, không khí lạnh dịu. Cảm xúc hạnh phúc, tự nhiên, khuôn mặt cười sáng, giữ nguyên DNA khuôn mặt và tông màu ấm trắng vàng. --ar 3:4 --v 6 --q 2 --uplight",
      negative_prompt: winterRomanceNegativePrompt
    },
    {
      name: "Hôn nhau trong ánh nắng tuyết",
      prompt: "Cinematic portrait of the same couple sitting on snow, gently kissing, with reindeer in the blurred background. Sunlight flares between their faces, snow crystals glowing golden. Training intent: Huấn luyện AI mô phỏng cảnh đôi tình nhân ngồi giữa tuyết hôn nhau, ánh sáng hoàng hôn chiếu qua nền tuyết, cảm xúc ngọt ngào, nụ hôn tự nhiên, da thật và ánh sáng mềm. Giữ nguyên DNA khuôn mặt và cảm xúc. --ar 3:4 --v 6 --q 2",
      negative_prompt: winterRomanceNegativePrompt
    },
    {
      name: "Ôm từ phía sau",
      prompt: "Close-up portrait, woman hugging man from behind, both wrapped in beige and brown scarves, warm sunlight filtering through trees. Their breath visible in the cold air. Training intent: Huấn luyện AI tái hiện cận cảnh ôm từ phía sau, cảm xúc ấm áp, ánh sáng phản chiếu vàng nhẹ, khuôn mặt thư giãn và bình yên. Tập trung giữ cấu trúc da thật và ánh sáng tương phản mềm. --ar 3:4 --v 6 --q 2",
      negative_prompt: winterRomanceNegativePrompt
    },
    {
      name: "Thổi tuyết cùng nhau",
      prompt: "Mid-shot of couple blowing snow toward the camera. Snowflakes fly in front of lens, bokeh glowing behind them. Training intent: Huấn luyện AI nhận diện chuyển động tuyết và biểu cảm khuôn mặt khi cười thổi tuyết, ánh sáng phản ngược, chi tiết tóc và da tự nhiên, tông ấm. --ar 3:4 --v 6 --q 2",
      negative_prompt: winterRomanceNegativePrompt
    },
    {
      name: "Nụ hôn trên trán",
      prompt: "Close-up romantic portrait of the same couple, man kissing woman’s forehead, golden sunlight behind, snow falling softly. Training intent: Huấn luyện AI mô phỏng khoảnh khắc thân mật nhẹ nhàng, cận mặt, ánh sáng vàng phản, tuyết rơi mịn, cảm xúc bình yên và ấm áp. Giữ nguyên DNA khuôn mặt và ánh sáng da thật. --ar 3:4 --v 6 --q 2",
      negative_prompt: winterRomanceNegativePrompt
    },
    {
      name: "Ánh mắt trong sương tuyết",
      prompt: "Extreme close-up of woman’s face, eyes reflecting golden light, snowflakes melting on her lashes and hair. Training intent: Huấn luyện AI đọc chi tiết cận mặt, đặc biệt vùng mắt, mi, tóc, tuyết bám, ánh sáng phản xạ vàng, tông da thật và cảm xúc hoài niệm. --ar 1:1 --v 6 --q 2",
      negative_prompt: winterRomanceNegativePrompt
    },
    {
      name: "Nụ cười trong nắng tuyết",
      prompt: "Close-up of man’s smile, sunlight filtering through hair, soft golden glow on skin. Training intent: Huấn luyện AI tái tạo cận mặt nam, nụ cười ấm áp, ánh sáng mềm vàng, tuyết rơi tự nhiên, chi tiết da và môi thật, tông beige – nâu. --ar 1:1 --v 6 --q 2",
      negative_prompt: winterRomanceNegativePrompt
    },
    {
      name: "Ánh nhìn yêu thương",
      prompt: "Close-up of couple looking into each other’s eyes, snowflakes suspended mid-air, golden rim light outlining faces. Training intent: Huấn luyện AI giữ chính xác ánh mắt, hướng nhìn và ánh sáng phản chiếu giữa hai khuôn mặt, thể hiện kết nối tình cảm sâu sắc, nền tuyết bokeh mịn. --ar 3:4 --v 6 --q 2",
      negative_prompt: winterRomanceNegativePrompt
    },
    {
      name: "Bàn tay trong tuyết",
      prompt: "Close-up macro shot of their gloved hands holding each other on snow, sunlight hitting snow crystals. Training intent: Huấn luyện AI mô phỏng texture găng tay, ánh sáng vàng phản trên tinh thể tuyết, tông màu ấm, biểu cảm yêu thương qua chi tiết tay nắm. --ar 1:1 --v 6 --q 2",
      negative_prompt: winterRomanceNegativePrompt
    }
  ],
  modules: {
    environment_kits: [],
    accessory_kits: [],
    pose_hair_kits: []
  },
  prompt_snippets: {}
};
