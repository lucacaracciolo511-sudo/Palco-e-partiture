import { Pause, Play, SkipBack, SkipForward } from 'lucide-react';
import type { AriaTrack } from '../data/arias';

interface AriaMiniPlayerProps {
  aria: AriaTrack;
  isPlaying: boolean;
  progress: number;
  activeSolfege: string;
  onTogglePlay: () => void;
  onPrev: () => void;
  onNext: () => void;
  onScrollToStage: () => void;
}

export function AriaMiniPlayer({
  aria,
  isPlaying,
  progress,
  activeSolfege,
  onTogglePlay,
  onPrev,
  onNext,
  onScrollToStage,
}: AriaMiniPlayerProps) {
  return (
    <div
      role="region"
      aria-label="Controlli di riproduzione"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#C8C1B4] bg-[#181615] text-[#F7F5F0]"
    >
      <div className="h-[2px] w-full bg-[#3A3530]">
        <div
          className="h-full bg-[#D9B66C] transition-[width] duration-75"
          style={{ width: `${Math.round(progress * 100)}%` }}
        />
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2.5 sm:px-8">
        <button
          type="button"
          onClick={onScrollToStage}
          className="min-w-0 flex-1 text-left"
        >
          <p className="truncate font-serif text-lg leading-tight text-[#F7F5F0]">
            {aria.title}{' '}
            <span className="text-sm italic text-[#C8C1B4]">— {aria.composer}</span>
          </p>
          <p className="truncate text-[11px] text-[#C8C1B4]">
            {aria.operaTitle} · {aria.voiceGroup}
            {isPlaying && activeSolfege ? ` · Nota ${activeSolfege}` : ''}
          </p>
        </button>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={onPrev}
            aria-label="Aria precedente"
            className="inline-flex h-9 w-9 items-center justify-center text-[#E5E0D6] transition-colors hover:text-[#FFFFFF]"
          >
            <SkipBack className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? `Pausa ${aria.title}` : `Ascolta ${aria.title}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F7F5F0] text-[#181615] transition-colors hover:bg-[#E6D5B3]"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onNext}
            aria-label="Aria successiva"
            className="inline-flex h-9 w-9 items-center justify-center text-[#E5E0D6] transition-colors hover:text-[#FFFFFF]"
          >
            <SkipForward className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
