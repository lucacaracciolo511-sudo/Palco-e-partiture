import { useEffect } from 'react';
import { ArrowRight, Pause, Play, Trash2, X } from 'lucide-react';
import type { AriaItem, OperaWork } from '../data/operas';

interface FavoritesDrawerProps {
  open: boolean;
  savedOperas: OperaWork[];
  savedArias: AriaItem[];
  playingAriaId: string | null;
  onClose: () => void;
  onSelectOpera: (opera: OperaWork) => void;
  onRemoveOpera: (operaId: string) => void;
  onRemoveAria: (ariaId: string) => void;
  onToggleAria: (aria: AriaItem) => void;
}

export function FavoritesDrawer({
  open,
  savedOperas,
  savedArias,
  playingAriaId,
  onClose,
  onSelectOpera,
  onRemoveOpera,
  onRemoveAria,
  onToggleAria,
}: FavoritesDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const isEmpty = savedOperas.length === 0 && savedArias.length === 0;

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex justify-end bg-[#181615]/50 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Preferiti salvati"
      onClick={onClose}
    >
      <aside
        className="animate-drawer-in flex h-full w-full max-w-md flex-col bg-[#F7F5F0] text-[#181615] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#DDD8CE] px-6 py-5">
          <div>
            <p className="text-[11px] tracking-[0.14em] text-[#787268] uppercase">Archivio personale</p>
            <h2 className="mt-0.5 font-serif text-2xl font-medium">I tuoi preferiti</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi preferiti"
            className="inline-flex h-10 w-10 items-center justify-center border border-[#DDD8CE] text-[#181615] transition-colors hover:border-[#181615]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {isEmpty ? (
            <div className="py-12 text-center">
              <p className="font-serif text-2xl text-[#181615]">Nessun titolo salvato</p>
              <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-[#5C574F]">
                Esplora il repertorio e salva le opere o le arie che desideri ritrovare nella tua raccolta personale.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  document.getElementById('repertorio')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="mt-6 inline-flex min-h-[40px] items-center gap-2 bg-[#6E1D27] px-5 py-2 text-xs font-medium text-[#F7F5F0] transition-colors hover:bg-[#54141C]"
              >
                <span>Vai al repertorio</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              {savedOperas.length > 0 && (
                <section>
                  <div className="flex items-baseline justify-between border-b border-[#DDD8CE] pb-2">
                    <h3 className="text-[11px] tracking-[0.14em] text-[#787268] uppercase">
                      Opere ({savedOperas.length})
                    </h3>
                  </div>
                  <ul className="divide-y divide-[#DDD8CE]">
                    {savedOperas.map((opera) => (
                      <li key={opera.id} className="flex items-center justify-between gap-4 py-4">
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onSelectOpera(opera);
                          }}
                          className="min-w-0 flex-1 text-left group"
                        >
                          <p className="font-serif text-xl font-medium text-[#181615] group-hover:text-[#6E1D27] transition-colors">
                            {opera.title}
                          </p>
                          <p className="mt-0.5 text-xs text-[#5C574F]">
                            {opera.composer} · <span className="tabular-nums">{opera.premiereYear}</span>
                          </p>
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveOpera(opera.id)}
                          aria-label={`Rimuovi ${opera.title}`}
                          className="inline-flex h-9 w-9 shrink-0 items-center justify-center text-[#787268] transition-colors hover:text-[#6E1D27]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {savedArias.length > 0 && (
                <section>
                  <div className="flex items-baseline justify-between border-b border-[#DDD8CE] pb-2">
                    <h3 className="text-[11px] tracking-[0.14em] text-[#787268] uppercase">
                      Arie ({savedArias.length})
                    </h3>
                  </div>
                  <ul className="divide-y divide-[#DDD8CE]">
                    {savedArias.map((aria) => {
                      const isPlaying = playingAriaId === aria.id;
                      return (
                        <li key={aria.id} className="flex items-center gap-3 py-4">
                          <button
                            type="button"
                            onClick={() => onToggleAria(aria)}
                            aria-label={isPlaying ? `Ferma ${aria.title}` : `Ascolta ${aria.title}`}
                            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                              isPlaying
                                ? 'border-[#6E1D27] bg-[#6E1D27] text-[#F7F5F0]'
                                : 'border-[#C8C1B4] text-[#181615] hover:border-[#6E1D27]'
                            }`}
                          >
                            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="ml-0.5 h-3.5 w-3.5" />}
                          </button>
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-serif text-lg font-medium text-[#181615]">
                              {aria.title}
                            </p>
                            <p className="truncate text-xs text-[#5C574F]">
                              {aria.operaTitle} · {aria.composer}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveAria(aria.id)}
                            aria-label={`Rimuovi ${aria.title}`}
                            className="inline-flex h-9 w-9 shrink-0 items-center justify-center text-[#787268] transition-colors hover:text-[#6E1D27]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              )}
            </div>
          )}
        </div>

        <div className="border-t border-[#DDD8CE] px-6 py-4 text-xs text-[#787268]">
          I preferiti sono salvati localmente nel tuo browser.
        </div>
      </aside>
    </div>
  );
}
