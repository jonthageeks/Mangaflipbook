export type ElementType = "image" | "text";

export type LayerTag = "foreground" | "midground" | "background" | "sketch" | "model";
export type PropAssetType = "3d-model" | "wallpaper" | "brush-pack" | "psd";

export type ElementBase = {
  id: string;
  type: ElementType;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation?: number;
  z?: number;
  /* Living Canvas extensions */
  depth?: number;               // 0–1 parallax intensity
  layerTag?: LayerTag;
  isSketchLayer?: boolean;
  isClickableProp?: boolean;
  propLabel?: string;           // e.g. "Dragon's Blade Katana"
  propAssetType?: PropAssetType;
  category?: string;            // heatmap category e.g. "architecture"
};

export type ImageElement = ElementBase & { type: "image"; src: string };
export type TextElement = ElementBase & { type: "text"; text: string; fontSize: number };
export type AnyElement = ImageElement | TextElement;

export type Page = { id: string; elements: AnyElement[] };

export type FlipbookState = {
  pages: Page[];
  current: number;
  selectedId?: string;
  isRTL: boolean;
  _hasHydrated: boolean;
  setHasHydrated: (v: boolean) => void;
  ensureFirstPage: () => void;
  setCurrent: (i: number) => void;
  next: () => void;
  prev: () => void;
  toggleRTL: () => void;
  addPage: (afterIndex?: number) => void;
  deleteCurrentPage: () => void;
  selectElement: (id: string) => void;
  clearSelection: () => void;
  getSelected: () => AnyElement | undefined;
  addTextBox: (pageId: string) => void;
  addImageFromFile: (pageId: string, fileOrUrl: File | string, at?: { x?: number; y?: number }) => Promise<void>;
  updateElement: (id: string, patch: Partial<AnyElement>) => void;
  removeElement: (id: string) => void;
  importImagesAsPages: (files: File[]) => Promise<void>;
  exportJSON: () => string;
  importJSON: (json: string) => void;
  reset: () => void;
};

/* ── Heatmap ── */
export type HeatmapEntry = {
  dwellMs: number;
  zoomCount: number;
  category: string;
};

export type InterestProfile = Record<string, number>; // category → totalMs

/* ── Living Canvas Store ── */
export type LivingCanvasState = {
  artistVisionUnlocked: boolean;
  capturedEmail: string | null;
  activeLayerFilters: LayerTag[];
  showEmailGate: boolean;
  showPropPopup: boolean;
  activeProp: { label: string; assetType: PropAssetType } | null;
  studioMode: boolean;
  showCommissionForm: boolean;
  parallaxEnabled: boolean;
  heatmapData: Record<string, HeatmapEntry>;
  interestProfile: InterestProfile;

  unlockArtistVision: (email: string) => void;
  toggleLayer: (tag: LayerTag) => void;
  openEmailGate: () => void;
  closeEmailGate: () => void;
  openPropPopup: (label: string, assetType: PropAssetType) => void;
  closePropPopup: () => void;
  enterStudio: () => void;
  exitStudio: () => void;
  openCommissionForm: () => void;
  closeCommissionForm: () => void;
  recordDwell: (elementId: string, ms: number, category: string) => void;
  recordZoom: (elementId: string, category: string) => void;
  computeInterestProfile: () => void;
  getRecommendation: () => string;
};