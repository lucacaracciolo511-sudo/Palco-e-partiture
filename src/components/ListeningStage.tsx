import { useState } from 'react';
import {
  ArrowUpRight,
  Bookmark,
  BookmarkCheck,
  ListPlus,
  Pause,
  Play,
  Repeat,
  Shuffle,
  SkipBack,
  SkipForward,
} from 'lucide-react';
import type { AriaCollection, AriaTrack } from '../data/arias';
import { toSolfege, type SynthTimbre } from '../utils/audioMotif';
import { AriaCover } from './AriaCover';

interface ListeningStageProps {
  aria: AriaTrack;
  isPlaying: boolean;
  progress: number;
  activeNoteIndex: number | null;
  activeSolfege: string;
  tempoMultiplier: number;
  timbre: SynthTimbre;
  shuffleOn: boolean;
  repeatOn: boolean;
  isSaved: boolean;
  customCollections: AriaCollection[];
  onTogglePlay: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSeek: (ratio: number) => void;
  onChangeTempo: (mult: number) => void;
  onChangeTimbre: (timbre: SynthTimbre) => void;
  onToggleShuffle: () => void;
  onToggleRepeat: () => void;
  onToggleSave: () => void;
  onAddToCollection: (collectionId: string, ariaId: string) => void;
  onOpenOpera: (operaId: string) => void;
  canOpenOpera: boolean;
  onCreateCollectionPrompt: () => void;
}

type StageTab = 'libretto' | 'guida' | 'spartito';

const NOTE_VERTICAL_OFFSET: Record<string, number> = {
  D3: 92, E3: 88, F3: 84, G3: 80, A3: 76, B3: 72,
  C4: 68, D4: 64, E4: 60, F4: 56, 'F#4': 56, G4: 52, 'G#4': 52,
  A4: 48, 'A#4': 48, Bb4: 48, B4: 44,
  C5: 40, 'C#5': 40, Db5: 40, D5: 36, Eb5: 32, E5: 32, F5: 28,
};

