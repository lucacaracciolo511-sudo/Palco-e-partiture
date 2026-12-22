export interface NoteStep {
  note: string; // e.g., "C4", "E4", "G4", "REST"
  beats: number;
  bass?: string;
}

export interface AriaItem {
  id: string;
  operaId: string;
  operaTitle: string;
  composer: string;
  title: string;
  character: string;
  voiceType: string;
  act: string;
  tempo: string;
  tonality: string;
  incipit: string;
  description: string;
  bpm: number;
  motif: NoteStep[];
}

export interface OperaRole {
  name: string;
  voice: string;
  description: string;
}

export interface OperaAct {
  number: string;
  title: string;
  setting: string;
  summary: string;
}

export type OperaEra = 'Belcanto' | 'Romantico' | 'Verismo' | 'Classico';

export interface OperaWork {
  id: string;
  accession: string;
  title: string;
  subtitle: string;
  composerId: string;
  composer: string;
  librettist: string;
  premiereYear: number;
  premiereDate: string;
  premiereTheater: string;
  city: string;
  era: OperaEra;
  actsCount: number;
  duration: string;
  language: string;
  featured?: boolean;
  image?: string;
  imageCaption?: string;
  plateTone?: string;
  synopsisLead: string;
  historicalNote: string;
  roles: OperaRole[];
  acts: OperaAct[];
  ariaIds: string[];
}

export interface Composer {
  id: string;
  name: string;
  years: string;
  birthplace: string;
  era: OperaEra;
  summary: string;
  biography: string;
  quote: string;
  quoteSource: string;
  signatureWorks: string[];
}

export interface SeasonEvent {
  id: string;
  dateLabel: string;
  theater: string;
  city: string;
  operaId: string;
  operaTitle: string;
  conductor: string;
  note: string;
}

