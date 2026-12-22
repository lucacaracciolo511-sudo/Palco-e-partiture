import { Square } from 'lucide-react';
import type { AriaItem } from '../data/operas';

interface MiniPlayerBarProps {
  aria: AriaItem | null;
  progress: number;
  onStop: () => void;
  onOpenOpera: (operaId: string) => void;
}

export function MiniPlayerBar({ aria, progress, onStop, onOpenOpera }: MiniPlayerBarProps) {
  if (!aria) return null;

  return (
    <div
      role="region"
      aria-label="Lettore tema al pianoforte"
      className="animate-sheet-rise fixed inset-x-0 bottom-0 z-40 border-t border-[#C8C1B4] bg-[#181615] text-[#F7F5F0]"
    >
      <div className="h-[2px] w-full bg-[#3A3530]">
        <div
          className="h-full bg-[#D9B66C] transition-[width] duration-75"
          style={{ width: `${Math.round(progress * 100)}%` }}
        />
      </div>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2.5 sm:px-8">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 text-xs text-[#C8C1B4]">
            <span className="truncate">Tema al pianoforte</span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onOpenOpera(aria.operaId)}
              className="truncate text-[#F7F5F0] underline-offset-4 hover:underline"
            >
              {aria.operaTitle}
            </button>
          </div>
          <p className="truncate font-serif text-lg leading-tight text-[#F7F5F0]">
            {aria.title} <span className="text-sm italic text-[#C8C1B4]">— {aria.composer}</span>
          </p>
        </div>

        <button
          type="button"
          onClick={onStop}
          className="inline-flex min-h-[38px] shrink-0 items-center gap-2 border border-[#5C574F] px-3.5 py-1.5 text-xs font-medium whitespace-nowrap text-[#F7F5F0] transition-colors hover:border-[#F7F5F0]"
        >
          <Square className="h-3 w-3 fill-current" />
          <span>Interrompi</span>
        </button>
      </div>
    </div>
  );
}