export function ListeningStage({
  aria,
  isPlaying,
  progress,
  activeNoteIndex,
  activeSolfege,
  tempoMultiplier,
  timbre,
  shuffleOn,
  repeatOn,
  isSaved,
  customCollections,
  onTogglePlay,
  onPrev,
  onNext,
  onSeek,
  onChangeTempo,
  onChangeTimbre,
  onToggleShuffle,
  onToggleRepeat,
  onToggleSave,
  onAddToCollection,
  onOpenOpera,
  canOpenOpera,
  onCreateCollectionPrompt,
}: ListeningStageProps) {
  const [tab, setTab] = useState<StageTab>('libretto');
  const [pickerOpen, setPickerOpen] = useState(false);

  const activeVerseIdx =
    isPlaying && aria.verses.length > 0
      ? Math.min(aria.verses.length - 1, Math.floor(progress * aria.verses.length))
      : -1;

  const handleBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    onSeek(ratio);
  };

  const timbreOptions: { id: SynthTimbre; label: string }[] = [
    { id: 'pianoforte', label: 'Pianoforte' },
    { id: 'arpa', label: 'Arpa' },
    { id: 'flauto', label: 'Flauto' },
  ];

  const tempoOptions = [
    { value: 0.75, label: '0.75×' },
    { value: 1, label: '1×' },
    { value: 1.2, label: '1.2×' },
  ];

  return (
    <section
      id="sala"
      aria-label="Sala d'ascolto"
      className="border-b border-[#DDD8CE] bg-[#EFECE5]"
    >
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left: Artwork, title, playback deck */}
          <div className="lg:col-span-5">
            <AriaCover aria={aria} aspectClass="aspect-[4/3]" />

            <div className="mt-5 flex items-center justify-between gap-2 text-xs text-[#5C574F]">
              <span className="font-mono tracking-[0.08em]">{aria.catalogNo}</span>
              <span>
                {aria.voiceGroup} · <span className="tabular-nums">{aria.vocalRange}</span>
              </span>
            </div>

            <h1 className="mt-2 font-serif text-4xl leading-[1.06] font-medium text-[#181615] sm:text-[42px]">
              {aria.title}
            </h1>

            <p className="mt-1.5 text-sm text-[#5C574F]">
              {canOpenOpera ? (
                <button
                  type="button"
                  onClick={() => onOpenOpera(aria.operaId)}
                  className="font-medium text-[#6E1D27] underline-offset-4 hover:underline"
                >
                  {aria.operaTitle}
                </button>
              ) : (
                <span className="font-medium text-[#181615]">{aria.operaTitle}</span>
              )}
              <span aria-hidden="true"> · </span>
              <span>{aria.composer}</span>
              <span aria-hidden="true"> · </span>
              <span className="tabular-nums">{aria.year}</span>
            </p>

            {/* Seekable progress bar */}
            <div className="mt-6">
              <div
                role="slider"
                tabIndex={0}
                aria-label="Avanzamento del tema melodico"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(progress * 100)}
                onClick={handleBarClick}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowRight') onSeek(Math.min(0.95, progress + 0.1));
                  if (e.key === 'ArrowLeft') onSeek(Math.max(0, progress - 0.1));
                }}
                className="group relative flex h-5 cursor-pointer items-center"
              >
                <div className="h-[3px] w-full bg-[#D2CBC0]">
                  <div
                    className="h-full bg-[#6E1D27] transition-[width] duration-75"
                    style={{ width: `${Math.round(progress * 100)}%` }}
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="absolute h-3 w-3 -translate-x-1/2 rounded-full bg-[#6E1D27] transition-transform group-hover:scale-125"
                  style={{ left: `${Math.round(progress * 100)}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-[11px] text-[#787268]">
                <span>
                  {isPlaying && activeSolfege
                    ? `Nota: ${activeSolfege}`
                    : `Tema al ${timbre} · ${aria.tonality}`}
                </span>
                <span className="tabular-nums">{Math.round(progress * 100)}%</span>
              </div>
            </div>

            {/* Transport Controls */}
            <div className="mt-5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={onToggleShuffle}
                  aria-label="Riproduzione casuale"
                  aria-pressed={shuffleOn}
                  className={`inline-flex h-10 w-10 items-center justify-center transition-colors ${
                    shuffleOn ? 'text-[#6E1D27]' : 'text-[#787268] hover:text-[#181615]'
                  }`}
                >
                  <Shuffle className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Aria precedente"
                  className="inline-flex h-10 w-10 items-center justify-center text-[#181615] transition-colors hover:text-[#6E1D27]"
                >
                  <SkipBack className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={onTogglePlay}
                aria-label={isPlaying ? `Pausa ${aria.title}` : `Ascolta ${aria.title}`}
                className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#6E1D27] text-[#F7F5F0] transition-colors hover:bg-[#54141C]"
              >
                {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="ml-0.5 h-5 w-5" />}
              </button>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Aria successiva"
                  className="inline-flex h-10 w-10 items-center justify-center text-[#181615] transition-colors hover:text-[#6E1D27]"
                >
                  <SkipForward className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onToggleRepeat}
                  aria-label="Ripeti aria"
                  aria-pressed={repeatOn}
                  className={`inline-flex h-10 w-10 items-center justify-center transition-colors ${
                    repeatOn ? 'text-[#6E1D27]' : 'text-[#787268] hover:text-[#181615]'
                  }`}
                >
                  <Repeat className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Study controls: Timbre & Tempo */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#D2CBC0] pt-4">
              <div className="flex items-center gap-1" role="group" aria-label="Timbro strumento">
                {timbreOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChangeTimbre(opt.id)}
                    className={`min-h-[32px] px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                      timbre === opt.id
                        ? 'bg-[#181615] text-[#F7F5F0]'
                        : 'text-[#5C574F] hover:text-[#181615]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1" role="group" aria-label="Velocità di studio">
                {tempoOptions.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onChangeTempo(opt.value)}
                    className={`min-h-[32px] px-2.5 py-1 font-mono text-[11px] tabular-nums transition-colors ${
                      tempoMultiplier === opt.value
                        ? 'bg-[#181615] text-[#F7F5F0]'
                        : 'text-[#5C574F] hover:text-[#181615]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onToggleSave}
                className={`inline-flex min-h-[40px] items-center gap-2 border px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                  isSaved
                    ? 'border-[#6E1D27] bg-[#6E1D27] text-[#F7F5F0]'
                    : 'border-[#C8C1B4] text-[#181615] hover:border-[#6E1D27] hover:text-[#6E1D27]'
                }`}
              >
                {isSaved ? <BookmarkCheck className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
                <span>{isSaved ? 'Nei preferiti' : 'Salva aria'}</span>
              </button>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setPickerOpen((v) => !v)}
                  className="inline-flex min-h-[40px] items-center gap-2 border border-[#C8C1B4] px-4 py-2 text-xs font-medium whitespace-nowrap text-[#181615] transition-colors hover:border-[#181615]"
                >
                  <ListPlus className="h-3.5 w-3.5" />
                  <span>Aggiungi a raccolta</span>
                </button>

                {pickerOpen && (
                  <div className="animate-fade-in absolute left-0 z-30 mt-2 w-64 border border-[#C8C1B4] bg-[#FFFFFF] p-2 shadow-lg">
                    {customCollections.length === 0 ? (
                      <p className="px-3 py-2 text-xs text-[#787268]">
                        Nessuna raccolta personale creata.
                      </p>
                    ) : (
                      customCollections.map((col) => {
                        const included = col.ariaIds.includes(aria.id);
                        return (
                          <button
                            key={col.id}
                            type="button"
                            onClick={() => {
                              onAddToCollection(col.id, aria.id);
                              setPickerOpen(false);
                            }}
                            className="flex w-full items-center justify-between px-3 py-2 text-left text-xs text-[#181615] transition-colors hover:bg-[#EFECE5]"
                          >
                            <span className="truncate font-medium">{col.title}</span>
                            <span className="ml-2 shrink-0 text-[#6E1D27]">
                              {included ? 'Rimuovi' : 'Aggiungi'}
                            </span>
                          </button>
                        );
                      })
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setPickerOpen(false);
                        onCreateCollectionPrompt();
                      }}
                      className="mt-1 w-full border-t border-[#EFECE5] px-3 pt-2.5 pb-1.5 text-left text-xs font-medium text-[#6E1D27] hover:underline"
                    >
                      + Nuova raccolta personale
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: Libretto / Guida vocale / Spartito melodico */}
          <div className="flex flex-col bg-[#F7F5F0] p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DDD8CE] pb-4">
              <div className="flex gap-1" role="tablist" aria-label="Dettagli aria">
                {(
                  [
                    ['libretto', 'Libretto'],
                    ['guida', 'Guida vocale'],
                    ['spartito', 'Spartito'],
                  ] as [StageTab, string][]
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={tab === id}
                    onClick={() => setTab(id)}
                    className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                      tab === id
                        ? 'bg-[#181615] text-[#F7F5F0]'
                        : 'text-[#5C574F] hover:text-[#181615]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <span className="text-xs text-[#787268]">
                {aria.character} · {aria.act}
              </span>
            </div>

            {tab === 'libretto' && (
              <div className="mt-6">
                <p className="text-[11px] tracking-[0.14em] text-[#787268] uppercase">
                  Testo poetico d’ascolto
                </p>
                <div className="mt-5 space-y-2.5">
                  {aria.verses.map((line, i) => {
                    const isHighlighted = i === activeVerseIdx;
                    return (
                      <p
                        key={`${aria.id}-v-${i}`}
                        className={`font-serif text-xl leading-[1.45] transition-colors duration-200 sm:text-2xl ${
                          isHighlighted
                            ? 'font-semibold text-[#6E1D27]'
                            : activeVerseIdx === -1
                            ? 'text-[#181615]'
                            : 'text-[#787268]'
                        }`}
                      >
                        {line}
                      </p>
                    );
                  })}
                </div>
                <p className="mt-8 border-t border-[#DDD8CE] pt-4 text-xs leading-relaxed text-[#5C574F]">
                  {aria.description}
                </p>
              </div>
            )}

            {tab === 'guida' && (
              <div className="mt-6 space-y-6">
                <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-b border-[#DDD8CE] pb-6 text-sm sm:grid-cols-3">
                  <div>
                    <dt className="text-[11px] tracking-[0.12em] text-[#787268] uppercase">Registro</dt>
                    <dd className="mt-1 font-medium text-[#181615]">{aria.voiceType}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] tracking-[0.12em] text-[#787268] uppercase">Estensione</dt>
                    <dd className="mt-1 font-medium tabular-nums text-[#181615]">{aria.vocalRange}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] tracking-[0.12em] text-[#787268] uppercase">Tonalità</dt>
                    <dd className="mt-1 font-medium text-[#181615]">{aria.tonality}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] tracking-[0.12em] text-[#787268] uppercase">Andamento</dt>
                    <dd className="mt-1 font-medium text-[#181615]">{aria.tempo}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] tracking-[0.12em] text-[#787268] uppercase">Carattere</dt>
                    <dd className="mt-1 font-medium text-[#181615]">{aria.mood}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] tracking-[0.12em] text-[#787268] uppercase">Epoca</dt>
                    <dd className="mt-1 font-medium text-[#181615]">{aria.era}</dd>
                  </div>
                </dl>

                <div>
                  <p className="text-[11px] tracking-[0.14em] text-[#787268] uppercase">
                    Contesto scenico
                  </p>
                  <p className="mt-2 max-w-prose text-[15px] leading-[1.75] text-[#2C2926]">
                    {aria.description}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] tracking-[0.14em] text-[#6E1D27] uppercase">
                    Nota tecnica e interpretativa
                  </p>
                  <p className="mt-2 max-w-prose text-[15px] leading-[1.75] text-[#2C2926]">
                    {aria.vocalNote}
                  </p>
                </div>

                {canOpenOpera && (
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onOpenOpera(aria.operaId)}
                      className="inline-flex min-h-[40px] items-center gap-2 border border-[#181615] px-5 py-2 text-xs font-medium text-[#181615] transition-colors hover:bg-[#181615] hover:text-[#F7F5F0]"
                    >
                      <span>Apri scheda completa di {aria.operaTitle}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>
            )}

            {tab === 'spartito' && (
              <div className="mt-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-[11px] tracking-[0.14em] text-[#787268] uppercase">
                    Linea melodica in solfeggio italiano
                  </p>
                  <span className="font-mono text-[11px] tabular-nums text-[#5C574F]">
                    {Math.round(aria.bpm * tempoMultiplier)} BPM
                  </span>
                </div>

                {/* Minimal SVG 5-line musical staff */}
                <div className="mt-5 overflow-x-auto border border-[#DDD8CE] bg-[#FFFFFF] p-4">
                  <svg
                    viewBox={`0 0 ${Math.max(520, aria.motif.length * 46 + 40)} 116`}
                    className="h-32 w-full min-w-[520px]"
                    role="img"
                    aria-label={`Profilo melodico di ${aria.title}`}
                  >
                    {[32, 42, 52, 62, 72].map((y) => (
                      <line
                        key={y}
                        x1="12"
                        y1={y}
                        x2={Math.max(508, aria.motif.length * 46 + 28)}
                        y2={y}
                        stroke="#D6D0C4"
                        strokeWidth="1"
                      />
                    ))}

                    {aria.motif.map((step, i) => {
                      const x = 36 + i * 46;
                      const isActive = activeNoteIndex === i;
                      const isRest = step.note === 'REST';
                      const y = NOTE_VERTICAL_OFFSET[step.note] ?? 52;
                      return (
                        <g key={`${aria.id}-n-${i}`}>
                          {!isRest ? (
                            <>
                              <circle
                                cx={x}
                                cy={y}
                                r={isActive ? 7.5 : 5.5}
                                fill={isActive ? '#6E1D27' : '#181615'}
                              />
                              <text
                                x={x}
                                y={104}
                                textAnchor="middle"
                                fontSize="10"
                                fontFamily="DM Sans, sans-serif"
                                fill={isActive ? '#6E1D27' : '#5C574F'}
                                fontWeight={isActive ? '600' : '400'}
                              >
                                {toSolfege(step.note).replace(/\d$/, '')}
                              </text>
                            </>
                          ) : (
                            <text
                              x={x}
                              y={56}
                              textAnchor="middle"
                              fontSize="11"
                              fontFamily="IBM Plex Mono, monospace"
                              fill="#787268"
                            >
                              —
                            </text>
                          )}
                        </g>
                      );
                    })}
                  </svg>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {aria.motif.map((step, i) => {
                    const isActive = activeNoteIndex === i;
                    return (
                      <span
                        key={`${aria.id}-pill-${i}`}
                        className={`px-2 py-1 font-mono text-[11px] tabular-nums transition-colors ${
                          isActive
                            ? 'bg-[#6E1D27] text-[#F7F5F0]'
                            : 'bg-[#EFECE5] text-[#5C574F]'
                        }`}
                      >
                        {toSolfege(step.note)}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
