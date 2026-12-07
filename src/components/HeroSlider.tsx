"use client";

import { useEffect, useState } from "react";

export default function HeroSlider({ images }: { images: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % images.length), 6000);
    return () => clearInterval(t);
  }, [images.length]);
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-20">
      {images.map((src, k) => (
        <img
          key={src}
          src={src}
          alt=""
          loading={k === 0 ? "eager" : "lazy"}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${k === i ? "opacity-100" : "opacity-0"}`}
        />
      ))}
    </div>
  );
}
