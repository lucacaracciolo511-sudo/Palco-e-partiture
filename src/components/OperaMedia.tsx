import { useState } from 'react';
import type { OperaWork } from '../data/operas';

interface OperaMediaProps {
  opera: OperaWork;
  aspectClass?: string;
  className?: string;
  priority?: boolean;
}

export function OperaMedia({
  opera,
  aspectClass = 'aspect-[4/3]',
  className = '',
  priority = false,
}: OperaMediaProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (opera.image && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#E5E0D6] ${aspectClass} ${className}`}>
        <img
          src={opera.image}
          alt={`Scenografia di ${opera.title} di ${opera.composer}`}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  // Archival printed libretto plate for repertory works beyond photography slots or fallback
  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden border border-[#DDD8CE] p-6 sm:p-7 ${aspectClass} ${className}`}
      style={{ backgroundColor: opera.plateTone || '#EFEBE3' }}
      aria-label={`Frontespizio d'archivio per ${opera.title}`}
    >
      {/* Delicate double hairline ornamental frame inspired by historic Italian libretti */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 border border-[#C8C1B4]/80"
      />

      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono tracking-[0.12em] text-[#5C574F]">
        <span>{opera.accession}</span>
        <span>{opera.city}</span>
      </div>

      <div className="relative z-10 my-auto py-4 text-center">
        <p className="mb-2 text-[11px] tracking-[0.16em] text-[#6E1D27] uppercase">
          {opera.composer}
        </p>
        <h4 className="font-serif text-3xl leading-tight font-medium text-[#181615] sm:text-[34px]">
          {opera.title}
        </h4>
        <div
          aria-hidden="true"
          className="mx-auto my-3 h-px w-12 bg-[#8A6A2F]/60"
        />
        <p className="font-serif text-sm italic text-[#5C574F]">
          {opera.premiereTheater}, {opera.premiereYear}
        </p>
      </div>

      <div className="relative z-10 flex items-center justify-between text-[11px] tracking-[0.08em] text-[#787268]">
        <span>Edizione da libretto</span>
        <span className="tabular-nums">{opera.actsCount} {opera.actsCount === 1 ? 'atto' : 'atti'}</span>
      </div>
    </div>
  );
}