export interface GlossaryTerm {
  id: string;
  term: string;
  origin: string;
  category: string;
  definition: string;
  example: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_opera_house_1797962912465.jpg';

export const COMPOSERS: Composer[] = [
  {
    id: 'verdi',
    name: 'Giuseppe Verdi',
    years: '1813 – 1901',
    birthplace: 'Roncole di Busseto, Parma',
    era: 'Romantico',
    summary: 'La voce teatrale del Risorgimento e del dramma umano assoluto.',
    biography:
      'Con ventisei opere compiute, Giuseppe Verdi ha trasformato il melodramma italiano da elegante successione di arie in un organismo drammatico unitario, in cui l’orchestra, il coro e la parola scenica incidono il conflitto interiore dei personaggi.',
    quote: 'Copiare il vero può essere una buona cosa, ma inventare il vero è meglio, molto meglio.',
    quoteSource: 'Lettera a Clara Maffei, 20 ottobre 1876',
    signatureWorks: ['La Traviata', 'Rigoletto', 'Aida', 'Il Trovatore', 'Otello'],
  },
  {
    id: 'puccini',
    name: 'Giacomo Puccini',
    years: '1858 – 1924',
    birthplace: 'Lucca',
    era: 'Verismo',
    summary: 'Architetto della melodia continua e delle grandi passioni intime.',
    biography:
      'Erede di una secolare dinastia di musicisti lucchesi, Giacomo Puccini seppe fondere il lirismo italiano con un’orchestrazione raffinata e cinematografica, aperta alle influenze francesi e alle sonorità esotiche d’Oriente.',
    quote: 'Il segreto di una bella opera sta nella scelta di un buon soggetto.',
    quoteSource: 'Conversazioni sulla drammaturgia teatrale',
    signatureWorks: ['Tosca', 'La Bohème', 'Turandot', 'Madama Butterfly'],
  },
  {
    id: 'rossini',
    name: 'Gioachino Rossini',
    years: '1792 – 1868',
    birthplace: 'Pesaro',
    era: 'Belcanto',
    summary: 'Il genio del ritmo, dell’ironia comica e del virtuosismo vocale.',
    biography:
      'Prima del silenzio teatrale osservato a soli trentasette anni, Rossini ridefinì tanto l’opera buffa quanto il melodramma serio, imponendo una disciplina precisa al canto fiorito e al celeberrimo crescendo orchestrale.',
    quote: 'Datemi la lista della lavandaia e io ve la metterò in musica.',
    quoteSource: 'Aneddoto parigino attribuito a Rossini',
    signatureWorks: ['Il Barbiere di Siviglia', 'La Cenerentola', 'Guglielmo Tell'],
  },
  {
    id: 'bellini',
    name: 'Vincenzo Bellini',
    years: '1801 – 1835',
    birthplace: 'Catania',
    era: 'Belcanto',
    summary: 'Poesia elegiaca e lunghe arcate melodiche sospese nel respiro.',
    biography:
      'Scomparso a soli trentatré anni, il «Cigno di Catania» lasciò un’impronta indelebile su tutta l’Europa romantica grazie a linee vocali scolpite sulla prosodia poetica, ammirate profondamente da Chopin e Wagner.',
    quote: 'Il dramma per musica deve far piangere, inorridire, morire cantando.',
    quoteSource: 'Appunti letterari e corrispondenza, 1831',
    signatureWorks: ['Norma', 'La Sonnambula', 'I Puritani'],
  },
  {
    id: 'mozart',
    name: 'Wolfgang Amadeus Mozart',
    years: '1756 – 1791',
    birthplace: 'Salisburgo',
    era: 'Classico',
    summary: 'Equilibrio cristallino tra teatro comico, psicologia e perfezione formale.',
    biography:
      'Con la celebre trilogia scritta insieme al librettista Lorenzo Da Ponte, Mozart elevò la lingua italiana e l’opera buffa a un’indagine lucidissima e compassionevole della natura umana, dell’amore e del perdono.',
    quote: 'In un’opera la poesia deve essere assolutamente figlia obbediente della musica.',
    quoteSource: 'Lettera al padre Leopold, Vienna, 13 ottobre 1781',
    signatureWorks: ['Le nozze di Figaro', 'Don Giovanni', 'Così fan tutte'],
  },
  {
    id: 'mascagni',
    name: 'Pietro Mascagni',
    years: '1863 – 1945',
    birthplace: 'Livorno',
    era: 'Verismo',
    summary: 'L’irruzione bruciante della verità popolare sul palcoscenico.',
    biography:
      'Con il trionfo fulmineo di Cavalleria rusticana nel concorso Sonzogno del 1890, Pietro Mascagni aprì ufficialmente la stagione del verismo operistico, portando in scena passioni rurali, campane pasquali e tensione incandescente.',
    quote: 'La musica deve sgorgare calda come il sangue e sincera come una preghiera.',
    quoteSource: 'Intervista al Teatro Costanzi, Roma',
    signatureWorks: ['Cavalleria rusticana', 'L’amico Fritz', 'Iris'],
  },
];

export const ARIAS: AriaItem[] = [
  {
    id: 'libiamo',
    operaId: 'traviata',
    operaTitle: 'La Traviata',
    composer: 'Giuseppe Verdi',
    title: 'Libiamo ne’ lieti calici',
    character: 'Alfredo Germont e Violetta Valéry',
    voiceType: 'Tenore e Soprano',
    act: 'Atto I',
    tempo: 'Allegretto · Tempo di valzer',
    tonality: 'Si bemolle maggiore',
    incipit: '«Libiamo, libiamo ne’ lieti calici / che la bellezza infiora…»',
    description:
      'Il celeberrimo brindisi in ritmo di valzer che accende la festa parigina in casa di Violetta, nascondendo sotto la spensieratezza il presagio di un amore fragile.',
    bpm: 132,
    motif: [
      { note: 'F4', beats: 1, bass: 'Bb2' },
      { note: 'Bb4', beats: 2, bass: 'F3' },
      { note: 'Bb4', beats: 1 },
      { note: 'C5', beats: 1, bass: 'F2' },
      { note: 'D5', beats: 1, bass: 'Bb2' },
      { note: 'D5', beats: 2 },
      { note: 'C5', beats: 1, bass: 'F3' },
      { note: 'Bb4', beats: 1, bass: 'Bb2' },
      { note: 'C5', beats: 1, bass: 'F2' },
      { note: 'A4', beats: 2, bass: 'F3' },
      { note: 'Bb4', beats: 3, bass: 'Bb2' },
      { note: 'D5', beats: 1, bass: 'Bb2' },
      { note: 'F5', beats: 2, bass: 'D3' },
      { note: 'Eb5', beats: 1, bass: 'Eb3' },
      { note: 'D5', beats: 1, bass: 'F3' },
      { note: 'C5', beats: 2, bass: 'F2' },
      { note: 'Bb4', beats: 3, bass: 'Bb2' },
    ],
  },
  {
    id: 'elucevan',
    operaId: 'tosca',
    operaTitle: 'Tosca',
    composer: 'Giacomo Puccini',
    title: 'E lucevan le stelle',
    character: 'Mario Cavaradossi',
    voiceType: 'Tenore',
    act: 'Atto III',
    tempo: 'Andante lento appassionato',
    tonality: 'Si minore',
    incipit: '«E lucevan le stelle / e olezzava la terra…»',
    description:
      'Sulla terrazza di Castel Sant’Angelo, prima dell’alba dell’esecuzione, Cavaradossi rievoca il profumo della sera romana e gli incontri segreti con Floria Tosca.',
    bpm: 64,
    motif: [
      { note: 'F#4', beats: 1.5, bass: 'B2' },
      { note: 'B4', beats: 0.5 },
      { note: 'B4', beats: 1.5, bass: 'F#3' },
      { note: 'A4', beats: 0.5 },
      { note: 'G4', beats: 1.5, bass: 'E3' },
      { note: 'F#4', beats: 0.5 },
      { note: 'E4', beats: 1, bass: 'C#3' },
      { note: 'D4', beats: 2, bass: 'B2' },
      { note: 'REST', beats: 0.5 },
      { note: 'F#4', beats: 1, bass: 'D3' },
      { note: 'D5', beats: 1.5, bass: 'G3' },
      { note: 'C#5', beats: 0.5 },
      { note: 'B4', beats: 1.5, bass: 'F#3' },
      { note: 'A#4', beats: 0.5 },
      { note: 'B4', beats: 3, bass: 'B2' },
    ],
  },
  {
    id: 'nessundorma',
    operaId: 'turandot',
    operaTitle: 'Turandot',
    composer: 'Giacomo Puccini',
    title: 'Nessun dorma',
    character: 'Calaf, il Principe Ignoto',
    voiceType: 'Tenore',
    act: 'Atto III',
    tempo: 'Andante sostenuto',
    tonality: 'Sol maggiore',
    incipit: '«Nessun dorma! Tu pure, o Principessa, / nella tua fredda stanza…»',
    description:
      'Mentre Pechino veglia per scoprire il nome dello straniero, Calaf contempla il cielo stellato e affida all’alba imminente la certezza della vittoria amorosa.',
    bpm: 66,
    motif: [
      { note: 'D4', beats: 1, bass: 'G2' },
      { note: 'G4', beats: 2, bass: 'D3' },
      { note: 'A4', beats: 1 },
      { note: 'B4', beats: 1.5, bass: 'G3' },
      { note: 'A4', beats: 0.5 },
      { note: 'G4', beats: 2, bass: 'E3' },
      { note: 'D4', beats: 1, bass: 'C3' },
      { note: 'E4', beats: 1, bass: 'D3' },
      { note: 'G4', beats: 2, bass: 'G2' },
      { note: 'D5', beats: 1.5, bass: 'B2' },
      { note: 'C5', beats: 0.5 },
      { note: 'B4', beats: 2, bass: 'G3' },
      { note: 'G4', beats: 1, bass: 'C3' },
      { note: 'A4', beats: 1, bass: 'D3' },
      { note: 'B4', beats: 2.5, bass: 'G2' },
    ],
  },
  {
    id: 'chegelida',
    operaId: 'boheme',
    operaTitle: 'La Bohème',
    composer: 'Giacomo Puccini',
    title: 'Che gelida manina',
    character: 'Rodolfo',
    voiceType: 'Tenore',
    act: 'Atto I',
    tempo: 'Andantino affettuoso',
    tonality: 'Re bemolle maggiore',
    incipit: '«Che gelida manina, / se la lasci riscaldar…»',
    description:
      'Nel buio della soffitta rischiarata dal lume di luna, il poeta Rodolfo stringe la mano fredda di Mimì e si presenta con una confessione timida e luminosa.',
    bpm: 74,
    motif: [
      { note: 'Ab4', beats: 0.75, bass: 'Db3' },
      { note: 'Ab4', beats: 0.75 },
      { note: 'Ab4', beats: 1, bass: 'Ab2' },
      { note: 'F4', beats: 1.5, bass: 'F3' },
      { note: 'Ab4', beats: 0.5 },
      { note: 'Bb4', beats: 1, bass: 'Gb3' },
      { note: 'C5', beats: 1, bass: 'Ab3' },
      { note: 'Db5', beats: 2.5, bass: 'Db3' },
      { note: 'C5', beats: 0.5 },
      { note: 'Bb4', beats: 1, bass: 'Gb3' },
      { note: 'Ab4', beats: 1, bass: 'Ab3' },
      { note: 'F4', beats: 1, bass: 'F3' },
      { note: 'Eb4', beats: 1, bass: 'Ab2' },
      { note: 'Db4', beats: 2.5, bass: 'Db3' },
    ],
  },
  {
    id: 'largo',
    operaId: 'barbiere',
    operaTitle: 'Il Barbiere di Siviglia',
    composer: 'Gioachino Rossini',
    title: 'Largo al factotum',
    character: 'Figaro',
    voiceType: 'Baritono',
    act: 'Atto I',
    tempo: 'Allegro vivace',
    tonality: 'Do maggiore',
    incipit: '«Largo al factotum della città. / Presto a bottega che l’alba è già…»',
    description:
      'La cavatina d’ingresso di Figaro esplode in un vortice sillabico irresistibile, ritratto teatrale del barbiere più indaffarato e scaltro di Siviglia.',
    bpm: 142,
    motif: [
      { note: 'G4', beats: 1, bass: 'C3' },
      { note: 'G4', beats: 1 },
      { note: 'E4', beats: 1, bass: 'G3' },
      { note: 'C4', beats: 1, bass: 'C3' },
      { note: 'G4', beats: 1, bass: 'C3' },
      { note: 'A4', beats: 0.5 },
      { note: 'G4', beats: 0.5 },
      { note: 'F4', beats: 1, bass: 'G2' },
      { note: 'E4', beats: 1, bass: 'C3' },
      { note: 'D4', beats: 1, bass: 'G2' },
      { note: 'E4', beats: 0.5, bass: 'C3' },
      { note: 'F4', beats: 0.5 },
      { note: 'G4', beats: 1, bass: 'C3' },
      { note: 'C5', beats: 2, bass: 'C3' },
    ],
  },
  {
    id: 'donnaemobile',
    operaId: 'rigoletto',
    operaTitle: 'Rigoletto',
    composer: 'Giuseppe Verdi',
    title: 'La donna è mobile',
    character: 'Il Duca di Mantova',
    voiceType: 'Tenore',
    act: 'Atto III',
    tempo: 'Allegretto · Tempo di canzone',
    tonality: 'Si maggiore',
    incipit: '«La donna è mobile / qual piuma al vento…»',
    description:
      'Verdi tenne segreta questa canzone fino alla vigilia della prima veneziana del 1851, certo che il pubblico l’avrebbe canticchiata uscendo dal teatro.',
    bpm: 138,
    motif: [
      { note: 'F#4', beats: 1, bass: 'B2' },
      { note: 'F#4', beats: 1 },
      { note: 'F#4', beats: 1, bass: 'F#3' },
      { note: 'G#4', beats: 1.5, bass: 'B2' },
      { note: 'F#4', beats: 0.5 },
      { note: 'E4', beats: 1, bass: 'F#2' },
      { note: 'E4', beats: 1, bass: 'C#3' },
      { note: 'E4', beats: 1 },
      { note: 'F#4', beats: 1.5, bass: 'F#2' },
      { note: 'E4', beats: 0.5 },
      { note: 'D#4', beats: 2, bass: 'B2' },
      { note: 'F#4', beats: 1, bass: 'B2' },
      { note: 'B4', beats: 2, bass: 'F#3' },
      { note: 'A#4', beats: 1 },
      { note: 'G#4', beats: 1, bass: 'E3' },
      { note: 'F#4', beats: 2, bass: 'B2' },
    ],
  },
  {
    id: 'castadiva',
    operaId: 'norma',
    operaTitle: 'Norma',
    composer: 'Vincenzo Bellini',
    title: 'Casta diva',
    character: 'Norma',
    voiceType: 'Soprano drammatico d’agilità',
    act: 'Atto I',
    tempo: 'Andante sostenuto assai',
    tonality: 'Fa maggiore',
    incipit: '«Casta diva, che inargenti / queste sacre antiche piante…»',
    description:
      'La sacerdotessa gallica invoca la pace sotto la luce lunare con una melodia purissima e lunghissima, vetta suprema del belcanto ottocentesco.',
    bpm: 58,
    motif: [
      { note: 'C5', beats: 2, bass: 'F2' },
      { note: 'A4', beats: 1, bass: 'C3' },
      { note: 'G4', beats: 1, bass: 'F3' },
      { note: 'F4', beats: 1, bass: 'C3' },
      { note: 'Bb4', beats: 2, bass: 'Bb2' },
      { note: 'A4', beats: 1, bass: 'F3' },
      { note: 'G4', beats: 2, bass: 'C3' },
      { note: 'F4', beats: 1, bass: 'A2' },
      { note: 'C5', beats: 1.5, bass: 'F2' },
      { note: 'D5', beats: 0.5 },
      { note: 'E5', beats: 1, bass: 'C3' },
      { note: 'F5', beats: 2.5, bass: 'F2' },
    ],
  },
  {
    id: 'unbeldi',
    operaId: 'butterfly',
    operaTitle: 'Madama Butterfly',
    composer: 'Giacomo Puccini',
    title: 'Un bel dì, vedremo',
    character: 'Cio-Cio-San',
    voiceType: 'Soprano lirico-spinto',
    act: 'Atto II',
    tempo: 'Andante molto calmo',
    tonality: 'Sol bemolle maggiore',
    incipit: '«Un bel dì, vedremo / levarsi un fil di fumo…»',
    description:
      'Di fronte ai dubbi di Suzuki, Butterfly descrive con precisione visionaria l’arrivo della nave bianca all’orizzonte della baia di Nagasaki.',
    bpm: 68,
    motif: [
      { note: 'Bb4', beats: 2, bass: 'Gb2' },
      { note: 'Gb4', beats: 1, bass: 'Db3' },
      { note: 'Ab4', beats: 1, bass: 'Gb3' },
      { note: 'Bb4', beats: 2, bass: 'Eb3' },
      { note: 'Db5', beats: 1.5, bass: 'Gb2' },
      { note: 'Bb4', beats: 0.5 },
      { note: 'Ab4', beats: 2, bass: 'Db3' },
      { note: 'Gb4', beats: 1, bass: 'Cb3' },
      { note: 'Eb4', beats: 1, bass: 'Db3' },
      { note: 'Gb4', beats: 3, bass: 'Gb2' },
    ],
  },
];

export const OPERAS: OperaWork[] = [
  {
    id: 'traviata',
    accession: 'OP. 1853.03',
    title: 'La Traviata',
    subtitle: 'Melodramma in tre atti dal dramma di Alexandre Dumas figlio',
    composerId: 'verdi',
    composer: 'Giuseppe Verdi',
    librettist: 'Francesco Maria Piave',
    premiereYear: 1853,
    premiereDate: '6 marzo 1853',
    premiereTheater: 'Teatro La Fenice',
    city: 'Venezia',
    era: 'Romantico',
    actsCount: 3,
    duration: '2 h 15 min',
    language: 'Italiano',
    featured: true,
    image: '/src/assets/images/opera_traviata_1797962913153.jpg',
    imageCaption: 'Fig. 1 — Scenografia d’ispirazione ottocentesca per la festa parigina dell’Atto I.',
    synopsisLead:
      'Tra i salotti dorati della Parigi di metà Ottocento e la solitudine di un inverno malato, la cortigiana Violetta Valéry sceglie di amare per la prima volta, fino al sacrificio più silenzioso.',
    historicalNote:
      'Alla prima veneziana del marzo 1853 l’opera suscitò sconcerto per i costumi contemporanei e la scabrosità del soggetto. Un anno dopo, ripresa al Teatro San Benedetto, conquistò un trionfo ininterrotto in tutti i teatri del mondo.',
    roles: [
      { name: 'Violetta Valéry', voice: 'Soprano', description: 'Celebre cortigiana parigina, fragile e generosa.' },
      { name: 'Alfredo Germont', voice: 'Tenore', description: 'Giovane provenzale follemente innamorato di Violetta.' },
      { name: 'Giorgio Germont', voice: 'Baritono', description: 'Padre di Alfredo, custode dell’onore borghese.' },
      { name: 'Flora Bervoix', voice: 'Mezzosoprano', description: 'Amica e ospite del salotto mondano del secondo atto.' },
    ],
    acts: [
      {
        number: 'Atto I',
        title: 'La festa a Parigi',
        setting: 'Salotto in casa di Violetta, Parigi',
        summary:
          'Durante un ricevimento sfarzoso, Alfredo dichiara a Violetta un amore devoto che lei dapprima respinge in nome della libertà mondana. Rimasta sola, però, la donna avverte per la prima volta il turbamento di un sentimento vero.',
      },
      {
        number: 'Atto II',
        title: 'La casa di campagna e il sacrificio',
        setting: 'Villa vicino a Parigi e palazzo di Flora',
        summary:
          'I due amanti vivono serenamente in campagna finché Giorgio Germont chiede in segreto a Violetta di lasciare il figlio per salvare la reputazione della famiglia. Violetta accetta nel dolore e torna ai salotti di Parigi, dove Alfredo, umiliandola pubblicamente, le getta del denaro ai piedi.',
      },
      {
        number: 'Atto III',
        title: 'L’inverno e l’addio',
        setting: 'Camera da letto di Violetta, all’alba',
        summary:
          'Sfinita dalla tisi, Violetta legge la lettera del padre di Alfredo che annuncia il ritorno del giovane. Nel breve abbraccio finale i due sognano una vita lontana da Parigi, prima che la forza abbandoni per sempre la protagonista.',
      },
    ],
    ariaIds: ['libiamo'],
  },
  {
    id: 'tosca',
    accession: 'OP. 1900.01',
    title: 'Tosca',
    subtitle: 'Melodramma in tre atti dal dramma di Victorien Sardou',
    composerId: 'puccini',
    composer: 'Giacomo Puccini',
    librettist: 'Giuseppe Giacosa e Luigi Illica',
    premiereYear: 1900,
    premiereDate: '14 gennaio 1900',
    premiereTheater: 'Teatro Costanzi',
    city: 'Roma',
    era: 'Verismo',
    actsCount: 3,
    duration: '2 h 05 min',
    language: 'Italiano',
    featured: true,
    image: '/src/assets/images/opera_tosca_1797962914240.jpg',
    imageCaption: 'Fig. 2 — La terrazza di Castel Sant’Angelo all’alba, scenografia dell’Atto III.',
    synopsisLead:
      'In meno di ventiquattr’ore nella Roma tesa del giugno 1800, amore, arte e potere si scontrano tra la basilica di Sant’Andrea della Valle, Palazzo Farnese e Castel Sant’Angelo.',
    historicalNote:
      'Puccini misurò personalmente l’altezza delle campane romane per riprodurre fedelmente il risuonare del mattutino sull’inizio del terzo atto, inaugurando il nuovo secolo con un capolavoro di suspense teatrale.',
    roles: [
      { name: 'Floria Tosca', voice: 'Soprano', description: 'Celebre cantante romana, passionale e devota.' },
      { name: 'Mario Cavaradossi', voice: 'Tenore', description: 'Pittore di idee liberali, amante di Tosca.' },
      { name: 'Barone Scarpia', voice: 'Baritono', description: 'Temuto capo della polizia pontificia.' },
      { name: 'Cesare Angelotti', voice: 'Basso', description: 'Console fuggiasco della Repubblica Romana.' },
    ],
    acts: [
      {
        number: 'Atto I',
        title: 'La chiesa e il sospetto',
        setting: 'Sant’Andrea della Valle, Roma',
        summary:
          'Mentre Cavaradossi ritrae una Maddalena bionda, offre rifugio al fuggiasco Angelotti. La gelosia di Tosca e l’arrivo del barone Scarpia trasformano la chiesa nel primo campo di battaglia psicologico, suggellato dal solenne Te Deum.',
      },
      {
        number: 'Atto II',
        title: 'Palazzo Farnese',
        setting: 'Appartamento di Scarpia',
        summary:
          'Scarpia interroga Tosca facendo torturare Mario nella stanza accanto. Costretta a rivelare il nascondiglio di Angelotti, la cantante sembra cedere al ricatto del barone per ottenere un salvacondotto, ma lo trafigge prima che possa avvicinarla.',
      },
      {
        number: 'Atto III',
        title: 'L’alba su Castel Sant’Angelo',
        setting: 'Terrazza di Castel Sant’Angelo',
        summary:
          'Convinta che la fucilazione sia solo simulata, Tosca incoraggia Mario a fingere di cadere. Ma Scarpia ha mentito: i colpi sono veri e, scoperta dalle guardie, Tosca si getta dagli spalti verso il Tevere.',
      },
    ],
    ariaIds: ['elucevan'],
  },
  {
    id: 'boheme',
    accession: 'OP. 1896.02',
    title: 'La Bohème',
    subtitle: 'Quattro quadri tratti da Scènes de la vie de bohème di Henri Murger',
    composerId: 'puccini',
    composer: 'Giacomo Puccini',
    librettist: 'Giuseppe Giacosa e Luigi Illica',
    premiereYear: 1896,
    premiereDate: '1 febbraio 1896',
    premiereTheater: 'Teatro Regio',
    city: 'Torino',
    era: 'Verismo',
    actsCount: 4,
    duration: '1 h 50 min',
    language: 'Italiano',
    featured: true,
    image: '/src/assets/images/opera_boheme_1797962913654.jpg',
    imageCaption: 'Fig. 3 — La soffitta invernale di Rodolfo e degli artisti del Quartiere Latino.',
    synopsisLead:
      'Quattro giovani artisti condividono freddo, scherzi e poesia sopra i tetti di Parigi. Un fiammifero spento alla vigilia di Natale basta a far nascere un amore indimenticabile.',
    historicalNote:
      'Diretta alla prima da un ventottenne Arturo Toscanini, La Bohème conquistò subito il pubblico per la naturalezza del dialogo musicale e la capacità di far convivere commedia e commozione in un solo respiro.',
    roles: [
      { name: 'Mimì', voice: 'Soprano', description: 'Fioraia dolce e riservata, gravemente malata.' },
      { name: 'Rodolfo', voice: 'Tenore', description: 'Giovane poeta impulsivo e generoso.' },
      { name: 'Musetta', voice: 'Soprano', description: 'Cantante vivace, ironica e di grande cuore.' },
      { name: 'Marcello', voice: 'Baritono', description: 'Pittore legato a Rodolfo e innamorato di Musetta.' },
    ],
    acts: [
      {
        number: 'Quadro I',
        title: 'La soffitta',
        setting: 'Soffitta del Quartiere Latino, Vigilia di Natale',
        summary:
          'Gli amici escono al Café Momus lasciando solo Rodolfo. Bussando per riaccendere la candela, entra Mimì: al buio, il poeta le riscalda la mano gelida e i due si scoprono innamorati.',
      },
      {
        number: 'Quadro II',
        title: 'Al Café Momus',
        setting: 'Piazza vivace di Parigi',
        summary:
          'Tra venditori e fanciulli, la compagnia si ritrova per la cena di Natale. Musetta conquista l’attenzione con un valzer scintillante e torna tra le braccia di Marcello.',
      },
      {
        number: 'Quadro III',
        title: 'La Barrière d’Enfer',
        setting: 'Porta d’ingresso alla città, nevicata di febbraio',
        summary:
          'La gelosia e la povertà hanno logorato la coppia. Sapendo Mimì gravemente ammalata, Rodolfo finge di volerla lasciare; i due decidono allora di separarsi con dolcezza «alla stagion dei fior».',
      },
      {
        number: 'Quadro IV',
        title: 'Il ritorno',
        setting: 'Di nuovo nella soffitta',
        summary:
          'In primavera Musetta riporta Mimì moribonda per il suo ultimo desiderio: ritrovare Rodolfo e il manicotto caldo che gli amici le comprano impegnando i propri poveri averi.',
      },
    ],
    ariaIds: ['chegelida'],
  },
  {
    id: 'barbiere',
    accession: 'OP. 1816.02',
    title: 'Il Barbiere di Siviglia',
    subtitle: 'Commedia per musica in due atti dalla pièce di Beaumarchais',
    composerId: 'rossini',
    composer: 'Gioachino Rossini',
    librettist: 'Cesare Sterbini',
    premiereYear: 1816,
    premiereDate: '20 febbraio 1816',
    premiereTheater: 'Teatro Argentina',
    city: 'Roma',
    era: 'Belcanto',
    actsCount: 2,
    duration: '2 h 40 min',
    language: 'Italiano',
    featured: true,
    image: '/src/assets/images/opera_barbiere_1797962915055.jpg',
    imageCaption: 'Fig. 4 — Cortile andaluso di Siviglia, ambientazione per le serenate del Conte d’Almaviva.',
    synopsisLead:
      'Travestimenti, biglietti nascosti e ingegni teatrali guidano Figaro nel piano per strappare la giovane e astuta Rosina alle mire del tutore don Bartolo.',
    historicalNote:
      'Composto in meno di tre settimane, debuttò a Roma tra fischi e contrattempi scenici. Già dalla seconda recita si trasformò nel più amato capolavoro dell’opera buffa italiana.',
    roles: [
      { name: 'Figaro', voice: 'Baritono', description: 'Barbiere faccendiere e mente dell’intrigo.' },
      { name: 'Rosina', voice: 'Mezzosoprano', description: 'Pupilla determinata, spiritosa e innamorata.' },
      { name: 'Conte d’Almaviva', voice: 'Tenore', description: 'Nobile spagnolo innamorato sotto falso nome.' },
      { name: 'Don Bartolo', voice: 'Basso buffo', description: 'Tutore geloso deciso a sposare Rosina.' },
    ],
    acts: [
      {
        number: 'Atto I',
        title: 'La serenata e l’ingresso',
        setting: 'Piazza di Siviglia e studio di don Bartolo',
        summary:
          'Il Conte d’Almaviva canta sotto il balcone di Rosina fingendosi il povero Lindoro. Con l’aiuto di Figaro si introduce in casa travestito da soldato ubriaco, scatenando un travolgente concerto di equivoci.',
      },
      {
        number: 'Atto II',
        title: 'La lezione di musica',
        setting: 'Casa di don Bartolo',
        summary:
          'Almaviva ritorna come falso maestro di canto. Dopo il temporale orchestrale e la fuga sventata, il notaio chiamato da Bartolo finisce per celebrare le nozze segrete tra Rosina e il Conte.',
      },
    ],
    ariaIds: ['largo'],
  },
  {
    id: 'turandot',
    accession: 'OP. 1926.04',
    title: 'Turandot',
    subtitle: 'Dramma lirico in tre atti e cinque quadri da Carlo Gozzi',
    composerId: 'puccini',
    composer: 'Giacomo Puccini',
    librettist: 'Giuseppe Adami e Renato Simoni',
    premiereYear: 1926,
    premiereDate: '25 aprile 1926',
    premiereTheater: 'Teatro alla Scala',
    city: 'Milano',
    era: 'Verismo',
    actsCount: 3,
    duration: '2 h 10 min',
    language: 'Italiano',
    featured: true,
    image: '/src/assets/images/opera_turandot_1797962914641.jpg',
    imageCaption: 'Fig. 5 — La corte imperiale di Pechino durante la prova dei tre enigmi.',
    synopsisLead:
      'Nella Pechino fiabesca dei tempi remoti, la principessa di ghiaccio sfida i pretendenti con tre enigmi mortali, finché uno straniero senza nome osa guardarla negli occhi.',
    historicalNote:
      'Lasciata incompiuta da Puccini alla morte di Liù, fu terminata da Franco Alfano. Alla prima scaligera Toscanini fermò l’orchestra in quel punto e si rivolse alla sala: «Qui finisce l’opera, perché a questo punto il Maestro è morto».',
    roles: [
      { name: 'Principessa Turandot', voice: 'Soprano drammatico', description: 'Sovrana altera e ferita dalla memoria antica.' },
      { name: 'Calaf', voice: 'Tenore', description: 'Principe tartaro esule che rischia la vita per amore.' },
      { name: 'Liù', voice: 'Soprano lirico', description: 'Giovane schiava devota a Timur e segretamente innamorata di Calaf.' },
      { name: 'Ping, Pang, Pong', voice: 'Baritono e due Tenori', description: 'I tre ministri imperiali tra ironia e nostalgia.' },
    ],
    acts: [
      {
        number: 'Atto I',
        title: 'Le mura della città imperiale',
        setting: 'Spiazzo davanti al palazzo di Pechino',
        summary:
          'Calaf ritrova il padre cieco Timur e la fedele Liù. Nonostante i loro avvertimenti e la visione dell’esecuzione del principe di Persia, rimane folgorato dalla bellezza di Turandot e batte tre volte il gong.',
      },
      {
        number: 'Atto II',
        title: 'I tre enigmi',
        setting: 'Piazza della Reggia',
        summary:
          'Davanti all’imperatore Altoum e alla corte, Calaf risolve correttamente Speranza, Sangue e Turandot. Per vincere la paura della principessa, le offre un proprio enigma: scoprire il suo vero nome prima dell’alba.',
      },
      {
        number: 'Atto III',
        title: 'Il nome dell’amore',
        setting: 'Giardino imperiale',
        summary:
          'Mentre la città è insonne, Liù si sacrifica pur di non rivelare il nome dello straniero. Commossa e vinta dal bacio di Calaf, Turandot dichiara alla corte di conoscere finalmente il nome del principe: «Amor».',
      },
    ],
    ariaIds: ['nessundorma'],
  },
  {
    id: 'rigoletto',
    accession: 'OP. 1851.03',
    title: 'Rigoletto',
    subtitle: 'Melodramma in tre atti da Le roi s’amuse di Victor Hugo',
    composerId: 'verdi',
    composer: 'Giuseppe Verdi',
    librettist: 'Francesco Maria Piave',
    premiereYear: 1851,
    premiereDate: '11 marzo 1851',
    premiereTheater: 'Teatro La Fenice',
    city: 'Venezia',
    era: 'Romantico',
    actsCount: 3,
    duration: '2 h 05 min',
    language: 'Italiano',
    plateTone: '#EFEAE1',
    synopsisLead:
      'Il buffone deforme del cinico Duca di Mantova custodisce in segreto l’unica luce della sua esistenza: la figlia Gilda. Una maledizione trasformerà il suo scherzo in tragedia.',
    historicalNote:
      'Primo titolo della «trilogia popolare» verdiana, superò una severa censura austriaca che obbligò a spostare l’azione dalla corte di Francia al ducato rinascimentale di Mantova.',
    roles: [
      { name: 'Rigoletto', voice: 'Baritono', description: 'Buffone di corte, spietato fuori e tenerissimo padre.' },
      { name: 'Gilda', voice: 'Soprano', description: 'Figlia di Rigoletto, cresciuta lontana dalla corte.' },
      { name: 'Duca di Mantova', voice: 'Tenore', description: 'Sovrano affascinante, volubile e libertino.' },
      { name: 'Sparafucile', voice: 'Basso', description: 'Sicario solitario dell’osteria sul Mincio.' },
    ],
    acts: [
      {
        number: 'Atto I',
        title: 'La maledizione',
        setting: 'Palazzo ducale e casa di Rigoletto, Mantova',
        summary:
          'Il conte Monterone maledice il Duca e il suo buffone. Tornato a casa, Rigoletto teme per Gilda, che intanto ha già incontrato in chiesa il Duca sotto false spoglie di studente.',
      },
      {
        number: 'Atto II',
        title: 'Il rapimento',
        setting: 'Sala del palazzo ducale',
        summary:
          'I cortigiani hanno rapito Gilda credendola l’amante di Rigoletto. Quando il buffone comprende l’inganno, la sua invettiva contro la corte diventa una supplica disperata.',
      },
      {
        number: 'Atto III',
        title: 'La tempesta sul Mincio',
        setting: 'Osteria di Sparafucile',
        summary:
          'Per vendicare la figlia, Rigoletto ingaggia un sicario per uccidere il Duca. Gilda, ancora innamorata, si sostituisce al sovrano sotto il temporale notturno, compiendo la maledizione.',
      },
    ],
    ariaIds: ['donnaemobile'],
  },
  {
    id: 'norma',
    accession: 'OP. 1831.12',
    title: 'Norma',
    subtitle: 'Tragedia lirica in due atti dalla tragedia di Alexandre Soumet',
    composerId: 'bellini',
    composer: 'Vincenzo Bellini',
    librettist: 'Felice Romani',
    premiereYear: 1831,
    premiereDate: '26 dicembre 1831',
    premiereTheater: 'Teatro alla Scala',
    city: 'Milano',
    era: 'Belcanto',
    actsCount: 2,
    duration: '2 h 40 min',
    language: 'Italiano',
    plateTone: '#ECECE7',
    synopsisLead:
      'Nella Gallia occupata dai Romani, la somma sacerdotessa druida custodisce il segreto dell’amore proibito con il proconsole Pollione, divisa tra legge sacra e maternità.',
    historicalNote:
      'Il ruolo di Norma è considerato tra i più ardui dell’intero repertorio per soprano, capace di unire agilità belcantistica, forza tragica e declamazione scolpita.',
    roles: [
      { name: 'Norma', voice: 'Soprano drammatico', description: 'Sacerdotessa dei druidi, profetessa e madre.' },
      { name: 'Adalgisa', voice: 'Mezzosoprano', description: 'Giovane sacerdotessa amata da Pollione.' },
      { name: 'Pollione', voice: 'Tenore', description: 'Proconsole romano in Gallia.' },
      { name: 'Oroveso', voice: 'Basso', description: 'Capo dei druidi e padre di Norma.' },
    ],
    acts: [
      {
        number: 'Atto I',
        title: 'La foresta sacra',
        setting: 'Bosco dei druidi e dimora di Norma',
        summary:
          'Norma invoca la pace con «Casta diva», trattenendo il popolo dalla guerra contro Roma. Confidandosi con lei, la giovane Adalgisa rivela di amare lo stesso uomo che ha dato due figli a Norma.',
      },
      {
        number: 'Atto II',
        title: 'Il rogo e la verità',
        setting: 'Tempio di Irminsul',
        summary:
          'Superata la tentazione della vendetta, Norma decide di sacrificarsi al posto di Adalgisa accusando pubblicamente se stessa. Colpito da tanta grandezza, Pollione sale con lei sulla pira.',
      },
    ],
    ariaIds: ['castadiva'],
  },
  {
    id: 'butterfly',
    accession: 'OP. 1904.02',
    title: 'Madama Butterfly',
    subtitle: 'Tragedia giapponese in tre atti da John Luther Long e David Belasco',
    composerId: 'puccini',
    composer: 'Giacomo Puccini',
    librettist: 'Giuseppe Giacosa e Luigi Illica',
    premiereYear: 1904,
    premiereDate: '17 febbraio 1904',
    premiereTheater: 'Teatro alla Scala',
    city: 'Milano',
    era: 'Verismo',
    actsCount: 3,
    duration: '2 h 15 min',
    language: 'Italiano',
    plateTone: '#EFE9E6',
    synopsisLead:
      'Sulla collina affacciata sulla baia di Nagasaki, la giovane Cio-Cio-San attende per tre anni il ritorno dell’ufficiale americano che ha sposato per amore, trasformando la speranza in dignità tragica.',
    historicalNote:
      'Dopo una difficile serata inaugurale alla Scala nel febbraio 1904, Puccini ritoccò la partitura in pochi mesi per la ripresa bresciana, che ne consacrò la fortuna eterna.',
    roles: [
      { name: 'Cio-Cio-San', voice: 'Soprano', description: 'Giovane geisha di Nagasaki devota al marito.' },
      { name: 'Suzuki', voice: 'Mezzosoprano', description: 'Fedele serva e custode della casa.' },
      { name: 'B. F. Pinkerton', voice: 'Tenore', description: 'Tenente della marina statunitense.' },
      { name: 'Sharpless', voice: 'Baritono', description: 'Console americano, testimone commosso della vicenda.' },
    ],
    acts: [
      {
        number: 'Atto I',
        title: 'Le nozze sulla collina',
        setting: 'Casa giapponese sopra Nagasaki',
        summary:
          'Pinkerton considera il matrimonio un accordo leggero, mentre Butterfly rinuncia alla propria religione per appartenere interamente a lui, culminando in uno dei duetti d’amore più lunghi di Puccini.',
      },
      {
        number: 'Atto II',
        title: 'L’attesa',
        setting: 'Interno della casa, tre anni dopo',
        summary:
          'Sola con il bambino e la fedele Suzuki, Cio-Cio-San difende la sua fede contro i dubbi del console. Quando un colpo di cannone annuncia la nave americana, cosparge la stanza di fiori e veglia fino all’alba.',
      },
      {
        number: 'Atto III',
        title: 'L’onore del congedo',
        setting: 'Alba nella casa di Butterfly',
        summary:
          'Pinkerton torna insieme alla nuova moglie americana per chiedere il bambino. Cio-Cio-San accetta di consegnarlo e si toglie la vita con la spada del padre.',
      },
    ],
    ariaIds: ['unbeldi'],
  },
  {
    id: 'figaro',
    accession: 'OP. 1786.05',
    title: 'Le nozze di Figaro',
    subtitle: 'Opera buffa in quattro atti, K. 492',
    composerId: 'mozart',
    composer: 'Wolfgang Amadeus Mozart',
    librettist: 'Lorenzo Da Ponte',
    premiereYear: 1786,
    premiereDate: '1 maggio 1786',
    premiereTheater: 'Burgtheater',
    city: 'Vienna',
    era: 'Classico',
    actsCount: 4,
    duration: '3 h 05 min',
    language: 'Italiano',
    plateTone: '#ECE9E1',
    synopsisLead:
      'Una sola, frenetica «folle giornata» nel castello del Conte d’Almaviva mette in scacco l’arroganza del potere e si conclude nel più luminoso perdono del teatro occidentale.',
    historicalNote:
      'Prima collaborazione tra Mozart e Lorenzo Da Ponte, rappresenta un vertice insuperato nella costruzione dei concertati d’assieme, dove ogni voce mantiene la propria psicologia intatta.',
    roles: [
      { name: 'Figaro', voice: 'Baritono / Basso', description: 'Cameriere del Conte e promesso sposo di Susanna.' },
      { name: 'Susanna', voice: 'Soprano', description: 'Cameriera della Contessa, arguta e lucida.' },
      { name: 'Contessa Almaviva', voice: 'Soprano', description: 'Dama ferita ma nobile nel dolore.' },
      { name: 'Conte Almaviva', voice: 'Baritono', description: 'Signore geloso e infedele.' },
    ],
    acts: [
      {
        number: 'Atto I',
        title: 'La camera nuziale',
        setting: 'Castello di Aguas Frescas',
        summary:
          'Nel giorno delle nozze con Figaro, Susanna avverte il promesso delle insidie del Conte. Intrighi, lettere e il giovane paggio Cherubino animano la casa.',
      },
      {
        number: 'Atto II',
        title: 'La stanza della Contessa',
        setting: 'Appartamento della Contessa',
        summary:
          'La Contessa e Susanna ordiscono una trappola al Conte, dando vita a uno dei finali d’atto più mirabili della storia musicale.',
      },
      {
        number: 'Atto III',
        title: 'Il riconoscimento',
        setting: 'Salone delle cerimonie',
        summary:
          'Un’improvvisa agnizione scioglie l’obbligo di matrimonio imposto a Figaro da Marcellina; le nozze possono finalmente compiersi mentre Susanna consegna al Conte un biglietto segreto.',
      },
      {
        number: 'Atto IV',
        title: 'Il giardino notturno',
        setting: 'Parco del castello, di notte',
        summary:
          'Al riparo dei pini, Contessa e Susanna si scambiano gli abiti. Smascherato il Conte, la Contessa pronuncia il «Perdono» che rappacifica l’intera commedia.',
      },
    ],
    ariaIds: [],
  },
  {
    id: 'cavalleria',
    accession: 'OP. 1890.05',
    title: 'Cavalleria rusticana',
    subtitle: 'Melodramma in un atto dalla novella di Giovanni Verga',
    composerId: 'mascagni',
    composer: 'Pietro Mascagni',
    librettist: 'Giovanni Targioni-Tozzetti e Guido Menasci',
    premiereYear: 1890,
    premiereDate: '17 maggio 1890',
    premiereTheater: 'Teatro Costanzi',
    city: 'Roma',
    era: 'Verismo',
    actsCount: 1,
    duration: '1 h 15 min',
    language: 'Italiano',
    plateTone: '#EFEAE6',
    synopsisLead:
      'Sotto il sole accecante della mattina di Pasqua in un borgo siciliano, la gelosia di Santuzza e l’onore offeso di Alfio si spezzano in una tragedia fulminea.',
    historicalNote:
      'Opera vincitrice del concorso Sonzogno del 1889, inaugurò il verismo lirico. Il suo celebre Intermezzo sinfonico resta una delle pagine più eseguite al mondo.',
    roles: [
      { name: 'Santuzza', voice: 'Soprano / Mezzosoprano', description: 'Giovane contadina abbandonata da Turiddu.' },
      { name: 'Turiddu', voice: 'Tenore', description: 'Soldato tornato in paese e ancora attratto da Lola.' },
      { name: 'Alfio', voice: 'Baritono', description: 'Carrettiere marito di Lola, geloso del proprio onore.' },
      { name: 'Mamma Lucia', voice: 'Contralto', description: 'Madre di Turiddu e oste della piazza.' },
    ],
    acts: [
      {
        number: 'Atto Unico',
        title: 'La piazza nel giorno di Pasqua',
        setting: 'Borgo siciliano',
        summary:
          'Mentre il paese canta l’inno pasquale, Santuzza svela ad Alfio il tradimento di Lola con Turiddu. Dopo l’Intermezzo orchestrale, i due uomini si sfidano con l’abbraccio del morso all’orecchio: l’esito risuonerà in un grido lontano dalla piazzetta.',
      },
    ],
    ariaIds: [],
  },
  {
    id: 'aida',
    accession: 'OP. 1871.12',
    title: 'Aida',
    subtitle: 'Opera in quattro atti da un soggetto di Auguste Mariette',
    composerId: 'verdi',
    composer: 'Giuseppe Verdi',
    librettist: 'Antonio Ghislanzoni',
    premiereYear: 1871,
    premiereDate: '24 dicembre 1871',
    premiereTheater: 'Teatro Khediviale dell’Opera',
    city: 'Il Cairo',
    era: 'Romantico',
    actsCount: 4,
    duration: '2 h 45 min',
    language: 'Italiano',
    plateTone: '#EFECE3',
    synopsisLead:
      'Tra le monumentali cerimonie dell’antico Egitto e le rive notturne del Nilo, il comandante Radamès e la principessa etiope schiava Aida vivono un amore impossibile diviso dalla patria.',
    historicalNote:
      'Commissionata dal kedivè d’Egitto per il nuovo teatro del Cairo, Aida unisce grandiosità corale e intimità cameristica, come dimostra il celebre duetto finale nella cripta di pietra.',
    roles: [
      { name: 'Aida', voice: 'Soprano', description: 'Principessa etiope ridotta in schiavitù in Egitto.' },
      { name: 'Radamès', voice: 'Tenore', description: 'Capitano delle guardie egiziane, diviso tra amore e onore.' },
      { name: 'Amneris', voice: 'Mezzosoprano', description: 'Figlia del Faraone, innamorata e gelosa di Radamès.' },
      { name: 'Amonasro', voice: 'Baritono', description: 'Re d’Etiopia e padre di Aida, prigioniero sotto falso nome.' },
    ],
    acts: [
      {
        number: 'Atto I',
        title: 'La nomina di Radamès',
        setting: 'Palazzo reale di Menfi e tempio di Vulcano',
        summary:
          'Radamès sogna la gloria militare per donare libertà ad Aida. I sacerdoti lo nominano comandante supremo contro gli etiopi, costringendo Aida al dolore per il conflitto tra padre e amato.',
      },
      {
        number: 'Atto II',
        title: 'La marcia trionfale',
        setting: 'Stanze di Amneris e porta di Tebe',
        summary:
          'Amneris strappa ad Aida la confessione del suo amore. Al ritorno trionfale dell’esercito egiziano, tra i prigionieri compare il re Amonasro, che implora clemenza mentre il Faraone promette la mano della figlia a Radamès.',
      },
      {
        number: 'Atto III',
        title: 'La notte sul Nilo',
        setting: 'Rive del Nilo presso il tempio di Iside',
        summary:
          'Amonasro convince Aida a scoprire il percorso segreto dell’esercito egiziano. Radamès rivela involontariamente il piano e, scoperto dai sacerdoti, si consegna alla giustizia.',
      },
      {
        number: 'Atto IV',
        title: 'La cripta e l’addio',
        setting: 'Sala del giudizio e tomba sotterranea',
        summary:
          'Condannato a essere murato vivo, Radamès ritrova nell’oscurità Aida, entrata di nascosto per condividere la stessa sorte. I due salutano il mondo in un’estasi serena mentre sopra Amneris prega per la pace.',
      },
    ],
    ariaIds: [],
  },
];

export const SEASON_HIGHLIGHTS: SeasonEvent[] = [
  {
    id: 's1',
    dateLabel: '14 – 28 Gennaio',
    theater: 'Teatro La Fenice',
    city: 'Venezia',
    operaId: 'traviata',
    operaTitle: 'La Traviata',
    conductor: 'Dir. Riccardo Mariani',
    note: 'Nuovo allestimento storico',
  },
  {
    id: 's2',
    dateLabel: '03 – 19 Febbraio',
    theater: 'Teatro alla Scala',
    city: 'Milano',
    operaId: 'turandot',
    operaTitle: 'Turandot',
    conductor: 'Dir. Elena Conti',
    note: 'Edizione integrale',
  },
  {
    id: 's3',
    dateLabel: '11 – 25 Marzo',
    theater: 'Teatro dell’Opera',
    city: 'Roma',
    operaId: 'tosca',
    operaTitle: 'Tosca',
    conductor: 'Dir. Lorenzo Ferretti',
    note: 'Ripresa del centenario',
  },
  {
    id: 's4',
    dateLabel: '07 – 21 Aprile',
    theater: 'Teatro Regio',
    city: 'Torino',
    operaId: 'boheme',
    operaTitle: 'La Bohème',
    conductor: 'Dir. Matteo Belloni',
    note: 'Stagione primaverile',
  },
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'belcanto',
    term: 'Belcanto',
    origin: 'Italia, XVII–XIX sec.',
    category: 'Stile vocale',
    definition:
      'Tradizione esecutiva italiana fondata su emissione fluida, legato impeccabile, agilità virtuosistica e assoluta omogeneità timbrica su tutta l’estensione della voce.',
    example: 'Norma di Bellini e Il Barbiere di Siviglia di Rossini.',
  },
  {
    id: 'cavatina',
    term: 'Cavatina',
    origin: 'Dal verbo cavare',
    category: 'Forma musicale',
    definition:
      'Aria solistica, spesso di carattere introduttivo, che presenta la fisionomia psicologica e vocale di un personaggio al suo primo ingresso in scena.',
    example: '«Largo al factotum» per Figaro e «Casta diva» per Norma.',
  },
  {
    id: 'recitativo',
    term: 'Recitativo',
    origin: 'Recitar cantando',
    category: 'Drammaturgia',
    definition:
      'Sezione declamata con libertà ritmica vicina all’inflessione naturale della parola parlata, essenziale per far avanzare l’azione tra una pagina lirica e l’altra.',
    example: 'Il recitativo secco con clavicembalo ne Le nozze di Figaro.',
  },
  {
    id: 'concertato',
    term: 'Concertato',
    origin: 'Teatro d’assieme',
    category: 'Struttura scenica',
    definition:
      'Grande pagina d’insieme in cui più personaggi e il coro cantano simultaneamente pensieri opposti, sospendendo il tempo drammatico in un climax emozionale.',
    example: 'Il finale del secondo atto de Le nozze di Figaro.',
  },
  {
    id: 'verismo',
    term: 'Verismo',
    origin: 'Fine Ottocento',
    category: 'Corrente estetica',
    definition:
      'Tendenza operistica parallela alla letteratura di Giovanni Verga che privilegia storie concrete, passioni dirette, continuità orchestrale e tensione drammatica serrata.',
    example: 'Cavalleria rusticana di Mascagni e Tosca di Puccini.',
  },
  {
    id: 'libretto',
    term: 'Libretto',
    origin: 'Piccolo libro stampato',
    category: 'Testo poetico',
    definition:
      'Il testo drammatico in versi predisposto per essere messo in musica, nato originariamente come opuscolo destinato agli spettatori per seguire l’opera in sala.',
    example: 'I libretti di Da Ponte per Mozart e di Giacosa e Illica per Puccini.',
  },
  {
    id: 'prima',
    term: 'Prima assoluta',
    origin: 'Convenzione teatrale',
    category: 'Cronologia',
    definition:
      'La primissima rappresentazione pubblica di un’opera nuova dinanzi al pubblico, spesso preceduta da prove serrate, censure e revisioni d’autore.',
    example: 'La prima de La Traviata a Venezia il 6 marzo 1853.',
  },
  {
    id: 'tessitura',
    term: 'Tessitura',
    origin: 'Lessico vocale',
    category: 'Vocalità',
    definition:
      'La porzione di gamma sonora entro la quale si concentra maggiormente la scrittura di un ruolo, distinta dall’estensione assoluta tra nota più grave e più acuta.',
    example: 'La tessitura acuta del tenore leggero in Rossini.',
  },
];
