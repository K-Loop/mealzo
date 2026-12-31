import { useCallback, useEffect, useRef, useState } from 'react';

export function useScrollSequence({
  frameCount,
  basePath,
  prefix = 'frame_',
  ext = 'webp',
  enabled = true,
}) {
  const framesRef = useRef([]);
  const [loadedCount, setLoadedCount] = useState(0);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (!enabled || !frameCount || !basePath) return undefined;
    let cancelled = false;
    const loaded = new Array(frameCount);
    framesRef.current = loaded;
    let count = 0;

    const loadFrame = (index) =>
      new Promise((resolve) => {
        const img = new Image();
        img.decoding = 'async';
        const num = String(index + 1).padStart(3, '0');
        img.src = encodeURI(`${basePath}/${prefix}${num}.${ext}`);
        img.onload = async () => {
          try {
            // Pre-decode off the main thread so canvas drawImage never hitches while scrubbing
            if (typeof createImageBitmap === 'function') {
              const bitmap = await createImageBitmap(img);
              if (!cancelled) {
                loaded[index] = bitmap;
              } else {
                bitmap.close?.();
              }
            } else {
              await img.decode?.().catch(() => {});
              if (!cancelled) loaded[index] = img;
            }
          } catch {
            if (!cancelled) loaded[index] = img;
          }

          if (!cancelled) {
            count += 1;
            setLoadedCount(count);
            if (index === 0 || count >= Math.min(8, frameCount)) {
              setIsReady(true);
            }
          }
          resolve();
        };
        img.onerror = () => resolve();
      });

    (async () => {
      await loadFrame(0);
      const batchSize = 8;
      for (let i = 1; i < frameCount; i += batchSize) {
        if (cancelled) break;
        const batch = [];
        for (let j = i; j < Math.min(i + batchSize, frameCount); j += 1) {
          batch.push(loadFrame(j));
        }
        await Promise.all(batch);
      }
      if (!cancelled) setIsReady(true);
    })();

    return () => {
      cancelled = true;
      loaded.forEach((item) => {
        if (item && typeof item.close === 'function') {
          item.close();
        }
      });
    };
  }, [frameCount, basePath, prefix, ext, enabled]);

  const drawFrame = useCallback(
    (canvas, progress) => {
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const clamped = Math.max(0, Math.min(1, progress));
      const exact = clamped * (frameCount - 1);
      const idxA = Math.floor(exact);
      const idxB = Math.min(frameCount - 1, idxA + 1);
      const frac = exact - idxA;

      const findNearest = (idx) => {
        if (framesRef.current[idx]) return framesRef.current[idx];
        for (let offset = 1; offset < frameCount; offset += 1) {
          if (framesRef.current[idx - offset]) return framesRef.current[idx - offset];
          if (framesRef.current[idx + offset]) return framesRef.current[idx + offset];
        }
        return null;
      };

      const frameA = findNearest(idxA);
      const frameB = framesRef.current[idxB];
      if (!frameA) return;

      // Self-heal canvas backing store dimensions so a 1x1 mount rect never stretches across mobile
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const cssW = canvas.clientWidth || window.innerWidth;
      const cssH = canvas.clientHeight || window.innerHeight;
      if (cssW > 8 && cssH > 8) {
        const targetW = Math.floor(cssW * dpr);
        const targetH = Math.floor(cssH * dpr);
        if (canvas.width !== targetW || canvas.height !== targetH) {
          canvas.width = targetW;
          canvas.height = targetH;
        }
      }

      const cw = canvas.width;
      const ch = canvas.height;
      const iw = frameA.width || frameA.naturalWidth;
      const ih = frameA.height || frameA.naturalHeight;
      if (!iw || !ih || cw < 10 || ch < 10) return;

      // Cover on landscape; on portrait mobile, fit width cleanly with gentle vertical crop so dishes aren't over-zoomed/blurry
      const isPortrait = ch > cw * 1.05;
      const scale = isPortrait
        ? Math.max(cw / iw, (ch * 0.52) / ih)
        : Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (cw - dw) * 0.5;
      const dy = isPortrait ? (ch - dh) * 0.56 : (ch - dh) * 0.5;

      ctx.fillStyle = '#101211';
      ctx.fillRect(0, 0, cw, ch);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.globalAlpha = 1;
      ctx.drawImage(frameA, dx, dy, dw, dh);

      // Sub-frame cross-fade only while strictly between frames; snap crisp at exact boundaries
      if (frameB && frameB !== frameA && frac > 0.04 && frac < 0.96) {
        ctx.globalAlpha = frac;
        ctx.drawImage(frameB, dx, dy, dw, dh);
        ctx.globalAlpha = 1;
      }
    },
    [frameCount]
  );

  return {
    drawFrame,
    loadedCount,
    progressPct: frameCount ? Math.round((loadedCount / frameCount) * 100) : 0,
    isReady,
  };
}
