import { useEffect, useState } from 'react';
import { Bookmark, BookmarkCheck, Pause, Play, X } from 'lucide-react';
import type { AriaItem, OperaWork } from '../data/operas';
import { OperaMedia } from './OperaMedia';

interface OperaDetailModalProps {
  opera: OperaWork | null;
  arias: AriaItem[];
  isSaved: boolean;
  playingAriaId: string | null;
  playbackProgress: number;
  onClose: () => void;
  onToggleSave: (operaId: string) => void;
  onToggleAria: (aria: AriaItem) => void;
  onFilterByComposer: (composerId: string) => void;
}

export function OperaDetailModal({
  opera,
  arias,
  isSaved,
  playingAriaId,
  playbackProgress,
  onClose,
  onToggleSave,
  onToggleAria,
  onFilterByComposer,
}: OperaDetailModalProps) {
  const [activeActIndex, setActiveActIndex] = useState(0);

  useEffect(() => {
    setActiveActIndex(0);
  }, [opera?.id]);

  useEffect(() => {
    if (!opera) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [opera, onClose]);

  if (!opera) return null;

  const currentAct = opera.acts[activeActIndex] ?? opera.acts[0];

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#181615]/60 p-0 backdrop-blur-[2px] sm:p-6 md:p-10"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-opera-title"
      onClick={onClose}
    >
      <div
        className="animate-sheet-rise relative my-auto w-full max-w-5xl bg-[#F7F5F0] text-[#181615] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar of monograph */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-[#DDD8CE] bg-[#F7F5F0]/95 px-6 py-4 backdrop-blur-sm sm:px-10">
          <div className="flex min-w-0 items-center gap-3 text-xs text-[#5C574F]">
            <span className="font-mono tracking-[0.1em]">{opera.accession}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{opera.era}</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span className="hidden tabular-nums sm:inline">{opera.premiereYear}</span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onToggleSave(opera.id)}
              className={`inline-flex min-h-[40px] items-center gap-2 border px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                isSaved
                  ? 'border-[#6E1D27] bg-[#6E1D27] text-[#F7F5F0]'
                  : 'border-[#C8C1B4] bg-transparent text-[#181615] hover:border-[#6E1D27] hover:text-[#6E1D27]'
              }`}
            >
              {isSaved ? <BookmarkCheck className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
              <span>{isSaved ? 'Salvata' : 'Salva nei preferiti'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Chiudi scheda"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#DDD8CE] text-[#181615] transition-colors hover:border-[#181615]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="px-6 py-8 sm:px-10 sm:py-12">
          {/* Header split */}
          <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="text-xs tracking-[0.14em] text-[#6E1D27] uppercase">
                  <button
                    type="button"
                    onClick={() => {
                      onFilterByComposer(opera.composerId);
                      onClose();
                    }}
                    className="underline-offset-4 hover:underline"
                  >
                    {opera.composer}
                  </button>
                </p>
                <h2
                  id="modal-opera-title"
                  className="mt-2 font-serif text-4xl leading-[1.08] font-medium text-[#181615] sm:text-5xl"
                >
                  {opera.title}
                </h2>
                <p className="mt-3 font-serif text-lg italic text-[#5C574F]">
                  {opera.subtitle}
                </p>
              </div>

              <p className="mt-6 max-w-prose text-[15px] leading-relaxed text-[#2C2926]">
                {opera.synopsisLead}
              </p>

              {/* Accession metadata dl */}
              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[#DDD8CE] pt-6 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.12em] text-[#787268] uppercase">Libretto</dt>
                  <dd className="mt-1 font-medium text-[#181615]">{opera.librettist}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.12em] text-[#787268] uppercase">Prima assoluta</dt>
                  <dd className="mt-1 font-medium tabular-nums text-[#181615]">{opera.premiereDate}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.12em] text-[#787268] uppercase">Teatro</dt>
                  <dd className="mt-1 font-medium text-[#181615]">
                    {opera.premiereTheater}, {opera.city}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.12em] text-[#787268] uppercase">Struttura e durata</dt>
                  <dd className="mt-1 font-medium tabular-nums text-[#181615]">
                    {opera.actsCount} {opera.actsCount === 1 ? 'atto' : 'atti'} · {opera.duration}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-6">
              <OperaMedia opera={opera} aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full" className="min-h-[260px]" priority />
              {opera.imageCaption && (
                <p className="mt-2 font-serif text-xs italic text-[#787268]">
                  {opera.imageCaption}
                </p>
              )}
            </div>
          </div>

          {/* Historical note */}
          <div className="mt-10 border-y border-[#DDD8CE] py-6">
            <p className="text-[11px] tracking-[0.14em] text-[#787268] uppercase">Nota storica</p>
            <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-[#3A3530]">
              {opera.historicalNote}
            </p>
          </div>

          {/* Act-by-Act Synopsis */}
          <section className="mt-10" aria-labelledby="trama-heading">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[11px] tracking-[0.14em] text-[#787268] uppercase">Drammaturgia</p>
                <h3 id="trama-heading" className="mt-1 font-serif text-3xl font-medium text-[#181615]">
                  Trama per atti
                </h3>
              </div>

              <div className="flex flex-wrap gap-1 border border-[#DDD8CE] bg-[#EFECE5] p-1">
                {opera.acts.map((act, idx) => (
                  <button
                    key={act.number}
                    type="button"
                    onClick={() => setActiveActIndex(idx)}
                    className={`min-h-[36px] px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                      activeActIndex === idx
                        ? 'bg-[#FFFFFF] text-[#181615] shadow-sm'
                        : 'text-[#5C574F] hover:text-[#181615]'
                    }`}
                  >
                    {act.number}
                  </button>
                ))}
              </div>
            </div>

            {currentAct && (
              <div className="mt-6 bg-[#FFFFFF] p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#EFECE5] pb-4">
                  <h4 className="font-serif text-2xl font-medium text-[#181615]">
                    {currentAct.number} — {currentAct.title}
                  </h4>
                  <span className="text-xs italic text-[#787268]">{currentAct.setting}</span>
                </div>
                <p className="mt-5 max-w-2xl text-[15px] leading-[1.75] text-[#2C2926]">
                  {currentAct.summary}
                </p>
              </div>
            )}
          </section>

          {/* Roles and Famous Arias */}
          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            <section className={arias.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12'}>
              <p className="text-[11px] tracking-[0.14em] text-[#787268] uppercase">Organico vocale</p>
              <h3 className="mt-1 font-serif text-3xl font-medium text-[#181615]">Personaggi principali</h3>

              <div className="mt-5 divide-y divide-[#DDD8CE] border-y border-[#DDD8CE]">
                {opera.roles.map((role) => (
                  <div key={role.name} className="grid gap-1 py-4 sm:grid-cols-12 sm:gap-4">
                    <div className="sm:col-span-4 font-serif text-lg font-medium text-[#181615]">
                      {role.name}
                    </div>
                    <div className="sm:col-span-3 text-xs tracking-[0.06em] text-[#6E1D27] sm:pt-1">
                      {role.voice}
                    </div>
                    <div className="sm:col-span-5 text-sm leading-relaxed text-[#5C574F]">
                      {role.description}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {arias.length > 0 && (
              <section className="lg:col-span-5">
                <p className="text-[11px] tracking-[0.14em] text-[#787268] uppercase">Ascolto guidato</p>
                <h3 className="mt-1 font-serif text-3xl font-medium text-[#181615]">Pagine celebri</h3>

                <div className="mt-5 space-y-4">
                  {arias.map((aria) => {
                    const isPlaying = playingAriaId === aria.id;
                    return (
                      <div key={aria.id} className="border border-[#DDD8CE] bg-[#FFFFFF] p-5">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="text-xs text-[#787268]">
                              {aria.act} · {aria.voiceType}
                            </p>
                            <h4 className="mt-1 font-serif text-2xl font-medium text-[#181615]">
                              {aria.title}
                            </h4>
                          </div>
                          <button
                            type="button"
                            onClick={() => onToggleAria(aria)}
                            aria-label={isPlaying ? `Ferma ${aria.title}` : `Ascolta tema di ${aria.title}`}
                            className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors ${
                              isPlaying
                                ? 'border-[#6E1D27] bg-[#6E1D27] text-[#F7F5F0]'
                                : 'border-[#C8C1B4] text-[#181615] hover:border-[#6E1D27] hover:text-[#6E1D27]'
                            }`}
                          >
                            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
                          </button>
                        </div>

                        <p className="mt-3 font-serif text-sm italic text-[#5C574F]">{aria.incipit}</p>
                        <p className="mt-2 text-xs leading-relaxed text-[#787268]">{aria.description}</p>

                        <div className="mt-4">
                          <div className="flex items-center justify-between text-[11px] text-[#787268]">
                            <span>Tema al pianoforte · {aria.tonality}</span>
                            <span>{isPlaying ? 'In ascolto' : aria.tempo.split('·')[0].trim()}</span>
                          </div>
                          <div className="mt-2 h-[2px] w-full bg-[#EFECE5]">
                            <div
                              className="h-full bg-[#6E1D27] transition-[width] duration-75"
                              style={{ width: isPlaying ? `${Math.round(playbackProgress * 100)}%` : '0%' }}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
