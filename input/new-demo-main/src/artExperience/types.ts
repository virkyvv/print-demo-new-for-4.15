export type ArtScreen = 'EXHIBITION' | 'BOOK_DETAIL' | 'PUZZLE' | 'ENDING';

export interface ArtPuzzle {
  id: string;
  name: string;
  paintingUrl: string;
  description: string;
  story: string;
  type:
    | 'JIGSAW'
    | 'COLOR_MATCH'
    | 'HIDDEN_OBJECT'
    | 'CLOCK_DEFORM'
    | 'NARRATIVE_ORDER'
    | 'LIGHT_SEQUENCE'
    | 'DOT_DENSITY'
    | 'BRUSH_TRACE'
    | 'GEOMETRY_LAYER';
}

export interface ArtBook {
  id: string;
  title: string;
  coverUrl: string;
  puzzles: ArtPuzzle[];
}

export interface ArtGameState {
  currentScreen: ArtScreen;
  selectedBookId: string | null;
  selectedPuzzleId: string | null;
  completedPuzzles: string[];
}