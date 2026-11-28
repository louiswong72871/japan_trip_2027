import { useRef } from "react";
import { fadeSlideIn, motionDuration, useGSAP } from "../motion/gsap";

export function Hero() {
  const cardRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (cardRef.current) {
      fadeSlideIn(cardRef.current, motionDuration.hero);
    }
  }, { scope: cardRef });

  return (
    <header className="px-6 pt-6 sm:px-10 sm:pt-8">
      <div
        ref={cardRef}
        className="nb-frame mx-auto max-w-3xl bg-lime p-2 sm:p-3"
      >
        <div className="photo-frame riso-photo relative h-[200px] sm:h-[280px]">
          <picture>
            <source
              type="image/webp"
              srcSet="/sendai-winter-hero-960.webp 960w, /sendai-winter-hero.webp 1920w"
              sizes="(min-width: 768px) 48rem, 100vw"
            />
            <img
              src="/sendai-winter-hero.jpg"
              srcSet="/sendai-winter-hero-960.jpg 960w, /sendai-winter-hero.jpg 1920w"
              sizes="(min-width: 768px) 48rem, 100vw"
              width={1920}
              height={1080}
              alt="藍天下被霧冰覆蓋的樹冰與雪原"
              className="absolute inset-0 size-full object-cover"
              fetchPriority="high"
            />
          </picture>
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: "var(--hero-overlay)" }}
            aria-hidden="true"
          />
          <div className="absolute inset-x-0 bottom-0 px-4 pb-4 sm:px-6 sm:pb-5">
            <p className="text-sm font-semibold text-white/90">
              仙台 · 藏王 · 東京
            </p>
            <h1 className="mt-1 font-serif text-2xl font-bold text-balance text-white sm:text-4xl">
              2027仙台冬旅計劃（可修訂）
            </h1>
          </div>
        </div>
      </div>
    </header>
  );
}
