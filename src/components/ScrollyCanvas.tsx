"use client";

import { useMotionValueEvent, MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface ScrollyCanvasProps {
  scrollYProgress: MotionValue<number>;
}

export function ScrollyCanvas({ scrollYProgress }: ScrollyCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const frameCount = 80;

  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      const frameNum = i.toString().padStart(2, "0");
      img.src = `/sequence/frame_${frameNum}_delay-0.062s.png`;
      
      img.onload = () => {
        loadedCount++;
        if (loadedCount === frameCount) {
          setImages(loadedImages);
          drawFrame(0, loadedImages);
        }
      };
      // For images that might fail or are cached
      img.onerror = () => {
        loadedCount++;
        if (loadedCount === frameCount) {
          setImages(loadedImages);
          drawFrame(0, loadedImages);
        }
      }
      
      loadedImages.push(img);
    }
  }, []);

  const drawFrame = (index: number, imgs: HTMLImageElement[]) => {
    if (!imgs[index] || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = imgs[index];
    
    // Explicitly set canvas to window size
    if (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight) {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    const canvasRatio = canvas.width / canvas.height;
    
    // The images (1280x720) have black bars baked into the left and right sides.
    // We use an effective width to scale past the black bars.
    // 0.88 provides a perfect balance: hides the bars without excessive zooming.
    const CROP_RATIO = 0.88; 
    const effectiveImgWidth = img.width * CROP_RATIO;
    const effectiveImgRatio = effectiveImgWidth / img.height;

    let scale;
    if (canvasRatio > effectiveImgRatio) {
      // Canvas is proportionally wider than the photo content, scale to fit width
      scale = canvas.width / effectiveImgWidth;
    } else {
      // Canvas is proportionally taller, scale to fit height
      scale = canvas.height / img.height;
    }

    // Apply the scale to the full original image size
    const drawWidth = img.width * scale;
    const drawHeight = img.height * scale;
    
    // Center horizontally
    const offsetX = (canvas.width - drawWidth) / 2;
    // Anchor vertically towards the top (20%) to preserve the hair, 
    // cropping mostly from the bottom (shoulders/suit).
    const offsetY = (canvas.height - drawHeight) * 0.15;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (images.length === frameCount) {
      // mapping 0 -> 1 progress to 0 -> 79 frames
      const frameIndex = Math.min(
        frameCount - 1,
        Math.floor(latest * frameCount)
      );
      requestAnimationFrame(() => drawFrame(frameIndex, images));
    }
  });

  useEffect(() => {
    const handleResize = () => {
      if (images.length === frameCount) {
        const latest = scrollYProgress.get();
        const frameIndex = Math.min(frameCount - 1, Math.floor(latest * frameCount));
        drawFrame(frameIndex, images);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [images, scrollYProgress]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
    />
  );
}
