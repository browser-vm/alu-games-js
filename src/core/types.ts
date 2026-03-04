/**
 * ALU Games SDK - Core Types and Interfaces
 */

// ============================================
// Enums
// ============================================

export enum GameCategory {
  PUZZLE = 'puzzle',
  ACTION = 'action',
  ADVENTURE = 'adventure',
  SPORTS = 'sports',
  STRATEGY = 'strategy',
  ARCADE = 'arcade',
  SIMULATION = 'simulation',
  EDUCATION = 'education',
  HORROR = 'horror',
  PLATFORMER = 'platformer',
  SHOOTER = 'shooter',
  RUNNER = 'runner',
  RACING = 'racing',
  IDLE = 'idle',
  SANDBOX = 'sandbox',
  TOWER_DEFENSE = 'tower_defense',
  FIGHTING = 'fighting'
}

export enum GameStatus {
  IDLE = 'idle',
  LOADING = 'loading',
  READY = 'ready',
  PLAYING = 'playing',
  PAUSED = 'paused',
  GAME_OVER = 'game_over',
  ERROR = 'error'
}

export enum ErrorCode {
  GAME_NOT_FOUND = 'GAME_NOT_FOUND',
  ASSET_LOAD_FAILED = 'ASSET_LOAD_FAILED',
  WEBGL_UNAVAILABLE = 'WEBGL_UNAVAILABLE',
  CONTAINER_NOT_FOUND = 'CONTAINER_NOT_FOUND',
  UNSUPPORTED_BROWSER = 'UNSUPPORTED_BROWSER'
}

// ============================================
// Interfaces
// ============================================

export interface GameControls {
  keyboard: boolean;
  mouse: boolean;
  touch: boolean;
  gamepad: boolean;
}

export interface GameMetadata {
  id: string;
  name: string;
  description: string;
  category: GameCategory;
  thumbnail: string;
  tags: string[];
  controls: GameControls;
  requiresWebGL: boolean;
  requiresAudio: boolean;
  isMultiplayer: boolean;
}

export interface GameError {
  code: ErrorCode;
  message: string;
  recoverable: boolean;
}

export interface EmbedOptions {
  containerId: string;
  width?: number;
  height?: number;
  fullscreen?: boolean;
  muted?: boolean;
  autoplay?: boolean;
  locale?: string;
  onReady?: () => void;
  onStart?: () => void;
  onPause?: () => void;
  onResume?: () => void;
  onGameOver?: (score?: number) => void;
  onError?: (error: GameError) => void;
}

export interface GameInstance {
  id: string;
  gameId: string;
  metadata: GameMetadata;
  status: GameStatus;
  play: () => Promise<void>;
  pause: () => void;
  resume: () => void;
  restart: () => Promise<void>;
  setMuted: (muted: boolean) => void;
  setVolume: (volume: number) => void;
  requestFullscreen: () => Promise<void>;
  exitFullscreen: () => Promise<void>;
  getScore: () => number | null;
  destroy: () => void;
}

export interface ALUGamesConfig {
  basePath?: string;
  cacheEnabled?: boolean;
  maxCacheSize?: number;
  preloadNextGame?: boolean;
  analyticsEnabled?: boolean;
  defaultLocale?: string;
  errorHandler?: (error: GameError) => void;
}

export interface CompatibilityReport {
  supported: boolean;
  webgl: boolean;
  audio: boolean;
  issues: string[];
}

export interface UseGameOptions {
  gameId: string;
  containerId?: string;
  width?: number;
  height?: number;
  fullscreen?: boolean;
  muted?: boolean;
  autoplay?: boolean;
  onReady?: () => void;
  onStart?: () => void;
  onPause?: () => void;
  onResume?: () => void;
  onGameOver?: (score?: number) => void;
  onError?: (error: GameError) => void;
}

export interface UseGameReturn {
  instance: GameInstance | null;
  metadata: GameMetadata | null;
  status: GameStatus;
  isLoading: boolean;
  error: GameError | null;
  play: () => Promise<void>;
  pause: () => void;
  resume: () => void;
  restart: () => Promise<void>;
  setMuted: (muted: boolean) => void;
  requestFullscreen: () => Promise<void>;
  destroy: () => void;
}

export interface UseGamesOptions {
  category?: GameCategory;
  search?: string;
  sortBy?: 'name' | 'category' | 'date';
  sortOrder?: 'asc' | 'desc';
}

export interface UseGamesReturn {
  games: GameMetadata[];
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}

export interface AssetsManifest {
  games: {
    [gameId: string]: {
      assets: string[];
      totalSize: number;
    };
  };
  version: string;
}

// ============================================
// Main API Interface
// ============================================

export interface ALUGamesAPI {
  init(config?: ALUGamesConfig): Promise<void>;
  getGames(): GameMetadata[];
  getGame(id: string): GameMetadata | null;
  searchGames(query: string): GameMetadata[];
  getGamesByCategory(category: GameCategory): GameMetadata[];
  embedGame(gameId: string, options: EmbedOptions): Promise<GameInstance>;
  removeGame(instanceId: string): void;
  getActiveInstances(): GameInstance[];
  checkCompatibility(): CompatibilityReport;
  version: string;
}
