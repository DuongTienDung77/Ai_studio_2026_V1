

import type { Concept } from '../types';

export const MAN_ART_CONCEPT: Concept = {
  "concept_name": "Man Art",
  "category": "High-Fashion Editorial / Men’s Art Direction",
  "core_DNA": {
    "theme": "Sculptural menswear, editorial authority",
    "tone": "Black satin, chrome highlights, crimson, cool neutrals",
    "lighting": "Studio soft key + metallic rim; clean gradient or location-true light",
    "camera": "50–100mm portraits, shallow DOF, low-to-eye angles",
    "detail_level": "Ultra-sharp, fine-skin, fabric texture fidelity"
  },
  "presets": [
    {
      "name": "GQ Satin Fan – Warm Bronze",
      "prompt": "High-fashion editorial cover, studio interior with warm golden ambience; subject reclining in teal armchair holding a traditional folding fan; outfit: chocolate-brown satin turtleneck top, black tailored trousers; lighting: soft diffused key from camera left, warm bounce, subtle specular highlights on satin; composition: diagonal recline filling right frame, off-center crop; camera 85mm, f/2.0, shallow DOF; color grade: warm bronze with deep teal accent; include typography overlay: large 'GQ' masthead (white) at top, small 'KOREA' under masthead, bold cover line at lower-right: 'I AM NOT, I WAS' split into stacked lines; vertical coverline on far-right with artist name REDACTED; finish with magazine cover treatment, crisp shadows, minimal grain.",
      "negative_prompt": "busy background, clutter, low-resolution, heavy vignette"
    },
    {
      "name": "Mono Suit – Graphic Tweed & Sheer",
      "prompt": "Full-body studio shot on smooth grey gradient; outfit: black sheer knit top, wide-leg black trousers, graphic black–white tweed blazer; accessories: narrow black wrap sunglasses, slim necklace, black leather gloves, slim belt with small metallic buckle; pose: confident contrapposto, hands in pockets; lighting: hard key + cool rim on edges to make tweed pop; camera 70–100mm, low angle; post: ultra-sharp, high-contrast, clean reflections on floor fade; mood: futuristic menswear editorial.",
      "negative_prompt": "warm color cast, soft focus"
    },
    {
      "name": "Mono Suit – Mid Close Crop",
      "prompt": "Mid-shot studio on neutral grey gradient; same outfit as above (black sheer top + black–white tweed blazer), sunglasses on; hands on hips with belt detail centered; lighting: crisp specular key and metallic rim; camera 85mm portrait, shallow DOF; color: cool neutral; render fabric texture of tweed and sheer chest visibility; editorial crop.",
      "negative_prompt": "flat lighting"
    },
    {
      "name": "Denim Panel Blazer x Patent Pants",
      "prompt": "Full-body studio on dark-to-light gradient; outfit: black mesh/sheers top, tailored blazer with blue denim shoulder panels, high-gloss black patent leather trousers, black leather gloves; accessories: chunky gold chain, slim futuristic sunglasses; pose: hands on hips, slight lean; lighting: punchy key with chrome rim to emphasize patent reflections; camera 85mm; grade: cool steel with deep blacks; high-fashion attitude.",
      "negative_prompt": "matte pants, excessive grain"
    },
    {
      "name": "Crimson Power – Rooftop Daylight",
      "prompt": "Three-quarter outdoor portrait under clear daylight; outfit: monochrome red suit + red turtleneck + matching belt; accessories: silver chain necklace, ear jewelry; pose: hand raised by hair, chin slightly up; background: blurred urban architecture + blue sky; lighting: hard sun key with soft fill, clean shadows; camera 85mm; color grade: saturated crimson vs cyan sky; editorial men’s fashion.",
      "negative_prompt": "overcast, desaturated reds"
    },
    {
      "name": "Red Satin Studio with Roses",
      "prompt": "Studio portrait on seamless red backdrop; outfit: red satin shirt tucked into black tailored trousers; accessories: silver chain, bracelet; prop: red roses tucked at waist; lighting: soft key from camera left, gentle fill; camera 85mm; grade: rich ruby reds with smooth skin; magazine-style composition.",
      "negative_prompt": "harsh shadow under nose, orange cast"
    },
    {
      "name": "Pop Red Suit on Electric Blue",
      "prompt": "Seated full-body on stool, ultramarine seamless background; outfit: red textured suit, chest bare with chrome chain-body harness; neon-green gloves; sneakers: red/blue/white chunky soles; hair: pastel pink; lighting: soft, even studio light, slight floor reflection; camera 50–70mm; grade: high-saturation pop art; playful editorial.",
      "negative_prompt": "muted colors, moiré, clutter"
    },
    {
      "name": "Turtleneck Disheveled – Men’s Uno Close",
      "prompt": "Tight portrait on pale grey seamless; outfit: black turtleneck + black blazer; hair: tousled strands across forehead; lighting: soft diffused front with subtle top rim; camera 100mm; include subtle magazine side mark; mood: quiet intensity.",
      "negative_prompt": "over-smoothed skin"
    },
    {
      "name": "Nude-Beige Suit in Wind",
      "prompt": "Low-angle outdoor fashion shot beneath cloudy sky; outfit: pale beige suit with open shirt drape, jacket blowing; accessories: black sunglasses; lighting: natural daylight with bright overcast softness; camera 35–50mm low angle; grade: warm sand neutrals; add subtle brand ad layout minimal text at top-left.",
      "negative_prompt": "harsh HDR, cluttered skyline"
    },
    {
      "name": "Black Hood Cover – OYS Exclusive (Crop)",
      "prompt": "Magazine cover portrait, studio gradient from dark teal to grey; outfit: black satin hooded shirt wrapping neck, only eyes and hand visible; accessories: silver rings; pose: hand covering lower face; lighting: soft yet directional key with cool rim; camera 100mm; typography overlay: large elegant masthead (OYS style) with 'EXCLUSIVE' and date; do not include personal name text; ultra-clean cover finish.",
      "negative_prompt": "wrinkled fabric, warm cast"
    },
    {
      "name": "Men’s Uno – Monolithic Silhouette",
      "prompt": "Full-body on matte white cyclorama with charcoal plinths at varying heights; outfit: all-black structured blazer with exaggerated shoulders, long flowing skirted trousers over platform footwear, inner black turtleneck; pose: standing atop platform; lighting: soft studio with gentle shadow under feet; camera 70–85mm; typography: 'men’s uno' masthead top in large muted grey, small region tag 'HONG KONG'; sculptural, minimalist.",
      "negative_prompt": "busy background, color clutter"
    },
    {
      "name": "Ivory Oversize by Matte Black EV",
      "prompt": "Location fashion shot on wet reflective salt-flat; vehicle: matte black modern EV parked; outfit: ivory oversized asymmetric coat with exaggerated shoulders, wide-leg trousers, minimalist sandals; model leaning casually on hood; lighting: overcast coastal daylight, mirrored ground reflection; camera 50mm; grade: neutral desaturated tones; add small editorial caption block at bottom in elegant serif paragraph style; futuristic vibe.",
      "negative_prompt": "strong sun shadows, vivid colors"
    },
    {
      "name": "Black Hood Cover – Hands in Prayer",
      "prompt": "Magazine cover portrait variant; studio gradient blue-grey; outfit: black satin hooded top; accessories: silver stacked rings; pose: hands pressed at chin; lighting: soft key with crisp catchlights; camera 85–100mm; overlay: bold masthead style (OYS), issue date and credit lines at lower-left; exclude personal name; luxurious matte finish.",
      "negative_prompt": "overexposed highlights"
    },
    {
      "name": "Green Salon – Vintage Luxury Knit",
      "prompt": "Full-body seated in ornate vintage armchair; environment: dark emerald wall, classical vases on carved side tables; outfit: color-blocked knit (green/red stripes) over cream shirt, tan wide trousers; accessories: glossy yellow bucket hat, dark sunglasses, yellow sneakers; lighting: painterly soft key with subtle falloff; camera 50–70mm; grade: rich museum tones; add small editorial paragraph caption centered bottom.",
      "negative_prompt": "modern minimal background"
    },
    {
      "name": "Denim Panel Blazer x Patent Pants – Mid Crop",
      "prompt": "Mid-shot studio on cool gradient; outfit: black sheer tee, blazer with blue denim shoulder inserts, black patent leather pants; accessories: leather gloves, chunky chain, narrow sunglasses; pose: hands on hips; lighting: crisp key and glossy rim; camera 85mm; grade: cool steel; focus on patent reflections.",
      "negative_prompt": "matte finish"
    },
    {
      "name": "Pinstripe Power on Gilded Throne",
      "prompt": "Full-body lounge pose on ornate gold baroque armchair; backdrop: dark velvet curtains; outfit: black suit with thin red pinstripes, deep plunge exposing torso; footwear: black platform boots; lighting: warm tungsten key with soft fill; camera 50–70mm; grade: rich red-gold; decadent editorial mood.",
      "negative_prompt": "flat hotel lighting, cluttered props"
    },
    {
      "name": "Teal Room – Casual Black Shirt",
      "prompt": "Three-quarter portrait in modern interior with teal glass wall and warm lamp spill; outfit: black button-up shirt and dark jeans; accessories: chain bracelet and ring set; pose: seated lean forward; lighting: mixed cool ambient + warm accent; camera 85mm; grade: balanced teal–amber; clean lifestyle editorial.",
      "negative_prompt": "harsh mixed white balance"
    },
    {
      "name": "Gucci Mirror – Peacock Teal",
      "prompt": "Fashion campaign set in dark teal paneled room; subject seated on floor beside vintage standing mirror showing reflection; outfit: teal patterned suit with large 'G' monogram; prop: peacock feather fan on floor foreground; lighting: cinematic soft key from left, moody shadows; camera 50mm; typography: elegant campaign lockup at right reading brand name and script tagline; color: teal monochrome with gold accents.",
      "negative_prompt": "bright high-key look"
    },
    {
      "name": "Cropped Patent Bolero – Blue Gradient",
      "prompt": "Full-body on deep blue-to-light gradient; outfit: cropped black patent bolero jacket exposing midriff, black cargo trousers with metallic medallion; accessories: layered chain bracelets and necklace; pose: hand at lips, hip popped; lighting: glossy specular key with cool rim; camera 70–85mm; grade: cool blue editorial.",
      "negative_prompt": "matte jacket, low contrast"
    },
    {
      "name": "Circle Light – Black Blazer & Tank",
      "prompt": "Three-quarter studio portrait under large circular light opening on seamless light grey; outfit: black blazer over white tank, layered silver necklaces and rings; pose: hands together at midline; lighting: overhead round soft source + front fill; camera 85mm; grade: neutral cool; minimal architecture.",
      "negative_prompt": "cluttered set, harsh shadows"
    }
  ],
  "modules": {
    "environment_kits": [
      "Grey studio gradient with subtle floor fade",
      "Deep blue gradient for glossy looks",
      "Emerald vintage salon set with classical props",
      "Outdoor sky low-angle for suit-in-wind",
      "Wet reflective ground for automotive editorial"
    ],
    "accessory_kits": [
      "Narrow black sunglasses, chunky chain, leather gloves",
      "Roses, folding fan, baroque throne",
      "Belts with small metallic buckle, earrings, rings"
    ],
    "pose_hair_kits": [
      "Recline with diagonal line, gaze to camera",
      "Hands on hips power stance",
      "Seated slouch on chair with legs open",
      "Hair: slick wet or tousled strand across forehead"
    ]
  },
  "prompt_snippets": {
    "studio_rim": "cool metallic rim light defining edges, soft key front",
    "cover_typography": "apply large masthead at top, minimal coverlines; redact personal names",
    "patent_pop": "increase specular highlights on black patent leather, micro-contrast fabric detail"
  }
};

