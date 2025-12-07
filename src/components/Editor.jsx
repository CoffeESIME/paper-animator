import React, { useRef, useEffect, useState } from 'react';
import { cubicBezier, getDistance, noise } from '../utils/mathUtils';

const Editor = ({ image, backgroundImage, settings, trajectory, setTrajectory, showTrajectory, pathType }) => {
    const canvasRef = useRef(null);
    const requestRef = useRef();
    const timeRef = useRef(0);
    const [paperTexture, setPaperTexture] = useState(null);

    useEffect(() => {
        const img = new Image();
        img.src = '/assets/paper-texture.png';
        img.onload = () => setPaperTexture(img);
    }, []);

    // Catmull-Rom Spline Helper
    const getPointOnSpline = (p0, p1, p2, p3, t) => {
        const t2 = t * t;
        const t3 = t2 * t;

        const f1 = -0.5 * t3 + t2 - 0.5 * t;
        const f2 = 1.5 * t3 - 2.5 * t2 + 1.0;
        const f3 = -1.5 * t3 + 2.0 * t2 + 0.5 * t;
        const f4 = 0.5 * t3 - 0.5 * t2;

        const x = p0.x * f1 + p1.x * f2 + p2.x * f3 + p3.x * f4;
        const y = p0.y * f1 + p1.y * f2 + p2.y * f3 + p3.y * f4;

        return { x, y };
    };

    // Helper to draw the paper cutout effect
    const drawPaperCutout = (ctx, img, x, y, width, height, time, s) => {
        const { edgeThickness, edgeRoughness, edgeDetail, shadowOffsetX, shadowOffsetY, shadowBlur, shadowOpacity, textureStrength, cutoutStyle } = s;

        ctx.save();
        ctx.translate(x, y);

        // Function to generate a rough path
        const drawRoughPath = (w, h, offset) => {
            ctx.beginPath();

            // Segments count: Higher detail = more points for smoother curves/more detailed noise
            // Range: 10 to 200 segments
            const segments = Math.floor(s.edgeDetail * 10);

            // Noise Frequency: Controlled by cutoutStyle. 
            // Low = long waves, High = frantic jaggedness
            // Range: 0.01 to 0.2
            const noiseFreq = 0.01 + (s.cutoutStyle / 100) * 0.2;

            // Noise Amplitude: Controlled by edgeRoughness
            // Range: 0 to 50 pixels (more reasonable than before)
            const noiseAmp = s.edgeRoughness * 0.5;

            // Top edge
            for (let i = 0; i <= segments; i++) {
                const t = i / segments;
                const px = -w / 2 + t * w;
                const py = -h / 2;
                const n = (noise(time * s.wiggleSpeed + px * noiseFreq + offset) - 0.5) * noiseAmp;
                ctx.lineTo(px, py + n);
            }

            // Right edge
            for (let i = 0; i <= segments; i++) {
                const t = i / segments;
                const px = w / 2;
                const py = -h / 2 + t * h;
                const n = (noise(time * s.wiggleSpeed + py * noiseFreq + offset + 100) - 0.5) * noiseAmp;
                ctx.lineTo(px + n, py);
            }

            // Bottom edge
            for (let i = 0; i <= segments; i++) {
                const t = i / segments;
                const px = w / 2 - t * w;
                const py = h / 2;
                const n = (noise(time * s.wiggleSpeed + px * noiseFreq + offset + 200) - 0.5) * noiseAmp;
                ctx.lineTo(px, py + n);
            }

            // Left edge
            for (let i = 0; i <= segments; i++) {
                const t = i / segments;
                const px = -w / 2;
                const py = h / 2 - t * h;
                const n = (noise(time * s.wiggleSpeed + py * noiseFreq + offset + 300) - 0.5) * noiseAmp;
                ctx.lineTo(px + n, py);
            }

            ctx.closePath();
        };

        // 1. Draw Shadow
        ctx.save();
        ctx.shadowColor = `rgba(0, 0, 0, ${shadowOpacity})`;
        ctx.shadowBlur = shadowBlur;
        ctx.shadowOffsetX = shadowOffsetX;
        ctx.shadowOffsetY = shadowOffsetY;

        // Draw the rough shape for shadow
        // We make it slightly larger than the image + thickness
        const totalW = width + edgeThickness * 2;
        const totalH = height + edgeThickness * 2;

        ctx.fillStyle = 'black'; // Shadow color (will be blurred)
        // We use a separate path for shadow to match the paper
        drawRoughPath(totalW, totalH, 0);
        ctx.fill();
        ctx.restore();

        // 2. Draw Paper Base (White)
        ctx.save();
        // The paper should be white
        ctx.fillStyle = '#fcfcfc';
        drawRoughPath(totalW, totalH, 0);
        ctx.fill();

        // Clip to this path so texture only applies to paper
        ctx.clip();

        // 3. Draw Original Image
        // Center it
        ctx.drawImage(img, -width / 2, -height / 2, width, height);

        // 4. Apply Real Paper Texture Overlay
        if (textureStrength > 0 && paperTexture) {
            ctx.save();
            ctx.globalCompositeOperation = 'multiply';
            ctx.globalAlpha = textureStrength / 100;

            const texScale = 1.5;
            const texW = totalW * texScale;
            const texH = totalH * texScale;

            ctx.drawImage(paperTexture, -texW / 2, -texH / 2, texW, texH);

            // Add crinkles
            ctx.globalCompositeOperation = 'overlay';
            ctx.globalAlpha = (textureStrength / 100) * 0.6;
            ctx.drawImage(paperTexture, -texW / 2, -texH / 2, texW, texH);

            ctx.restore();
        }

        ctx.restore(); // End clip/paper context

        ctx.restore(); // End main context
    };

    const animate = (time) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const { width, height } = canvas;

        // Clear canvas
        ctx.clearRect(0, 0, width, height);

        // Draw Background Image if available
        if (backgroundImage) {
            // Scale to cover
            const scale = Math.max(width / backgroundImage.width, height / backgroundImage.height);
            const x = (width / 2) - (backgroundImage.width / 2) * scale;
            const y = (height / 2) - (backgroundImage.height / 2) * scale;
            ctx.drawImage(backgroundImage, x, y, backgroundImage.width * scale, backgroundImage.height * scale);
        }

        // Apply paper texture to background
        if (paperTexture && settings.textureStrength > 0) {
            ctx.save();
            ctx.globalCompositeOperation = 'multiply';
            ctx.globalAlpha = (settings.textureStrength / 100) * 0.3;

            const texScale = 1.5;
            const texW = width * texScale;
            const texH = height * texScale;
            ctx.drawImage(paperTexture, (width - texW) / 2, (height - texH) / 2, texW, texH);

            ctx.globalCompositeOperation = 'overlay';
            ctx.globalAlpha = (settings.textureStrength / 100) * 0.2;
            ctx.drawImage(paperTexture, (width - texW) / 2, (height - texH) / 2, texW, texH);

            ctx.restore();
        }

        // Draw Trajectory
        if (showTrajectory && trajectory.length > 0) {
            ctx.strokeStyle = '#4ade80'; // Green-400
            ctx.lineWidth = 2;
            ctx.setLineDash([5, 5]);
            ctx.beginPath();

            if (pathType === 'curved' && trajectory.length > 2) {
                // Draw smooth curve through points
                ctx.moveTo(trajectory[0].x, trajectory[0].y);
                for (let i = 0; i < trajectory.length - 1; i++) {
                    // For each segment, draw small steps
                    const p0 = trajectory[Math.max(0, i - 1)];
                    const p1 = trajectory[i];
                    const p2 = trajectory[Math.min(trajectory.length - 1, i + 1)];
                    const p3 = trajectory[Math.min(trajectory.length - 1, i + 2)];

                    for (let t = 0; t <= 1; t += 0.1) {
                        const { x, y } = getPointOnSpline(p0, p1, p2, p3, t);
                        ctx.lineTo(x, y);
                    }
                }
                // Ensure we hit the last point
                ctx.lineTo(trajectory[trajectory.length - 1].x, trajectory[trajectory.length - 1].y);
            } else {
                // Linear
                ctx.moveTo(trajectory[0].x, trajectory[0].y);
                for (let i = 1; i < trajectory.length; i++) {
                    ctx.lineTo(trajectory[i].x, trajectory[i].y);
                }
            }

            ctx.stroke();
            ctx.setLineDash([]);

            // Draw points
            ctx.fillStyle = '#4ade80';
            trajectory.forEach(p => {
                ctx.beginPath();
                ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
                ctx.fill();
            });
        }

        if (image) {
            // Calculate Position
            let x = width / 2;
            let y = height / 2;

            // If we have a trajectory, move along it
            if (trajectory.length > 1) {
                // Simple loop for now
                const totalDuration = 5000; // 5 seconds loop
                const t = (time % totalDuration) / totalDuration;

                // Find segment
                const totalPoints = trajectory.length;

                if (pathType === 'curved' && trajectory.length > 2) {
                    // Curved animation
                    // We treat t as global progress 0..1
                    // Segment index is roughly t * (totalPoints - 1)
                    // But for Catmull-Rom we need 4 points.
                    // Let's map t to segment index i

                    const floatIndex = t * (totalPoints - 1);
                    const i = Math.floor(floatIndex);
                    const subT = floatIndex - i;

                    const p0 = trajectory[Math.max(0, i - 1)];
                    const p1 = trajectory[i];
                    const p2 = trajectory[Math.min(trajectory.length - 1, i + 1)];
                    const p3 = trajectory[Math.min(trajectory.length - 1, i + 2)];

                    const pos = getPointOnSpline(p0, p1, p2, p3, subT);
                    x = pos.x;
                    y = pos.y;
                } else {
                    // Linear animation
                    const pIndex = Math.floor(t * (totalPoints - 1));
                    const nextIndex = Math.min(pIndex + 1, totalPoints - 1);
                    const segmentT = (t * (totalPoints - 1)) - pIndex;

                    const p1 = trajectory[pIndex];
                    const p2 = trajectory[nextIndex];

                    x = p1.x + (p2.x - p1.x) * segmentT;
                    y = p1.y + (p2.y - p1.y) * segmentT;
                }
            } else if (trajectory.length === 1) {
                x = trajectory[0].x;
                y = trajectory[0].y;
            }

            // Apply Wiggle (Oscillation)
            const wiggleX = noise(time * settings.wiggleSpeed * 0.001) * settings.wiggleAmp;
            const wiggleY = noise(time * settings.wiggleSpeed * 0.001 + 100) * settings.wiggleAmp;
            const rotation = noise(time * settings.wiggleSpeed * 0.001 + 200) * 0.1;

            ctx.save();
            ctx.translate(x + wiggleX, y + wiggleY);
            ctx.rotate(rotation);

            // Scale based on settings
            const scale = settings.size / 100;
            const baseScale = Math.min(width, height) / Math.max(image.width, image.height) * 0.5;
            const finalScale = baseScale * scale;

            drawPaperCutout(ctx, image, 0, 0, image.width * finalScale, image.height * finalScale, time * 0.001, settings);

            ctx.restore();
        }

        timeRef.current = time;
        requestRef.current = requestAnimationFrame(animate);
    };

    useEffect(() => {
        requestRef.current = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(requestRef.current);
    }, [image, settings, trajectory, showTrajectory, pathType, backgroundImage]);

    const handleCanvasClick = (e) => {
        const canvas = canvasRef.current;
        const rect = canvas.getBoundingClientRect();

        // Scale coordinates from display size to canvas internal size
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;

        const x = (e.clientX - rect.left) * scaleX;
        const y = (e.clientY - rect.top) * scaleY;

        setTrajectory(prev => [...prev, { x, y }]);
    };

    const handleContextMenu = (e) => {
        e.preventDefault();
        setTrajectory([]);
    };

    return (
        <div className="canvas-container">
            <canvas
                ref={canvasRef}
                width={800}
                height={600}
                style={{ maxWidth: '95%', maxHeight: '95%', width: 'auto', height: '100vh', borderRadius: '4px' }}
                onClick={handleCanvasClick}
                onContextMenu={handleContextMenu}
            />
        </div>
    );
};

export default Editor;
