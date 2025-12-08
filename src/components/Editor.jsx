import React, { useRef, useEffect, useState, useImperativeHandle, forwardRef } from 'react';
import { cubicBezier, getDistance, noise } from '../utils/mathUtils';

const Editor = forwardRef(({ image, backgroundImage, settings, trajectory, setTrajectory, showTrajectory, pathType }, ref) => {
    const canvasRef = useRef(null);
    const requestRef = useRef();
    const timeRef = useRef(0);
    const [paperTexture, setPaperTexture] = useState(null);
    const [isRecording, setIsRecording] = useState(false);
    const [imageContour, setImageContour] = useState(null);
    const [hasTransparency, setHasTransparency] = useState(false);

    useEffect(() => {
        const img = new Image();
        img.src = '/assets/paper-texture.png';
        img.onload = () => setPaperTexture(img);
    }, []);

    // Detect transparency and extract contour when image changes
    useEffect(() => {
        if (!image) {
            setImageContour(null);
            setHasTransparency(false);
            return;
        }

        // Create temporary canvas to analyze the image
        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = image.width;
        tempCanvas.height = image.height;
        const tempCtx = tempCanvas.getContext('2d');
        tempCtx.drawImage(image, 0, 0);

        const imageData = tempCtx.getImageData(0, 0, image.width, image.height);
        const data = imageData.data;

        // Check if image has transparency
        let transparentPixels = 0;
        let totalPixels = data.length / 4;

        for (let i = 3; i < data.length; i += 4) {
            if (data[i] < 250) {
                transparentPixels++;
            }
        }

        const transparencyRatio = transparentPixels / totalPixels;
        const isTransparent = transparencyRatio > 0.05;

        setHasTransparency(isTransparent);

        if (isTransparent) {
            // Extract contour using convex hull approach
            const contour = extractConvexHullContour(imageData, image.width, image.height);
            setImageContour(contour);
        } else {
            setImageContour(null);
        }
    }, [image, settings.contourRays, settings.contourSmoothing, settings.contourThreshold]);

    // Extract contour using ray-casting - uses settings for parameters
    const extractConvexHullContour = (imageData, width, height) => {
        const data = imageData.data;
        const threshold = settings.contourThreshold || 10; // Alpha threshold from settings

        // Find all non-transparent pixel coordinates
        const opaquePixels = [];
        for (let y = 0; y < height; y++) {
            for (let x = 0; x < width; x++) {
                const idx = (y * width + x) * 4;
                if (data[idx + 3] > threshold) {
                    opaquePixels.push({ x, y });
                }
            }
        }

        if (opaquePixels.length < 10) return null;

        // Sample points evenly around the edge to create a smooth hull
        // First, find bounding box
        let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
        opaquePixels.forEach(p => {
            minX = Math.min(minX, p.x);
            minY = Math.min(minY, p.y);
            maxX = Math.max(maxX, p.x);
            maxY = Math.max(maxY, p.y);
        });

        // Create ray-casting from center to find edge points
        const centerX = (minX + maxX) / 2;
        const centerY = (minY + maxY) / 2;

        const numRays = settings.contourRays || 64; // Number of rays from settings
        const edgePoints = [];

        for (let i = 0; i < numRays; i++) {
            const angle = (i / numRays) * Math.PI * 2;
            const dirX = Math.cos(angle);
            const dirY = Math.sin(angle);

            // Cast ray from center outward
            const maxDist = Math.max(width, height);
            let lastOpaquePoint = null;

            for (let d = 0; d < maxDist; d++) {
                const x = Math.round(centerX + dirX * d);
                const y = Math.round(centerY + dirY * d);

                if (x < 0 || x >= width || y < 0 || y >= height) break;

                const idx = (y * width + x) * 4;
                if (data[idx + 3] > threshold) {
                    lastOpaquePoint = { x, y };
                }
            }

            if (lastOpaquePoint) {
                edgePoints.push(lastOpaquePoint);
            }
        }

        if (edgePoints.length < 8) return null;

        // Smooth the contour by averaging nearby points (iterations from settings)
        const smoothed = smoothContour(edgePoints, settings.contourSmoothing || 3);

        return smoothed;
    };

    // Smooth contour by averaging with neighbors
    const smoothContour = (points, iterations) => {
        let result = [...points];

        for (let iter = 0; iter < iterations; iter++) {
            const newResult = [];
            for (let i = 0; i < result.length; i++) {
                const prev = result[(i - 1 + result.length) % result.length];
                const curr = result[i];
                const next = result[(i + 1) % result.length];

                newResult.push({
                    x: (prev.x + curr.x * 2 + next.x) / 4,
                    y: (prev.y + curr.y * 2 + next.y) / 4
                });
            }
            result = newResult;
        }

        return result;
    };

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
    const drawPaperCutout = (ctx, img, x, y, width, height, time, s, textureToDraw, contour, isTransparent) => {
        const { edgeThickness, edgeRoughness, edgeDetail, shadowOffsetX, shadowOffsetY, shadowBlur, shadowOpacity, textureStrength, cutoutStyle } = s;

        ctx.save();
        ctx.translate(x, y);

        const scaleX = width / img.width;
        const scaleY = height / img.height;

        // Function to generate a rough rectangular path
        const drawRoughRectPath = (w, h, offset) => {
            ctx.beginPath();

            const segments = Math.floor(s.edgeDetail * 10);
            const noiseFreq = 0.01 + (s.cutoutStyle / 100) * 0.2;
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

        // Function to draw contour-based path with smooth curves
        const drawContourPath = (contourPoints, offset) => {
            if (!contourPoints || contourPoints.length < 8) return false;

            ctx.beginPath();

            const noiseFreq = 0.02 + (s.cutoutStyle / 100) * 0.1;
            const noiseAmp = s.edgeRoughness * 0.3;
            const thickness = edgeThickness;

            // Find contour bounds for centering
            let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
            contourPoints.forEach(p => {
                minX = Math.min(minX, p.x);
                minY = Math.min(minY, p.y);
                maxX = Math.max(maxX, p.x);
                maxY = Math.max(maxY, p.y);
            });

            const contourCenterX = (minX + maxX) / 2;
            const contourCenterY = (minY + maxY) / 2;

            // Draw smooth curve through contour points using quadratic curves
            const points = contourPoints.map((point, i) => {
                const localX = (point.x - contourCenterX) * scaleX;
                const localY = (point.y - contourCenterY) * scaleY;

                // Calculate outward direction from center
                const dist = Math.sqrt(localX * localX + localY * localY);
                const normX = dist > 0 ? localX / dist : 0;
                const normY = dist > 0 ? localY / dist : 0;

                // Add noise for rough edge
                const n = (noise(time * s.wiggleSpeed + i * noiseFreq * 5 + offset) - 0.5) * noiseAmp;

                // Expand outward by thickness + padding + noise
                const padding = settings.contourPadding || 5;
                const expandDist = thickness + padding + n;

                return {
                    x: localX + normX * expandDist,
                    y: localY + normY * expandDist
                };
            });

            // Draw using quadratic bezier curves for smooth appearance
            ctx.moveTo(points[0].x, points[0].y);

            for (let i = 0; i < points.length; i++) {
                const curr = points[i];
                const next = points[(i + 1) % points.length];

                // Use midpoint as control point for smoothness
                const midX = (curr.x + next.x) / 2;
                const midY = (curr.y + next.y) / 2;

                ctx.quadraticCurveTo(curr.x, curr.y, midX, midY);
            }

            ctx.closePath();
            return true;
        };

        const totalW = width + edgeThickness * 2;
        const totalH = height + edgeThickness * 2;

        const useContour = isTransparent && contour && contour.length >= 8;

        // 1. Draw Shadow
        ctx.save();
        ctx.shadowColor = `rgba(0, 0, 0, ${shadowOpacity})`;
        ctx.shadowBlur = shadowBlur;
        ctx.shadowOffsetX = shadowOffsetX;
        ctx.shadowOffsetY = shadowOffsetY;

        ctx.fillStyle = 'black';
        if (useContour) {
            drawContourPath(contour, 0);
        } else {
            drawRoughRectPath(totalW, totalH, 0);
        }
        ctx.fill();
        ctx.restore();

        // 2. Draw Paper Base (White)
        ctx.save();
        ctx.fillStyle = '#fcfcfc';
        if (useContour) {
            drawContourPath(contour, 0);
        } else {
            drawRoughRectPath(totalW, totalH, 0);
        }
        ctx.fill();

        ctx.clip();

        // 3. Draw Original Image
        ctx.drawImage(img, -width / 2, -height / 2, width, height);

        // 4. Apply Real Paper Texture Overlay
        if (textureStrength > 0 && textureToDraw) {
            ctx.save();
            ctx.globalCompositeOperation = 'multiply';
            ctx.globalAlpha = textureStrength / 100;

            const texScale = 1.5;
            const texW = totalW * texScale;
            const texH = totalH * texScale;

            ctx.drawImage(textureToDraw, -texW / 2, -texH / 2, texW, texH);

            ctx.globalCompositeOperation = 'overlay';
            ctx.globalAlpha = (textureStrength / 100) * 0.6;
            ctx.drawImage(textureToDraw, -texW / 2, -texH / 2, texW, texH);

            ctx.restore();
        }

        ctx.restore();
        ctx.restore();
    };

    // Draw a single frame
    const drawFrame = (ctx, canvas, time, hideTrajectory = false) => {
        const { width, height } = canvas;

        ctx.clearRect(0, 0, width, height);

        if (backgroundImage) {
            const scale = Math.max(width / backgroundImage.width, height / backgroundImage.height);
            const x = (width / 2) - (backgroundImage.width / 2) * scale;
            const y = (height / 2) - (backgroundImage.height / 2) * scale;
            ctx.drawImage(backgroundImage, x, y, backgroundImage.width * scale, backgroundImage.height * scale);
        }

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

        if (!hideTrajectory && showTrajectory && trajectory.length > 0) {
            ctx.strokeStyle = '#4ade80';
            ctx.lineWidth = 2;
            ctx.setLineDash([5, 5]);
            ctx.beginPath();

            if (pathType === 'curved' && trajectory.length > 2) {
                ctx.moveTo(trajectory[0].x, trajectory[0].y);
                for (let i = 0; i < trajectory.length - 1; i++) {
                    const p0 = trajectory[Math.max(0, i - 1)];
                    const p1 = trajectory[i];
                    const p2 = trajectory[Math.min(trajectory.length - 1, i + 1)];
                    const p3 = trajectory[Math.min(trajectory.length - 1, i + 2)];

                    for (let t = 0; t <= 1; t += 0.1) {
                        const { x, y } = getPointOnSpline(p0, p1, p2, p3, t);
                        ctx.lineTo(x, y);
                    }
                }
                ctx.lineTo(trajectory[trajectory.length - 1].x, trajectory[trajectory.length - 1].y);
            } else {
                ctx.moveTo(trajectory[0].x, trajectory[0].y);
                for (let i = 1; i < trajectory.length; i++) {
                    ctx.lineTo(trajectory[i].x, trajectory[i].y);
                }
            }

            ctx.stroke();
            ctx.setLineDash([]);

            ctx.fillStyle = '#4ade80';
            trajectory.forEach(p => {
                ctx.beginPath();
                ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
                ctx.fill();
            });
        }

        if (image) {
            let x = width / 2;
            let y = height / 2;

            if (trajectory.length > 1) {
                // Apply speed multiplier to duration
                const baseSpeed = settings.trajectorySpeedMultiplier || 1;
                const totalDuration = 5000 / baseSpeed;

                // Raw time progress (0 to 1)
                const rawT = (time % totalDuration) / totalDuration;

                // Apply speed curve based on mode
                let t;
                const speedMode = settings.trajectorySpeedMode || 'linear';

                if (speedMode === 'gaussian') {
                    // Ease In/Out: Slow → Fast → Slow (gaussian curve)
                    // Using smoothstep for bell-curve effect
                    t = rawT * rawT * (3 - 2 * rawT);
                } else if (speedMode === 'invertedGaussian') {
                    // Accel/Decel: Fast → Slow → Fast (inverted gaussian)
                    // Invert the smoothstep
                    const smooth = rawT * rawT * (3 - 2 * rawT);
                    t = rawT + (rawT - smooth);
                    t = Math.max(0, Math.min(1, t)); // Clamp to 0-1
                } else {
                    // Linear: uniform speed
                    t = rawT;
                }

                const totalPoints = trajectory.length;

                if (pathType === 'curved' && trajectory.length > 2) {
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

            const wiggleX = noise(time * settings.wiggleSpeed * 0.001) * settings.wiggleAmp;
            const wiggleY = noise(time * settings.wiggleSpeed * 0.001 + 100) * settings.wiggleAmp;
            const rotation = noise(time * settings.wiggleSpeed * 0.001 + 200) * 0.1;

            ctx.save();
            ctx.translate(x + wiggleX, y + wiggleY);
            ctx.rotate(rotation);

            const scale = settings.size / 100;
            const baseScale = Math.min(width, height) / Math.max(image.width, image.height) * 0.5;
            const finalScale = baseScale * scale;

            drawPaperCutout(ctx, image, 0, 0, image.width * finalScale, image.height * finalScale, time * 0.001, settings, paperTexture, imageContour, hasTransparency);

            ctx.restore();
        }
    };

    const animate = (time) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');

        drawFrame(ctx, canvas, time, false);

        timeRef.current = time;
        requestRef.current = requestAnimationFrame(animate);
    };

    const exportVideo = () => {
        return new Promise((resolve, reject) => {
            const canvas = canvasRef.current;
            if (!canvas) {
                reject(new Error('Canvas not available'));
                return;
            }

            setIsRecording(true);

            const stream = canvas.captureStream(30);
            const mediaRecorder = new MediaRecorder(stream, {
                mimeType: 'video/webm;codecs=vp9',
                videoBitsPerSecond: 5000000
            });

            const chunks = [];

            mediaRecorder.ondataavailable = (e) => {
                if (e.data.size > 0) {
                    chunks.push(e.data);
                }
            };

            mediaRecorder.onstop = () => {
                const blob = new Blob(chunks, { type: 'video/webm' });
                const url = URL.createObjectURL(blob);

                const a = document.createElement('a');
                a.href = url;
                a.download = 'paper-animation.webm';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);

                setIsRecording(false);
                resolve();
            };

            mediaRecorder.onerror = (e) => {
                setIsRecording(false);
                reject(e);
            };

            mediaRecorder.start();

            const ctx = canvas.getContext('2d');
            const duration = 5000;
            const startTime = performance.now();

            const recordFrame = (currentTime) => {
                const elapsed = currentTime - startTime;

                if (elapsed >= duration) {
                    mediaRecorder.stop();
                    return;
                }

                drawFrame(ctx, canvas, elapsed, true);

                requestAnimationFrame(recordFrame);
            };

            requestAnimationFrame(recordFrame);
        });
    };

    useImperativeHandle(ref, () => ({
        exportVideo
    }));

    useEffect(() => {
        requestRef.current = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(requestRef.current);
    }, [image, settings, trajectory, showTrajectory, pathType, backgroundImage, imageContour, hasTransparency]);

    const handleCanvasClick = (e) => {
        const canvas = canvasRef.current;
        const rect = canvas.getBoundingClientRect();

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
            {isRecording && (
                <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    background: 'rgba(0,0,0,0.8)',
                    color: 'white',
                    padding: '20px 40px',
                    borderRadius: '8px',
                    fontSize: '16px',
                    fontWeight: 'bold'
                }}>
                    🔴 Recording...
                </div>
            )}
            {hasTransparency && (
                <div style={{
                    position: 'absolute',
                    top: '10px',
                    left: '10px',
                    background: 'rgba(0,0,0,0.6)',
                    color: '#4ade80',
                    padding: '6px 12px',
                    borderRadius: '4px',
                    fontSize: '12px'
                }}>
                    ✓ Shape contour mode
                </div>
            )}
        </div>
    );
});

export default Editor;
