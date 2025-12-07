import { noise } from './mathUtils';

export const generatePaperOutline = (ctx, image, settings) => {
    const { width, height } = image;
    const offCanvas = document.createElement('canvas');
    offCanvas.width = width;
    offCanvas.height = height;
    const offCtx = offCanvas.getContext('2d');

    // Draw original image
    offCtx.drawImage(image, 0, 0);

    const imageData = offCtx.getImageData(0, 0, width, height);
    const data = imageData.data;
    const outlinePoints = [];

    // Simple alpha threshold to find content bounds
    // This is a simplified approach. For a robust "cutout", we'd scan for the contour.
    // For this prototype, we'll assume the user wants a border around the non-transparent pixels.

    // A better approach for "paper cutout" style is to expand the mask.

    return offCanvas;
};

export const applyPaperEffect = (ctx, image, time, settings) => {
    // This function will be called every frame to render the "wiggling" paper
    const { edgeThickness, edgeRoughness, paperColor } = settings;

    // 1. Create a mask of the image
    // 2. Dilate the mask to create the border
    // 3. Apply noise to the border path

    // For performance in JS, we might cheat:
    // Draw the image slightly larger in white behind the original image, 
    // but distort the drawing coordinates with noise.

    const wiggle = (val, seed) => val + noise(time + seed) * edgeRoughness;

    ctx.save();
    // Draw paper background (white border)
    ctx.filter = `brightness(1.2) drop-shadow(0px 2px 4px rgba(0,0,0,0.3))`;
    // We simulate the rough edge by drawing the image multiple times with slight offsets
    // or by using a custom shader. Since we are in 2D canvas, we'll try a multi-pass approach.

    const passes = 10;
    for (let i = 0; i < passes; i++) {
        const angle = (i / passes) * Math.PI * 2;
        const ox = Math.cos(angle) * edgeThickness * (0.8 + 0.4 * noise(time * 2 + i));
        const oy = Math.sin(angle) * edgeThickness * (0.8 + 0.4 * noise(time * 2 + i + 10));
        ctx.drawImage(image, -width / 2 + ox, -height / 2 + oy, width, height);
    }

    ctx.restore();

    // Draw original image on top
    ctx.drawImage(image, -width / 2, -height / 2, width, height);
};
