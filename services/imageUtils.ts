// services/imageUtils.ts

interface GoldenBorderOptions {
  borderRadius?: number;
  borderWidth?: number;
  glowBlur?: number;
  glowColor?: string;
  borderColor?: string;
  padding?: number; // Added padding to ensure glow is visible
}

export async function addGoldenBorderToImage(
  imageUrl: string,
  options?: GoldenBorderOptions
): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous"; // Essential for loading images from data URLs or other origins onto canvas
    img.src = imageUrl;

    img.onload = () => {
      const {
        borderRadius = 12, // Default to 12px for rounded-xl equivalent
        borderWidth = 4,
        glowBlur = 15,
        glowColor = 'rgba(255, 215, 0, 0.5)', // Gold with some transparency
        borderColor = '#FFD700', // Solid gold
        padding = 8, // Padding to ensure the glow is fully visible outside the image content area
      } = options || {};

      const canvas = document.createElement('canvas');
      
      // Calculate new canvas dimensions including padding for the border and glow
      const canvasWidth = img.width + padding * 2;
      const canvasHeight = img.height + padding * 2;

      canvas.width = canvasWidth;
      canvas.height = canvasHeight;

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        return reject(new Error('Failed to get 2D context for canvas.'));
      }

      // Draw the original image onto the canvas, offset by padding
      ctx.drawImage(img, padding, padding, img.width, img.height);

      // Draw the golden border around the image
      const x = padding;
      const y = padding;
      const width = img.width;
      const height = img.height;

      // Set shadow for the glow effect
      ctx.shadowColor = glowColor;
      ctx.shadowBlur = glowBlur;

      // Set border style
      ctx.strokeStyle = borderColor;
      ctx.lineWidth = borderWidth;

      // Draw the rounded rectangle path for the border
      ctx.beginPath();
      ctx.moveTo(x + borderRadius, y);
      ctx.lineTo(x + width - borderRadius, y);
      ctx.quadraticCurveTo(x + width, y, x + width, y + borderRadius);
      ctx.lineTo(x + width, y + height - borderRadius);
      ctx.quadraticCurveTo(x + width, y + height, x + width - borderRadius, y + height);
      ctx.lineTo(x + borderRadius, y + height);
      ctx.quadraticCurveTo(x, y + height, x, y + height - borderRadius);
      ctx.lineTo(x, y + borderRadius);
      ctx.quadraticCurveTo(x, y, x + borderRadius, y);
      ctx.closePath();
      ctx.stroke();

      // Reset shadow properties to avoid affecting subsequent drawings (if any)
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;

      resolve(canvas.toDataURL(img.src.startsWith('data:image/jpeg') ? 'image/jpeg' : 'image/png'));
    };

    img.onerror = () => {
      reject(new Error('Failed to load image for golden border.'));
    };
  });
}
