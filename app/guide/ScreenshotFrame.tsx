"use client";

import { useState } from "react";
import { ImageIcon } from "lucide-react";

type Props = {
  src: string;
  caption: string;
};

// 홈과 같은 폰 테두리 — 앱 톤 (2026-12-07)
export function ScreenshotFrame({ src, caption }: Props) {
  const [failed, setFailed] = useState(false);

  return (
    <figure
      className="flex-shrink-0"
    >
      <div className="relative w-[180px] sm:w-[200px] aspect-[9/19] rounded-[2rem] overflow-hidden border-[5px] border-[#282828] bg-black shadow-2xl shadow-black/60">
        <div className="relative w-full h-full overflow-hidden bg-black">
          {failed ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-neutral-500">
              <ImageIcon className="h-8 w-8" />
              <span className="text-[10px] font-mono px-2 text-center leading-tight">
                {src.split("/").pop()}
              </span>
            </div>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={src}
              alt={caption}
              className="absolute inset-0 w-full h-full object-contain"
              onError={() => setFailed(true)}
            />
          )}
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs font-medium text-[#8A8A8A]">
        {caption}
      </figcaption>
    </figure>
  );
}
