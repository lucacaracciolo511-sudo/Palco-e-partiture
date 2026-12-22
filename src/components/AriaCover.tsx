import { useState } from 'react';
import type { AriaTrack } from '../data/arias';

interface AriaCoverProps {
  aria: AriaTrack;
  aspectClass?: string;
  className?: string;
}

export function AriaCover({ aria, aspectClass = 'aspect-[4/3]', className = '' }: AriaCoverProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (aria.coverImage && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#E5E0D6] ${aspectClass} ${className}`}>
        <img
          src={aria.coverImage}
          alt={`Scenografia per ${aria.title} da ${aria.operaTitle}`}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden border border-[#DDD8CE] p-6 sm:p-7 ${aspectClass} ${className}`}
      style={{ backgroundColor: aria.plateTone || '#EFECE5' }}
      aria-label={`Frontespizio musicale per ${aria.title}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 border border-[#C8C1B4]/80"
      />
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono tracking-[0.1em] text-[#5C574F]">
        <span>{aria.catalogNo}</span>
        <span>{aria.tonality}</span>
      </div>

      <div className="relative z-10 my-auto py-3 text-center">
        <p className="mb-2 text-[11px] tracking-[0.16em] text-[#6E1D27] uppercase">
          {aria.composer}
        </p>
        <p className="font-serif text-3xl leading-tight font-medium text-[#181615] sm:text-4xl">
          {aria.title}
        </p>
        <div aria-hidden="true" className="mx-auto my-3 h-px w-12 bg-[#8A6A2F]/60" />
        <p className="font-serif text-sm italic text-[#5C574F]">
          {aria.operaTitle} · {aria.act}
        </p>
      </div>

      <div className="relative z-10 flex items-center justify-between text-[11px] tracking-[0.06em] text-[#787268]">
        <span>{aria.voiceGroup}</span>
        <span className="tabular-nums">{aria.vocalRange}</span>
      </div>
    </div>
  );
}
