"use client";
import { useState } from "react";

const POSITION_CLASS: Record<string, string> = {
  top: "object-top",
  upper: "object-[50%_22%]",
  center: "object-center",
  bottom: "object-bottom",
};

export default function TempleImage({
  src,
  alt,
  emoji = "🛕",
  className = "",
  position = "upper",
  fit = "cover",
}: {
  src: string;
  alt: string;
  emoji?: string;
  className?: string;
  position?: "top" | "upper" | "center" | "bottom";
  fit?: "cover" | "contain";
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-stone-700 to-amber-900 text-5xl ${className}`}
        aria-label={alt}
      >
        {emoji}
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`block ${fit === "contain" ? "object-contain" : "object-cover"} ${
        POSITION_CLASS[position] ?? "object-[50%_22%]"
      } ${className}`}
    />
  );
}
