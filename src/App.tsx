import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Bookmark,
  BookmarkCheck,
  Menu,
  Pause,
  Play,
  Plus,
  Search,
  X,
} from 'lucide-react';
import {
  ARIA_TRACKS,
  formatSeconds,
  INITIAL_COLLECTIONS,
  type AriaCollection,
  type AriaMood,
  type AriaTrack,
  type VoiceGroup,
} from './data/arias';
import {
  ARIAS as OPERA_ARIAS,
  COMPOSERS,
  OPERAS,
  type AriaItem,
  type OperaEra,
  type OperaWork,
} from './data/operas';
import { playAriaMotif, stopAriaMotif, type SynthTimbre } from './utils/audioMotif';
import { ListeningStage } from './components/ListeningStage';
import { CollectionsDrawer } from './components/CollectionsDrawer';
import { AriaMiniPlayer } from './components/AriaMiniPlayer';
import { OperaDetailModal } from './components/OperaDetailModal';

type VoiceFilter = 'Tutte' | VoiceGroup;
type MoodFilter = 'Tutti' | AriaMood;
type EraFilter = 'Tutte' | OperaEra;
type SortKey = 'year-desc' | 'year-asc' | 'title' | 'duration';

const STORAGE_SAVED_ARIAS = 'palco_partitura_aria_favorites';
const STORAGE_CUSTOM_COLLECTIONS = 'palco_partitura_custom_collections';
const STORAGE_SAVED_OPERAS = 'palco_partitura_saved_operas';

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Active listening state
  const [currentAriaId, setCurrentAriaId] = useState<string>(ARIA_TRACKS[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeNoteIndex, setActiveNoteIndex] = useState<number | null>(null);
  const [activeSolfege, setActiveSolfege] = useState('');
  const [tempoMultiplier, setTempoMultiplier] = useState(1);
  const [timbre, setTimbre] = useState<SynthTimbre>('pianoforte');
  const [shuffleOn, setShuffleOn] = useState(false);
  const [repeatOn, setRepeatOn] = useState(false);
  const [queueIds, setQueueIds] = useState<string[]>(() => ARIA_TRACKS.map((a) => a.id));

  // Keep latest flags in refs for completion callbacks
  const repeatRef = useRef(repeatOn);
  const shuffleRef = useRef(shuffleOn);
  const queueRef = useRef(queueIds);
  const tempoRef = useRef(tempoMultiplier);
  const timbreRef = useRef(timbre);
  repeatRef.current = repeatOn;
  shuffleRef.current = shuffleOn;
  queueRef.current = queueIds;
  tempoRef.current = tempoMultiplier;
  timbreRef.current = timbre;

  // Catalog filters
  const [voiceFilter, setVoiceFilter] = useState<VoiceFilter>('Tutte');
  const [moodFilter, setMoodFilter] = useState<MoodFilter>('Tutti');
  const [eraFilter, setEraFilter] = useState<EraFilter>('Tutte');
  const [composerFilter, setComposerFilter] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortKey>('year-desc');

  // Modals / Drawers / Composers
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedOpera, setSelectedOpera] = useState<OperaWork | null>(null);
  const [activeComposerId, setActiveComposerId] = useState<string>(COMPOSERS[0].id);

  // Persisted collections & favorites
  const [savedAriaIds, setSavedAriaIds] = useState<string[]>(() =>
    readJson<string[]>(STORAGE_SAVED_ARIAS, [])
  );
  const [savedOperaIds, setSavedOperaIds] = useState<string[]>(() =>
    readJson<string[]>(STORAGE_SAVED_OPERAS, [])
  );
  const [customCollections, setCustomCollections] = useState<AriaCollection[]>(() =>
    readJson<AriaCollection[]>(STORAGE_CUSTOM_COLLECTIONS, [])
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_SAVED_ARIAS, JSON.stringify(savedAriaIds));
    } catch {
      // ignore storage errors
    }
  }, [savedAriaIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_SAVED_OPERAS, JSON.stringify(savedOperaIds));
    } catch {
      // ignore storage errors
    }
  }, [savedOperaIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_CUSTOM_COLLECTIONS, JSON.stringify(customCollections));
    } catch {
      // ignore storage errors
    }
  }, [customCollections]);

  useEffect(() => {
    return () => stopAriaMotif();
  }, []);

  const currentAria = useMemo(
    () => ARIA_TRACKS.find((a) => a.id === currentAriaId) ?? ARIA_TRACKS[0],
    [currentAriaId]
  );

  const startTrack = useCallback(
    (aria: AriaTrack, startRatio = 0, overrideTempo?: number, overrideTimbre?: SynthTimbre) => {
      setCurrentAriaId(aria.id);
      setIsPlaying(true);
      setProgress(startRatio);
      if (startRatio === 0) {
        setActiveNoteIndex(null);
        setActiveSolfege('');
      }

      playAriaMotif(
        aria,
        {
          onProgress: (ratio) => setProgress(ratio),
          onNote: (_note, solfege, idx) => {
            setActiveNoteIndex(idx);
            setActiveSolfege(solfege);
          },
          onComplete: () => {
            if (repeatRef.current) {
              startTrack(aria, 0);
              return;
            }
            const q = queueRef.current;
            if (q.length > 1) {
              let nextId = q[0];
              if (shuffleRef.current) {
                const others = q.filter((id) => id !== aria.id);
                nextId = others[Math.floor(Math.random() * others.length)] ?? aria.id;
              } else {
                const pos = q.indexOf(aria.id);
                nextId = q[(pos + 1) % q.length];
              }
              const nextTrack = ARIA_TRACKS.find((t) => t.id === nextId);
              if (nextTrack) {
                startTrack(nextTrack, 0);
                return;
              }
            }
            setIsPlaying(false);
            setProgress(0);
            setActiveNoteIndex(null);
            setActiveSolfege('');
          },
        },
        {
          tempoMultiplier: overrideTempo ?? tempoRef.current,
          timbre: overrideTimbre ?? timbreRef.current,
          startRatio,
        }
      );
    },
    []
  );

  const handleTogglePlay = () => {
    if (isPlaying) {
      stopAriaMotif();
      setIsPlaying(false);
      return;
    }
    startTrack(currentAria, progress >= 0.96 ? 0 : progress);
  };

  const handleSelectAndPlayAria = (aria: AriaTrack, scrollToStage = false) => {
    if (currentAria.id === aria.id && isPlaying) {
      stopAriaMotif();
      setIsPlaying(false);
      return;
    }
    startTrack(aria, currentAria.id === aria.id && progress < 0.96 ? progress : 0);
    if (scrollToStage) {
      document.getElementById('sala')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    const q = queueIds.length > 0 ? queueIds : ARIA_TRACKS.map((a) => a.id);
    const pos = q.indexOf(currentAria.id);
    const prevId = q[(pos - 1 + q.length) % q.length];
    const target = ARIA_TRACKS.find((a) => a.id === prevId) ?? ARIA_TRACKS[0];
    startTrack(target, 0);
  };

  const handleNext = () => {
    const q = queueIds.length > 0 ? queueIds : ARIA_TRACKS.map((a) => a.id);
    let nextId: string;
    if (shuffleOn && q.length > 1) {
      const others = q.filter((id) => id !== currentAria.id);
      nextId = others[Math.floor(Math.random() * others.length)] ?? q[0];
    } else {
      const pos = q.indexOf(currentAria.id);
      nextId = q[(pos + 1) % q.length];
    }
    const target = ARIA_TRACKS.find((a) => a.id === nextId) ?? ARIA_TRACKS[0];
    startTrack(target, 0);
  };

  const handleSeek = (ratio: number) => {
    const clamped = Math.max(0, Math.min(0.95, ratio));
    setProgress(clamped);
    if (isPlaying) {
      startTrack(currentAria, clamped);
    }
  };

  const handleChangeTempo = (mult: number) => {
    setTempoMultiplier(mult);
    if (isPlaying) {
      startTrack(currentAria, progress >= 0.95 ? 0 : progress, mult, timbre);
    }
  };

  const handleChangeTimbre = (nextTimbre: SynthTimbre) => {
    setTimbre(nextTimbre);
    if (isPlaying) {
      startTrack(currentAria, progress >= 0.95 ? 0 : progress, tempoMultiplier, nextTimbre);
    }
  };

  const toggleSaveAria = (ariaId: string) => {
    setSavedAriaIds((prev) =>
      prev.includes(ariaId) ? prev.filter((id) => id !== ariaId) : [...prev, ariaId]
    );
  };

  const toggleSaveOpera = (operaId: string) => {
    setSavedOperaIds((prev) =>
      prev.includes(operaId) ? prev.filter((id) => id !== operaId) : [...prev, operaId]
    );
  };

  const handleCreateCollection = (title: string, subtitle: string) => {
    const newCol: AriaCollection = {
      id: `custom-${Date.now()}`,
      title,
      subtitle,
      ariaIds: [],
      isCustom: true,
    };
    setCustomCollections((prev) => [newCol, ...prev]);
  };

  const handleDeleteCollection = (collectionId: string) => {
    setCustomCollections((prev) => prev.filter((c) => c.id !== collectionId));
  };

  const handleToggleAriaInCollection = (collectionId: string, ariaId: string) => {
    setCustomCollections((prev) =>
      prev.map((col) => {
        if (col.id !== collectionId) return col;
        const exists = col.ariaIds.includes(ariaId);
        return {
          ...col,
          ariaIds: exists ? col.ariaIds.filter((id) => id !== ariaId) : [...col.ariaIds, ariaId],
        };
      })
    );
  };

  const handlePlayCollection = (collection: AriaCollection) => {
    const validIds = collection.ariaIds.filter((id) => ARIA_TRACKS.some((a) => a.id === id));
    if (validIds.length === 0) return;
    setQueueIds(validIds);
    const first = ARIA_TRACKS.find((a) => a.id === validIds[0]);
    if (first) {
      startTrack(first, 0);
      document.getElementById('sala')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openOperaById = (operaId: string) => {
    const found = OPERAS.find((o) => o.id === operaId);
    if (found) setSelectedOpera(found);
  };

  const handleToggleModalAria = (ariaItem: AriaItem) => {
    const track = ARIA_TRACKS.find((a) => a.id === ariaItem.id);
    if (track) handleSelectAndPlayAria(track, false);
  };

  const handleFilterByComposer = (composerId: string) => {
    setVoiceFilter('Tutte');
    setMoodFilter('Tutti');
    setEraFilter('Tutte');
    setSearchQuery('');
    setComposerFilter(composerId);
    setActiveComposerId(composerId);
    document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
  };

  const resetFilters = () => {
    setVoiceFilter('Tutte');
    setMoodFilter('Tutti');
    setEraFilter('Tutte');
    setComposerFilter(null);
    setSearchQuery('');
    setSortBy('year-desc');
  };

  const filteredArias = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = ARIA_TRACKS.filter((aria) => {
      if (voiceFilter !== 'Tutte' && aria.voiceGroup !== voiceFilter) return false;
      if (moodFilter !== 'Tutti' && aria.mood !== moodFilter) return false;
      if (eraFilter !== 'Tutte' && aria.era !== eraFilter) return false;
      if (composerFilter && aria.composerId !== composerFilter) return false;
      if (!q) return true;
      return (
        aria.title.toLowerCase().includes(q) ||
        aria.operaTitle.toLowerCase().includes(q) ||
        aria.composer.toLowerCase().includes(q) ||
        aria.character.toLowerCase().includes(q) ||
        aria.incipit.toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'year-desc') return b.year - a.year;
      if (sortBy === 'year-asc') return a.year - b.year;
      if (sortBy === 'duration') return a.durationSec - b.durationSec;
      return a.title.localeCompare(b.title, 'it');
    });
  }, [voiceFilter, moodFilter, eraFilter, composerFilter, searchQuery, sortBy]);

  const savedArias = useMemo(
    () => ARIA_TRACKS.filter((a) => savedAriaIds.includes(a.id)),
    [savedAriaIds]
  );
  const selectedOperaArias = useMemo(
    () => (selectedOpera ? OPERA_ARIAS.filter((a) => a.operaId === selectedOpera.id) : []),
    [selectedOpera]
  );
  const activeComposer = COMPOSERS.find((c) => c.id === activeComposerId) ?? COMPOSERS[0];
  const filteredComposerObj = composerFilter ? COMPOSERS.find((c) => c.id === composerFilter) : null;

  const voiceOptions: VoiceFilter[] = ['Tutte', 'Soprano', 'Mezzosoprano', 'Tenore', 'Baritono', 'Basso'];
  const moodOptions: MoodFilter[] = ['Tutti', 'Drammatica', 'Romantica', 'Brillante', 'Elegiaca'];
  const allCollections = [...customCollections, ...INITIAL_COLLECTIONS];

  return (
    <div className="min-h-screen bg-[#F7F5F0] pb-20 text-[#181615]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 border-b border-[#DDD8CE] bg-[#F7F5F0]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
          <a
            href="#sala"
            className="shrink-0 font-serif text-2xl font-semibold tracking-tight whitespace-nowrap text-[#181615]"
          >
            Palco &amp; Partitura
          </a>

          <nav
            aria-label="Navigazione principale"
            className="hidden items-center gap-7 text-sm font-medium text-[#5C574F] md:flex"
          >
            <a href="#sala" className="shrink-0 whitespace-nowrap underline-offset-4 transition-colors hover:text-[#181615] hover:underline">
              Sala d’ascolto
            </a>
            <a href="#catalogo" className="shrink-0 whitespace-nowrap underline-offset-4 transition-colors hover:text-[#181615] hover:underline">
              Catalogo
            </a>
            <a href="#raccolte" className="shrink-0 whitespace-nowrap underline-offset-4 transition-colors hover:text-[#181615] hover:underline">
              Raccolte
            </a>
            <a href="#compositori" className="shrink-0 whitespace-nowrap underline-offset-4 transition-colors hover:text-[#181615] hover:underline">
              Compositori
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-2 bg-[#6E1D27] px-4 py-2 text-xs font-medium whitespace-nowrap text-[#F7F5F0] transition-colors hover:bg-[#54141C]"
            >
              <span>Preferiti</span>
              <span className="tabular-nums opacity-90">({savedAriaIds.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Chiudi menu' : 'Apri menu'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-10 w-10 items-center justify-center border border-[#DDD8CE] text-[#181615] md:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Navigazione mobile"
            className="border-t border-[#DDD8CE] bg-[#F7F5F0] px-5 py-3 md:hidden"
          >
            <div className="flex flex-col divide-y divide-[#EFECE5] text-sm font-medium text-[#181615]">
              {[
                ['#sala', 'Sala d’ascolto'],
                ['#catalogo', 'Catalogo'],
                ['#raccolte', 'Raccolte'],
                ['#compositori', 'Compositori'],
              ].map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 hover:text-[#6E1D27]"
                >
                  {label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* Flagship Listening Stage */}
        <ListeningStage
          aria={currentAria}
          isPlaying={isPlaying}
          progress={progress}
          activeNoteIndex={activeNoteIndex}
          activeSolfege={activeSolfege}
          tempoMultiplier={tempoMultiplier}
          timbre={timbre}
          shuffleOn={shuffleOn}
          repeatOn={repeatOn}
          isSaved={savedAriaIds.includes(currentAria.id)}
          customCollections={customCollections}
          onTogglePlay={handleTogglePlay}
          onPrev={handlePrev}
          onNext={handleNext}
          onSeek={handleSeek}
          onChangeTempo={handleChangeTempo}
          onChangeTimbre={handleChangeTimbre}
          onToggleShuffle={() => setShuffleOn((v) => !v)}
          onToggleRepeat={() => setRepeatOn((v) => !v)}
          onToggleSave={() => toggleSaveAria(currentAria.id)}
          onAddToCollection={handleToggleAriaInCollection}
          onOpenOpera={openOperaById}
          canOpenOpera={OPERAS.some(
            (o) => o.id === currentAria.operaId && o.title === currentAria.operaTitle
          )}
          onCreateCollectionPrompt={() => setDrawerOpen(true)}
        />

        {/* Aria Catalog with Voice & Mood Filters */}
        <section id="catalogo" aria-labelledby="catalogo-heading" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <div className="flex flex-col gap-4 border-b border-[#DDD8CE] pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs tracking-[0.16em] text-[#6E1D27] uppercase">Repertorio vocale</p>
              <h2 id="catalogo-heading" className="mt-1.5 font-serif text-4xl font-medium text-[#181615] sm:text-5xl">
                Catalogo delle arie
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#5C574F]">
              Filtra per registro vocale, atmosfera o epoca. Ogni brano include libretto sincronizzato, estensione vocale e riduzione melodica ascoltabile.
            </p>
          </div>

          {/* Filter Toolbar */}
          <div className="mt-7 space-y-4">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div
                className="flex flex-wrap gap-1 border border-[#DDD8CE] bg-[#EFECE5] p-1"
                role="tablist"
                aria-label="Filtra per registro vocale"
              >
                {voiceOptions.map((voice) => (
                  <button
                    key={voice}
                    type="button"
                    role="tab"
                    aria-selected={voiceFilter === voice}
                    onClick={() => setVoiceFilter(voice)}
                    className={`min-h-[36px] shrink-0 px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                      voiceFilter === voice
                        ? 'bg-[#FFFFFF] text-[#181615] shadow-sm'
                        : 'text-[#5C574F] hover:text-[#181615]'
                    }`}
                  >
                    {voice}
                  </button>
                ))}
              </div>

              <div className="relative w-full lg:w-72">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#787268]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cerca aria, verso, opera, autore…"
                  aria-label="Cerca nel catalogo delle arie"
                  className="min-h-[40px] w-full border border-[#DDD8CE] bg-[#FFFFFF] py-2 pr-3 pl-9 text-sm text-[#181615] placeholder:text-[#787268] focus:border-[#6E1D27] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EFECE5] pb-4">
              <div className="flex flex-wrap items-center gap-3">
                <label className="flex items-center gap-2 text-xs text-[#5C574F]">
                  <span>Atmosfera</span>
                  <select
                    value={moodFilter}
                    onChange={(e) => setMoodFilter(e.target.value as MoodFilter)}
                    className="min-h-[36px] border border-[#DDD8CE] bg-[#FFFFFF] px-2.5 py-1 text-xs font-medium text-[#181615] focus:border-[#6E1D27] focus:outline-none"
                  >
                    {moodOptions.map((m) => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </label>

                <label className="flex items-center gap-2 text-xs text-[#5C574F]">
                  <span>Epoca</span>
                  <select
                    value={eraFilter}
                    onChange={(e) => setEraFilter(e.target.value as EraFilter)}
                    className="min-h-[36px] border border-[#DDD8CE] bg-[#FFFFFF] px-2.5 py-1 text-xs font-medium text-[#181615] focus:border-[#6E1D27] focus:outline-none"
                  >
                    {(['Tutte', 'Classico', 'Belcanto', 'Romantico', 'Verismo'] as EraFilter[]).map((e) => (
                      <option key={e} value={e}>{e}</option>
                    ))}
                  </select>
                </label>

                <label className="flex items-center gap-2 text-xs text-[#5C574F]">
                  <span>Ordina</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortKey)}
                    className="min-h-[36px] border border-[#DDD8CE] bg-[#FFFFFF] px-2.5 py-1 text-xs font-medium text-[#181615] focus:border-[#6E1D27] focus:outline-none"
                  >
                    <option value="year-desc">Anno: più recenti</option>
                    <option value="year-asc">Anno: più antiche</option>
                    <option value="title">Titolo: A–Z</option>
                    <option value="duration">Durata</option>
                  </select>
                </label>
              </div>

              <div className="flex items-center gap-4 text-xs text-[#5C574F]">
                <span className="tabular-nums">
                  {filteredArias.length} {filteredArias.length === 1 ? 'aria' : 'arie'}
                </span>
                {(voiceFilter !== 'Tutte' || moodFilter !== 'Tutti' || eraFilter !== 'Tutte' || composerFilter || searchQuery.trim()) && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="font-medium text-[#6E1D27] underline-offset-4 hover:underline"
                  >
                    Ripristina filtri
                  </button>
                )}
              </div>
            </div>

            {filteredComposerObj && (
              <div className="flex items-center justify-between border-b border-[#DDD8CE] pb-3 text-sm text-[#5C574F]">
                <span>
                  Compositore selezionato: <strong className="font-medium text-[#181615]">{filteredComposerObj.name}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setComposerFilter(null)}
                  className="text-xs font-medium text-[#6E1D27] hover:underline"
                >
                  Mostra tutti
                </button>
              </div>
            )}
          </div>

          {/* Broadsheet Track List */}
          {filteredArias.length === 0 ? (
            <div className="mt-8 border border-[#DDD8CE] bg-[#FFFFFF] px-6 py-16 text-center">
              <p className="font-serif text-3xl text-[#181615]">Nessuna aria trovata</p>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#5C574F]">
                Modifica i filtri di registro vocale o prova a cercare un altro titolo, personaggio o compositore.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 inline-flex min-h-[40px] items-center bg-[#6E1D27] px-5 py-2 text-xs font-medium text-[#F7F5F0] hover:bg-[#54141C]"
              >
                Mostra tutte le arie
              </button>
            </div>
          ) : (
            <div className="mt-4 divide-y divide-[#DDD8CE] border-b border-[#DDD8CE]">
              {filteredArias.map((aria, idx) => {
                const isCurrent = currentAria.id === aria.id;
                const isRowPlaying = isCurrent && isPlaying;
                const isSaved = savedAriaIds.includes(aria.id);
                return (
                  <div
                    key={aria.id}
                    className={`grid gap-4 px-2 py-5 transition-colors sm:grid-cols-12 sm:items-center ${
                      isCurrent ? 'bg-[#EFECE5]/65' : 'hover:bg-[#EFECE5]/40'
                    }`}
                  >
                    <div className="flex items-center gap-4 sm:col-span-5">
                      <button
                        type="button"
                        onClick={() => {
                          setQueueIds(filteredArias.map((a) => a.id));
                          handleSelectAndPlayAria(aria, false);
                        }}
                        aria-label={isRowPlaying ? `Pausa ${aria.title}` : `Ascolta ${aria.title}`}
                        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          isRowPlaying
                            ? 'border-[#6E1D27] bg-[#6E1D27] text-[#F7F5F0]'
                            : isCurrent
                            ? 'border-[#6E1D27] text-[#6E1D27]'
                            : 'border-[#C8C1B4] text-[#181615] hover:border-[#6E1D27] hover:text-[#6E1D27]'
                        }`}
                      >
                        {isRowPlaying ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
                      </button>

                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-[11px] text-[#787268]">
                          <span className="font-mono tabular-nums">{String(idx + 1).padStart(2, '0')}</span>
                          <span aria-hidden="true">·</span>
                          <span>{aria.mood}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{aria.tonality}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setCurrentAriaId(aria.id);
                            setQueueIds(filteredArias.map((a) => a.id));
                            document.getElementById('sala')?.scrollIntoView({ behavior: 'smooth' });
                          }}
                          className={`mt-0.5 block truncate text-left font-serif text-2xl font-medium transition-colors ${
                            isCurrent ? 'text-[#6E1D27]' : 'text-[#181615] hover:text-[#6E1D27]'
                          }`}
                        >
                          {aria.title}
                        </button>
                      </div>
                    </div>

                    <div className="sm:col-span-4">
                      <p className="text-sm text-[#181615]">
                        {OPERAS.some((o) => o.id === aria.operaId && o.title === aria.operaTitle) ? (
                          <button
                            type="button"
                            onClick={() => openOperaById(aria.operaId)}
                            className="underline-offset-4 hover:text-[#6E1D27] hover:underline"
                          >
                            {aria.operaTitle}
                          </button>
                        ) : (
                          <span>{aria.operaTitle}</span>
                        )}
                        <span className="text-[#787268]"> · {aria.composer}</span>
                      </p>
                      <p className="mt-0.5 truncate font-serif text-sm italic text-[#5C574F]">
                        {aria.incipit}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-4 sm:col-span-3 sm:justify-end">
                      <div className="text-left text-xs text-[#5C574F] sm:text-right">
                        <p>{aria.voiceGroup}</p>
                        <p className="mt-0.5 font-mono text-[11px] tabular-nums text-[#787268]">
                          {aria.vocalRange} · {formatSeconds(aria.durationSec)}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleSaveAria(aria.id)}
                        aria-label={isSaved ? `Rimuovi ${aria.title}` : `Salva ${aria.title}`}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#DDD8CE] text-[#5C574F] transition-colors hover:border-[#6E1D27] hover:text-[#6E1D27]"
                      >
                        {isSaved ? <BookmarkCheck className="h-4 w-4 text-[#6E1D27]" /> : <Bookmark className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Raccolte & Playlist Section */}
        <section id="raccolte" aria-labelledby="raccolte-heading" className="border-y border-[#DDD8CE] bg-[#EFECE5]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
            <div className="flex flex-col gap-4 border-b border-[#C8C1B4] pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs tracking-[0.16em] text-[#6E1D27] uppercase">Percorsi d’ascolto</p>
                <h2 id="raccolte-heading" className="mt-1.5 font-serif text-4xl font-medium text-[#181615]">
                  Raccolte tematiche
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex min-h-[40px] shrink-0 items-center gap-2 border border-[#181615] px-4 py-2 text-xs font-medium whitespace-nowrap text-[#181615] transition-colors hover:bg-[#181615] hover:text-[#F7F5F0]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Nuova raccolta</span>
              </button>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {allCollections.map((col) => (
                <article
                  key={col.id}
                  className="flex flex-col justify-between border border-[#C8C1B4] bg-[#F7F5F0] p-6"
                >
                  <div>
                    <div className="flex items-center justify-between text-[11px] tracking-[0.1em] text-[#787268] uppercase">
                      <span>{col.isCustom ? 'Personale' : 'Selezione'}</span>
                      <span className="tabular-nums">
                        {col.ariaIds.length} {col.ariaIds.length === 1 ? 'aria' : 'arie'}
                      </span>
                    </div>
                    <h3 className="mt-3 font-serif text-3xl leading-tight font-medium text-[#181615]">
                      {col.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#5C574F]">
                      {col.subtitle}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#DDD8CE] pt-4">
                    <button
                      type="button"
                      disabled={col.ariaIds.length === 0}
                      onClick={() => handlePlayCollection(col)}
                      className="inline-flex min-h-[38px] items-center gap-2 text-xs font-medium text-[#6E1D27] transition-colors hover:text-[#181615] disabled:opacity-40"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      <span>Ascolta percorso</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Compositori Index */}
        <section id="compositori" aria-labelledby="compositori-heading" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="border-b border-[#DDD8CE] pb-6">
            <p className="text-xs tracking-[0.16em] text-[#6E1D27] uppercase">Autori in repertorio</p>
            <h2 id="compositori-heading" className="mt-1.5 font-serif text-4xl font-medium text-[#181615]">
              Compositori
            </h2>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <ul className="divide-y divide-[#DDD8CE] border-b border-[#DDD8CE] lg:col-span-4">
              {COMPOSERS.map((composer, index) => {
                const isActive = composer.id === activeComposer.id;
                return (
                  <li key={composer.id}>
                    <button
                      type="button"
                      onClick={() => setActiveComposerId(composer.id)}
                      className={`flex w-full items-baseline justify-between gap-4 py-4 text-left transition-colors ${
                        isActive ? 'text-[#6E1D27]' : 'text-[#3A3530] hover:text-[#181615]'
                      }`}
                    >
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-[11px] tabular-nums text-[#787268]">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="font-serif text-2xl font-medium">{composer.name}</span>
                      </div>
                      <span className="shrink-0 font-mono text-[11px] tabular-nums text-[#787268]">
                        {composer.years.split('–')[0].trim()}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="lg:col-span-8 lg:pl-8">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#5C574F]">
                <span className="tabular-nums">{activeComposer.years}</span>
                <span aria-hidden="true">·</span>
                <span>{activeComposer.birthplace}</span>
                <span aria-hidden="true">·</span>
                <span>{activeComposer.era}</span>
              </div>

              <h3 className="mt-2 font-serif text-4xl font-medium text-[#181615]">
                {activeComposer.name}
              </h3>

              <p className="mt-4 max-w-2xl text-[15px] leading-[1.8] text-[#2C2926]">
                {activeComposer.biography}
              </p>

              <figure className="my-8 border-y border-[#DDD8CE] py-6">
                <blockquote className="font-serif text-2xl leading-snug italic text-[#181615]">
                  «{activeComposer.quote}»
                </blockquote>
                <figcaption className="mt-2 text-xs text-[#5C574F]">
                  — {activeComposer.quoteSource}
                </figcaption>
              </figure>

              <button
                type="button"
                onClick={() => handleFilterByComposer(activeComposer.id)}
                className="inline-flex min-h-[40px] items-center gap-2 border border-[#181615] px-5 py-2 text-xs font-medium text-[#181615] transition-colors hover:bg-[#181615] hover:text-[#F7F5F0]"
              >
                <span>Filtra le arie di {activeComposer.name.split(' ').slice(-1)[0]}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#DDD8CE] bg-[#EFECE5] px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 text-xs text-[#5C574F]">
          <span className="font-serif text-lg font-semibold text-[#181615]">Palco &amp; Partitura</span>
          <span>Raccolta interattiva di arie liriche con sintesi melodica nel browser</span>
        </div>
      </footer>

      <AriaMiniPlayer
        aria={currentAria}
        isPlaying={isPlaying}
        progress={progress}
        activeSolfege={activeSolfege}
        onTogglePlay={handleTogglePlay}
        onPrev={handlePrev}
        onNext={handleNext}
        onScrollToStage={() => document.getElementById('sala')?.scrollIntoView({ behavior: 'smooth' })}
      />

      <CollectionsDrawer
        open={drawerOpen}
        savedArias={savedArias}
        customCollections={customCollections}
        allArias={ARIA_TRACKS}
        playingAriaId={isPlaying ? currentAria.id : null}
        onClose={() => setDrawerOpen(false)}
        onPlayAria={(aria) => handleSelectAndPlayAria(aria, true)}
        onRemoveSavedAria={toggleSaveAria}
        onCreateCollection={handleCreateCollection}
        onDeleteCollection={handleDeleteCollection}
        onPlayCollection={handlePlayCollection}
      />

      <OperaDetailModal
        opera={selectedOpera}
        arias={selectedOperaArias}
        isSaved={selectedOpera ? savedOperaIds.includes(selectedOpera.id) : false}
        playingAriaId={isPlaying ? currentAria.id : null}
        playbackProgress={progress}
        onClose={() => setSelectedOpera(null)}
        onToggleSave={toggleSaveOpera}
        onToggleAria={handleToggleModalAria}
        onFilterByComposer={handleFilterByComposer}
      />
    </div>
  );
}
