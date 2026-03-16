import { useRef, useEffect } from "react";

const TEXT = "Z-ANIME";
const CANVAS_H = 130;
const FONT_SIZE = 100;

export default function BrandHero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const font = `900 ${FONT_SIZE}px "Arial Black", Impact, sans-serif`;

    // Size canvas to exactly fit the text
    ctx.font = font;
    const textWidth = ctx.measureText(TEXT).width;
    canvas.width = Math.ceil(textWidth) + 16;
    canvas.height = CANVAS_H;

    let running = true;

    const draw = () => {
      if (!running) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Step 1 — draw white text as the alpha mask
      ctx.globalCompositeOperation = "source-over";
      ctx.font = font;
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(TEXT, canvas.width / 2, canvas.height / 2);

      // Step 2 — composite video only where text pixels exist
      if (video.readyState >= 2) {
        ctx.globalCompositeOperation = "source-atop";
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    const start = () => {
      cancelAnimationFrame(rafRef.current);
      draw();
    };

    video.addEventListener("play", start);
    video.addEventListener("loadeddata", start);
    video.play().catch(() => {});
    if (video.readyState >= 2) start();

    return () => {
      running = false;
      cancelAnimationFrame(rafRef.current);
      video.removeEventListener("play", start);
      video.removeEventListener("loadeddata", start);
    };
  }, []);

  return (
    <div className="brand-hero-wrapper">
      {/* Hidden video source — decoded off-screen */}
      <video
        ref={videoRef}
        src="https://api.lunaranime.ru/static/intro.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        style={{ display: "none" }}
      />
      {/* Canvas composites video inside letter shapes — no background box */}
      <canvas ref={canvasRef} className="brand-canvas" width={1000} height={CANVAS_H} />
    </div>
  );
}