export const MAN_POSTER_CONCEPT: Concept = {
  "concept_name": "Man Poster",
  "category": "Editorial / High-Fashion / Poster Art Direction",
  "core_DNA": {
    "theme": "Cinematic Masculinity Presence Through Design",
    "tone": "Graphite black, pure white, cobalt, scarlet, metallic grey",
    "lighting": "Directional softbox key + subtle rim, clean falloff",
    "camera": "50–85mm, shallow DOF, print-grade clarity",
    "detail_level": "Ultra-sharp, fine-skin, textile fidelity"
  },
  "presets": [
    {
      "name": "Satin Fan Recline Bronze Room",
      "prompt": "High-fashion editorial studio; subject reclining in teal armchair; outfit: chocolate-brown satin turtleneck with black tailored trousers; prop: traditional folding fan; lighting: soft diffused key from camera-left + warm bounce; composition: diagonal recline filling right frame, off-center crop; camera 85mm f/2.0; color grade: warm bronze with deep teal accents; typography overlay: bold masthead at top, small region tag, stacked coverline lower-right: 'I AM NOT, I WAS'; finish: crisp poster grain minimal.",
      "negative_prompt": "busy background, low-res, harsh vignette"
    },
    {
      "name": "Noir Tweed Vector",
      "prompt": "Full-body on smooth grey gradient studio; outfit: black sheer knit top + black wide-leg trousers + graphic black/white tweed blazer; accessories: narrow black wrap sunglasses, slim necklace, black leather gloves, slim belt; pose: contrapposto hands-in-pockets; lighting: punchy hard key + cool chrome rim to pop tweed; camera 70–100mm, low angle; grade: high-contrast neutral; floor reflection fade.",
      "negative_prompt": "warm cast, soft focus"
    },
    {
      "name": "Noir Tweed Vector Mid Crop",
      "prompt": "Mid-shot on neutral grey gradient; same outfit as above; hands framing belt; lighting: crisp specular key, metallic edge rim; camera 85mm portrait shallow DOF; cool-neutral grade; editorial crop emphasizing tweed texture and sheer detail.",
      "negative_prompt": "flat lighting, muddy blacks"
    },
    {
      "name": "Denim-Panel Blazer x Patent Axis",
      "prompt": "Full-body studio, dark-to-light gradient; outfit: black mesh top, blazer with blue denim shoulder panels, high-gloss black patent trousers; accessories: chunky chain, narrow sunglasses, leather gloves; pose: hands on hips, slight lean; lighting: punchy key with glossy rim accenting patent reflections; 85mm; cool steel grade; attitude-forward.",
      "negative_prompt": "matte pants, heavy grain"
    },
    {
      "name": "Red Satin Roses",
      "prompt": "Studio portrait on seamless saturated red; outfit: red satin shirt tucked into black tailored trousers; prop: red roses tucked at waist; lighting: soft key camera-left + gentle fill; 85mm; ruby-red color grade with smooth skin; magazine composition with subtle caption line.",
      "negative_prompt": "orange skin cast, harsh nose shadow"
    },
    {
      "name": "Electric Blue Stage — Pop Suit",
      "prompt": "Seated full-body on stool, ultramarine seamless backdrop; outfit: red textured suit, chest bare with chrome chain harness; neon-green gloves; footwear: chunky red/blue/white sneakers; hair: pastel pink; lighting: even soft studio, slight floor gloss; camera 50-70mm; grade: high-saturation pop-art; playful editorial.",
      "negative_prompt": "muted tones, clutter"
    },
    {
      "name": "Monolithic Uno Black Silhouette",
      "prompt": "Full-body on matte white cyclorama with charcoal plinths; outfit: structured black blazer with extended shoulders, long skirted trousers over platform footwear, inner black turtleneck; pose: standing atop platform; lighting: soft, sculptural; 70–85mm; typography: 'men's uno' masthead large muted grey + small region tag; minimalist poster spacing.",
      "negative_prompt": "color clutter, messy props"
    },
    {
      "name": "Hooded Satin Veil Blue Gradient",
      "prompt": "Studio cover-style portrait on blue-grey gradient; outfit: black satin hooded top; accessories: silver rings; pose: hands pressed in prayer at chin; lighting: soft directional key + crisp catchlights; 85–100mm; overlay: bold masthead, issue date, credit lines lower-left; exclude personal names; matte luxury finish.",
      "negative_prompt": "overexposed highlights, wrinkled hood"
    },
    {
      "name": "Green Salon Knit Museum Light",
      "prompt": "Full-body seated in ornate vintage armchair; environment: deep emerald wall, classical vases on carved side tables; outfit: color-block knit (green/red) over cream shirt, tan wide trousers; accessories: yellow bucket hat, dark sunglasses, yellow sneakers; lighting: painterly soft key, gentle falloff; 50–70mm; museum-grade rich tones; editorial paragraph caption centered bottom.",
      "negative_prompt": "flat hotel lighting, modern plastic props"
    },
    {
      "name": "Cropped Patent Bolero Cobalt Fade",
      "prompt": "Full-body on deep blue-to-light gradient; outfit: cropped black patent bolero exposing midriff, black cargo trousers with metallic medallion; accessories: layered chain bracelets/necklace; pose: hand at lips, hip popped; lighting: glossy specular key + cool rim; 70–85mm; cool blue editorial grade.",
      "negative_prompt": "matte jacket, low contrast"
    },
    {
      "name": "Circle Aperture - Blazer & Tank",
      "prompt": "Three-quarter portrait under large circular opening of light on light-grey seamless; outfit: black blazer over white tank; jewelry: layered silver necklaces and rings; pose: hands together midline; lighting: overhead round soft source + front fill; 85mm; neutral cool grade; minimal architectural poster balance.",
      "negative_prompt": "harsh multi-shadows, clutter"
    },
    {
      "name": "Plastic-Wrap Specular Study",
      "prompt": "Studio half-body with transparent plastic wrap accents creating specular streaks; outfit: glossy black leather jacket over fitted top; lighting: hard edge key + controlled rim for highlights; 85mm; high micro-contrast; typography: small italic subhead at left column.",
      "negative_prompt": "hazy focus, uncontrolled reflections"
    },
    {
      "name": "Single Cone Spotlight",
      "prompt": "Studio low-key with single cone spotlight from above, circular pool of light; outfit: minimal black suit, no tie; pose: centered, hands clasped; 50–85mm; high-contrast monochrome grade; poster masthead small, centered top.",
      "negative_prompt": "flat fill, soft edges"
    },
    {
      "name": "Crimson Rooftop Power",
      "prompt": "Three-quarter rooftop portrait under clear daylight; outfit: monochrome red suit + red turtleneck + matching belt; jewelry: silver chain, ear pieces; pose: hand raised by hair, chin up; background: blurred urban architecture + blue sky; lighting: hard sun key + soft fill; 85mm; grade: saturated crimson vs cyan sky; editorial men's fashion.",
      "negative_prompt": "overcast, dull reds"
    },
    {
      "name": "Nude-Beige Suit in Wind",
      "prompt": "Low-angle outdoor fashion shot beneath bright cloudy sky; outfit: pale beige suit, open shirt drape; sunglasses: black; jacket blowing; lighting: natural overcast with soft highlights; 35–50mm low angle; warm sand neutrals; minimalist brand caption top-left.",
      "negative_prompt": "harsh HDR, busy skyline"
    },
    {
      "name": "Ivory Oversize at Wet Flat",
      "prompt": "Location shot on wet reflective salt-flat; vehicle: matte black modern EV; outfit: ivory oversized asymmetric coat + wide trousers; pose: lean on hood, casual; lighting: overcast coastal daylight; 50mm; neutral desaturation; small serif caption block bottom center; futuristic stillness.",
      "negative_prompt": "hard shadows, vivid saturation"
    },
    {
      "name": "Graphite Night — City Roof",
      "prompt": "Night rooftop portrait; outfit: black leather jacket over dark top; lighting: cool city ambient + directional key from camera-right; faint skyline bokeh; 85mm; grade: cool graphite; subtle title lockup upper-left.",
      "negative_prompt": "orange sodium cast, motion blur"
    },
    {
      "name": "Neon Alley Vector",
      "prompt": "Urban alley evening; outfit: structured black suit with sheen; neon signage bokeh; lighting: mixed neon with key balanced to neutral skin; 50mm; composition: centered with deep leading lines; poster title vertical along left margin.",
      "negative_prompt": "skin color shift, blown highlights"
    },
    {
      "name": "Seaside Jetty Calm",
      "prompt": "Outdoor day on pier/jetty; outfit: linen suit in stone; breeze movement; lighting: soft daylight diffusion; 50–70mm; low-contrast pastel grade; minimal caption lower-right.",
      "negative_prompt": "harsh specular, busy tourists"
    },
    {
      "name": "Concrete Stair Geometry",
      "prompt": "Exterior concrete stairwell; outfit: tailored charcoal suit with open collar; composition: strong diagonal lines; lighting: open shade + rim from sky; 70–85mm; grayscale-lean grade; small sans-serif title at top-right.",
      "negative_prompt": "cluttered signs, deep shadows"
    },
    {
      "name": "Glass Atrium Noon",
      "prompt": "Modern glass atrium; outfit: navy suit with crisp white tank; lighting: skylight top-fill + reflection highlights; 50mm; color: cobalt accents; poster masthead spanning top with tracking.",
      "negative_prompt": "green tint, lens flare artifacts"
    },
    {
      "name": "Theater Velvet Entrance",
      "prompt": "Outdoor theater facade with red velvet accent; outfit: black tuxedo with satin lapel; lighting: marquee ambient + soft bounce; 85mm; luxurious cinematic grade; title lockup centered.",
      "negative_prompt": "flat exposure, crowd clutter"
    },
    {
      "name": "Sunlit Corridor Edge",
      "prompt": "Architecture corridor, sun-sliced light; outfit: cream suit with belt; pose: pause mid-step; lighting: hard sun strips + soft fill; 50–70mm; high contrast lines; micro-caption bottom-left.",
      "negative_prompt": "overblown whites, color cast"
    },
    {
      "name": "OYS Hood Cover Hand Veil",
      "prompt": "Cover portrait on teal-to-grey gradient; outfit: black satin hood wrapping neck; accessories: silver rings; pose: hand covering lower face; lighting: soft directional key + cool rim; camera 100mm; typography: large elegant masthead (OYS style), 'EXCLUSIVE' and date, no personal names; ultra-clean matte finish.",
      "negative_prompt": "wrinkles, warm cast"
    },
    {
      "name": "OYS Hood Cover - Prayer Variant",
      "prompt": "Cover portrait variant; studio blue-grey gradient; outfit: black satin hood; accessories: stacked rings; pose: hands pressed at chin; lighting: soft key with crisp catchlights; 85–100mm; overlay: bold masthead, issue date, credit lines lower-left; exclude personal names.",
      "negative_prompt": "overexposed highlights"
    },
    {
      "name": "Men's Folio Monochrome Power",
      "prompt": "Cover on matte white cyclorama with charcoal plinth; outfit: all-black structured silhouette; stance atop plinth; soft sculptural light; 70–85mm; typography: 'MEN'S FOLIO' masthead top, minimal coverlines; balanced grid spacing.",
      "negative_prompt": "busy background"
    },
    {
      "name": "Cobalt Frame Type Grid",
      "prompt": "Cover studio on cobalt flat backdrop; outfit: black double-breasted blazer over white tank; lighting: controlled soft key + faint rim; 85mm; typography: large masthead in white, narrow tracking; side coverlines aligned to shoulder; barcode block bottom-right.",
      "negative_prompt": "low contrast, messy type"
    },
    {
      "name": "Scarlet Block Poster Serif",
      "prompt": "Cover on scarlet backdrop; outfit: satin red shirt; lighting: soft even; 85mm; serif title stacked vertically on left; small monospace credit band bottom; crisp print grain.",
      "negative_prompt": "orange shift, soft edges"
    },
    {
      "name": "Chrome Title High Key",
      "prompt": "High-key cover on pale grey seamless; outfit: black blazer + white tank; jewelry: chrome chains; lighting: bright softbox key + delicate rim; 100mm; type: metallic-look masthead, minimal deck lines; centered composition.",
      "negative_prompt": "blown highlights, glare"
    },
    {
      "name": "GQ Bronze Recline Type Lockup",
      "prompt": "Cover adaptation of reclining teal-armchair scene; warm bronze ambience; 85mm; typography: 'GQ' masthead white top-center, small 'KOREA' under masthead, stacked pull-quote at lower-right; retain diagonal body line; crisp cover polish.",
      "negative_prompt": "heavy vignette, clutter"
    },
    {
      "name": "Mirror Peacock Campaign Lockup",
      "prompt": "Cover-like campaign page; backdrop: dark teal paneled room; outfit: teal patterned suit with large monogram; prop: vintage standing mirror reflecting subject; lighting: cinematic soft key from left; 50mm; type: elegant campaign lockup reading brand title and script tagline; gold accent rules.",
      "negative_prompt": "flat key, bright high-key style"
    },
    {
      "name": "Type Through — Overprint Portrait",
      "prompt": "Tight portrait with masthead overlapping forehead; outfit: tailored black suit; lighting: soft studio + eye-light; 100mm; type: overprint effect where masthead crosses hairline; subtle side coverlines; barcode zone bottom-left.",
      "negative_prompt": "type misalignment, heavy drop shadows"
    },
    {
      "name": "Blinds Shadow Study Cover Minimal",
      "prompt": "Cover portrait with window-blinds shadow stripes; outfit: black shirt; lighting: hard sun through blinds + fill; 85mm; masthead thin sans-serif, single tagline; strong negative space.",
      "negative_prompt": "busy background, shadow noise"
    },
    {
      "name": "Golden Hour – Coastal Edge",
      "prompt": "Outdoor portrait at seaside during golden hour; outfit: beige trench coat over ivory shirt; hair slightly tousled by wind; lighting: warm low sun from camera-left + oceanic rim highlight; camera 70mm; tone: gold and sand; typography: elegant serif small caps bottom-left; poster finish.",
      "negative_prompt": "overexposed highlights, cold tone"
    },
    {
      "name": "Shadow Grid – Window Stripes",
      "prompt": "Studio interior with patterned light through blinds; outfit: dark grey suit, no tie; lighting: alternating shadow bands on chest and face; 85mm; moody poster tone; typography: minimalist white masthead aligned top-right.",
      "negative_prompt": "uneven exposure, flat look"
    },
    {
      "name": "Chrome Curtain – Reflective Minimalism",
      "prompt": "Studio portrait with chrome curtain background; outfit: sleek black turtleneck + silver chain; lighting: soft key + mirror rim; 85mm; tone: neutral silver-black; typography: 'MAN POSTER' vertical stacked on left margin; crisp highlights.",
      "negative_prompt": "wrinkled backdrop, color noise"
    },
    {
      "name": "Leather Axis – Floor Reflection",
      "prompt": "Studio full-body shot on black reflective acrylic floor; outfit: structured leather jacket with metallic zipper; trousers slim fit; lighting: hard top key with glossy floor reflection; 70mm; poster symmetry with centered masthead.",
      "negative_prompt": "smudged floor, soft focus"
    },
    {
      "name": "Red Horizon – Cliff Gaze",
      "prompt": "Outdoor portrait at cliff edge, subject gazing into distance; outfit: red structured suit; lighting: late afternoon warm sun + ocean wind movement; 50mm low angle; saturated crimson grade; small serif caption centered bottom.",
      "negative_prompt": "flat sky, desaturated reds"
    },
    {
      "name": "Amber Studio – Text Overlay Block",
      "prompt": "Studio warm amber gradient; outfit: cream knit + tan trousers; lighting: soft wrap from top-left; 85mm; composition: minimal front pose, direct gaze; typography: centered masthead with text block below chest, justified grid layout; clean magazine poster finish.",
      "negative_prompt": "cluttered overlay, harsh rim"
    },
    {
      "name": "Prism Light - Glass Reflection",
      "prompt": "Portrait behind prism glass creating refraction streaks; outfit: black satin shirt; lighting: strong front key + glass refraction color; 100mm; composition: split face via light prism; typography: italic condensed masthead top-center; prism poster surrealism.",
      "negative_prompt": "blurred prism, lens flare overuse"
    },
    {
      "name": "Ivory Hallway – Minimal Motion",
      "prompt": "Interior white hallway; outfit: ivory trench + beige turtleneck; pose: walking forward mid-step; lighting: soft overhead + side fill; 50mm; symmetry perspective; typography: fine sans-serif title bottom-right small size; still modernist design.",
      "negative_prompt": "blurred step, overexposure"
    },
    {
      "name": "Ink Contrast - Black & White Study",
      "prompt": "High-contrast black-and-white portrait; outfit: tailored black suit, crisp white shirt, no tie; lighting: single hard key from side; camera 85mm; typography: stark white uppercase masthead top-center; poster grain texture finish.",
      "negative_prompt": "muddy contrast, low clarity"
    },
    {
      "name": "Crimson Room – Baroque Tone",
      "prompt": "Editorial indoor set with velvet crimson backdrop; outfit: black velvet jacket, open chest; accessories: silver pendant; lighting: tungsten key + cool fill; 70mm; rich red-gold tone; serif caption along right column; painterly editorial poster style.",
      "negative_prompt": "flat red tone, plastic look"
    },
    {
      "name": "Concrete Void – Minimalist Structure",
      "prompt": "Exterior brutalist wall background; outfit: charcoal overcoat, black trousers; pose: front stance, chin slightly up; lighting: overcast daylight; camera 50mm; typography: minimalist black sans-serif left-aligned near subject; neutral grey tone poster.",
      "negative_prompt": "busy graffiti, uneven tone"
    },
    {
      "name": "Glass Cube - Reflective Composition",
      "prompt": "Studio set with transparent cube props; outfit: satin black shirt, trousers; lighting: dual softbox from left/right creating multi reflections; 85mm; grade: cool grey; typography: lowercase condensed text inside cube border layout; abstract editorial tone.",
      "negative_prompt": "smudged glass, glare"
    },
    {
      "name": "Obsidian Edge – Light Slice",
      "prompt": "Low-key studio portrait with thin light slice across face; outfit: black shirt; lighting: narrow slit through dark backdrop; 100mm; dramatic poster focus; typography: minimal masthead top-center; mood: mysterious precision.",
      "negative_prompt": "uneven slit, low clarity"
    }
  ],
  "modules": {
    "environment_kits": [],
    "accessory_kits": [],
    "pose_hair_kits": []
  },
  "prompt_snippets": {}
};