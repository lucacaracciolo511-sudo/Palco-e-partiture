import { useEffect, useState } from 'react';
import { Pause, Play, Plus, Trash2, X } from 'lucide-react';
import type { AriaCollection, AriaTrack } from '../data/arias';

interface CollectionsDrawerProps {
  open: boolean;
  savedArias: AriaTrack[];
  customCollections: AriaCollection[];
  allArias: AriaTrack[];
  playingAriaId: string | null;
  onClose: () => void;
  onPlayAria: (aria: AriaTrack) => void;
  onRemoveSavedAria: (ariaId: string) => void;
  onCreateCollection: (title: string, subtitle: string) => void;
  onDeleteCollection: (collectionId: string) => void;
  onPlayCollection: (collection: AriaCollection) => void;
}

export function CollectionsDrawer({
  open,
  savedArias,
  customCollections,
  allArias,
  playingAriaId,
  onClose,
  onPlayAria,
  onRemoveSavedAria,
  onCreateCollection,
  onDeleteCollection,
  onPlayCollection,
}: CollectionsDrawerProps) {
  const [newTitle, setNewTitle] = useState('');
  const [newSubtitle, setNewSubtitle] = useState('');

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newTitle.trim();
    if (!trimmed) return;
    onCreateCollection(trimmed, newSubtitle.trim() || 'Raccolta personale di arie liriche');
    setNewTitle('');
    setNewSubtitle('');
  };

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex justify-end bg-[#181615]/50 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Preferiti e raccolte"
      onClick={onClose}
    >
      <aside
        className="animate-drawer-in flex h-full w-full max-w-md flex-col bg-[#F7F5F0] text-[#181615] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#DDD8CE] px-6 py-5">
          <div>
            <p className="text-[11px] tracking-[0.14em] text-[#787268] uppercase">Archivio personale</p>
            <h2 className="mt-0.5 font-serif text-2xl font-medium">Preferiti e raccolte</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi raccolte"
            className="inline-flex h-10 w-10 items-center justify-center border border-[#DDD8CE] text-[#181615] transition-colors hover:border-[#181615]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-8 overflow-y-auto px-6 py-6">
          {/* Create collection form */}
          <form onSubmit={handleSubmit} className="border-b border-[#DDD8CE] pb-6">
            <p className="text-[11px] tracking-[0.14em] text-[#787268] uppercase">
              Nuova raccolta
            </p>
            <div className="mt-3 space-y-2.5">
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Nome raccolta (es. Per studiare)"
                aria-label="Nome della nuova raccolta"
                className="min-h-[40px] w-full border border-[#DDD8CE] bg-[#FFFFFF] px-3 py-2 text-sm text-[#181615] placeholder:text-[#787268] focus:border-[#6E1D27] focus:outline-none"
              />
              <input
                type="text"
                value={newSubtitle}
                onChange={(e) => setNewSubtitle(e.target.value)}
                placeholder="Breve descrizione (opzionale)"
                aria-label="Descrizione della nuova raccolta"
                className="min-h-[40px] w-full border border-[#DDD8CE] bg-[#FFFFFF] px-3 py-2 text-sm text-[#181615] placeholder:text-[#787268] focus:border-[#6E1D27] focus:outline-none"
              />
              <button
                type="submit"
                disabled={!newTitle.trim()}
                className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 bg-[#6E1D27] px-4 py-2 text-xs font-medium text-[#F7F5F0] transition-colors hover:bg-[#54141C] disabled:opacity-40"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Crea raccolta</span>
              </button>
            </div>
          </form>

          {/* Custom collections */}
          {customCollections.length > 0 && (
            <section>
              <h3 className="border-b border-[#DDD8CE] pb-2 text-[11px] tracking-[0.14em] text-[#787268] uppercase">
                Le tue raccolte ({customCollections.length})
              </h3>
              <ul className="divide-y divide-[#DDD8CE]">
                {customCollections.map((col) => {
                  const firstValid = allArias.find((a) => col.ariaIds.includes(a.id));
                  return (
                    <li key={col.id} className="flex items-center justify-between gap-3 py-4">
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-serif text-xl font-medium text-[#181615]">
                          {col.title}
                        </p>
                        <p className="mt-0.5 text-xs text-[#5C574F] tabular-nums">
                          {col.ariaIds.length} {col.ariaIds.length === 1 ? 'aria' : 'arie'}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        {firstValid && (
                          <button
                            type="button"
                            onClick={() => {
                              onPlayCollection(col);
                              onClose();
                            }}
                            aria-label={`Ascolta ${col.title}`}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#C8C1B4] text-[#181615] hover:border-[#6E1D27] hover:text-[#6E1D27]"
                          >
                            <Play className="ml-0.5 h-3.5 w-3.5" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onDeleteCollection(col.id)}
                          aria-label={`Elimina ${col.title}`}
                          className="inline-flex h-9 w-9 items-center justify-center text-[#787268] hover:text-[#6E1D27]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {/* Saved favorite arias */}
          <section>
            <h3 className="border-b border-[#DDD8CE] pb-2 text-[11px] tracking-[0.14em] text-[#787268] uppercase">
              Arie preferite ({savedArias.length})
            </h3>
            {savedArias.length === 0 ? (
              <p className="py-6 text-sm leading-relaxed text-[#5C574F]">
                Nessuna aria salvata. Usa il pulsante «Salva aria» o il segnalibro accanto a ogni brano per conservarlo qui.
              </p>
            ) : (
              <ul className="divide-y divide-[#DDD8CE]">
                {savedArias.map((aria) => {
                  const isPlaying = playingAriaId === aria.id;
                  return (
                    <li key={aria.id} className="flex items-center gap-3 py-4">
                      <button
                        type="button"
                        onClick={() => {
                          onPlayAria(aria);
                          onClose();
                        }}
                        aria-label={isPlaying ? `Pausa ${aria.title}` : `Ascolta ${aria.title}`}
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
                        onClick={() => onRemoveSavedAria(aria.id)}
                        aria-label={`Rimuovi ${aria.title}`}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center text-[#787268] hover:text-[#6E1D27]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>

        <div className="border-t border-[#DDD8CE] px-6 py-4 text-xs text-[#787268]">
          Preferiti e raccolte sono salvati localmente nel tuo browser.
        </div>
      </aside>
    </div>
  );
}
