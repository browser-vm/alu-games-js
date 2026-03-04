/**
 * ALU Games SDK - Core Game Loader
 * Handles loading and embedding games into the DOM
 */

import {
  GameInstance,
  GameStatus,
  EmbedOptions,
  GameError,
  ErrorCode,
  ALUGamesConfig,
  CompatibilityReport
} from './types';
import { getGameById, getAllGames, getGamesByCategory, searchGames } from './games-registry';

// ============================================
// State Management
// ============================================

let config: ALUGamesConfig = {
  basePath: '/games/',
  cacheEnabled: true,
  maxCacheSize: 100,
  preloadNextGame: false,
  analyticsEnabled: false,
  defaultLocale: 'en'
};

let initialized = false;
const instances: Map<string, GameInstance> = new Map();
let instanceCounter = 0;

// ============================================
// Utility Functions
// ============================================

function generateInstanceId(): string {
  return `game-instance-${++instanceCounter}`;
}

function createGameError(code: ErrorCode, message: string, recoverable = true): GameError {
  return { code, message, recoverable };
}

// ============================================
// Game Loading
// ============================================

/**
 * Load a game into a container element
 */
export async function embedGame(
  gameId: string,
  options: EmbedOptions
): Promise<GameInstance> {
  // Get game metadata
  const metadata = getGameById(gameId);
  if (!metadata) {
    const error = createGameError(
      ErrorCode.GAME_NOT_FOUND,
      `Game '${gameId}' not found`
    );
    throw error;
  }

  // Check container exists
  const container = document.getElementById(options.containerId);
  if (!container) {
    const error = createGameError(
      ErrorCode.CONTAINER_NOT_FOUND,
      `Container '#${options.containerId}' not found`
    );
    throw error;
  }

  // Check WebGL if required
  if (metadata.requiresWebGL && !checkWebGLSupport()) {
    const error = createGameError(
      ErrorCode.WEBGL_UNAVAILABLE,
      'WebGL is required but not available in your browser'
    );
    if (options.onError) options.onError(error);
    throw error;
  }

  // Generate instance ID
  const instanceId = generateInstanceId();

  // Create container element
  const gameContainer = document.createElement('div');
  gameContainer.id = `${options.containerId}-game-${instanceId}`;
  gameContainer.style.width = `${options.width || 800}px`;
  gameContainer.style.height = `${options.height || 600}px`;
  gameContainer.style.position = 'relative';
  gameContainer.style.overflow = 'hidden';

  // Create iframe for the game
  const iframe = document.createElement('iframe');
  iframe.style.width = '100%';
  iframe.style.height = '100%';
  iframe.style.border = 'none';
  iframe.style.display = 'block';
  iframe.setAttribute('allow', 'autoplay; fullscreen; microphone');
  iframe.setAttribute('allowfullscreen', 'true');

  gameContainer.appendChild(iframe);
  container.appendChild(gameContainer);

  // Create game instance object
  const instance: GameInstance = {
    id: instanceId,
    gameId,
    metadata,
    status: GameStatus.LOADING,

    async play() {
      if (this.status === GameStatus.READY || this.status === GameStatus.PAUSED) {
        this.status = GameStatus.PLAYING;
        options.onStart?.();
      }
    },

    pause() {
      if (this.status === GameStatus.PLAYING) {
        this.status = GameStatus.PAUSED;
        options.onPause?.();
      }
    },

    resume() {
      if (this.status === GameStatus.PAUSED) {
        this.status = GameStatus.PLAYING;
        options.onResume?.();
      }
    },

    async restart() {
      await embedGame(gameId, options);
      this.destroy();
    },

    setMuted(muted: boolean) {
      iframe.contentWindow?.postMessage(
        { type: 'setMuted', value: muted },
        '*'
      );
    },

    setVolume(volume: number) {
      iframe.contentWindow?.postMessage(
        { type: 'setVolume', value: volume },
        '*'
      );
    },

    async requestFullscreen() {
      if (gameContainer.requestFullscreen) {
        await gameContainer.requestFullscreen();
      }
    },

    async exitFullscreen() {
      if (document.exitFullscreen) {
        await document.exitFullscreen();
      }
    },

    getScore() {
      return null;
    },

    destroy() {
      const idx = [...instances.entries()].find(([, v]) => v.id === instanceId);
      if (idx) instances.delete(idx[0]);
      gameContainer.remove();
    }
  };

  // Store instance
  instances.set(instanceId, instance);

  // Load game in iframe
  try {
    const gamePath = `${config.basePath}${gameId}/index.html`;
    iframe.src = gamePath;

    iframe.onload = () => {
      instance.status = GameStatus.READY;
      options.onReady?.();

      if (options.autoplay !== false) {
        instance.status = GameStatus.PLAYING;
        options.onStart?.();
      }
    };

    iframe.onerror = () => {
      instance.status = GameStatus.ERROR;
      const error = createGameError(
        ErrorCode.ASSET_LOAD_FAILED,
        `Failed to load game '${gameId}'`
      );
      options.onError?.(error);
    };
  } catch (error) {
    instance.status = GameStatus.ERROR;
    const err = createGameError(
      ErrorCode.ASSET_LOAD_FAILED,
      `Error loading game: ${error}`
    );
    options.onError?.(err);
    throw err;
  }

  return instance;
}

/**
 * Remove a game instance
 */
export function removeGame(instanceId: string): void {
  const instance = instances.get(instanceId);
  if (instance) {
    instance.destroy();
  }
}

/**
 * Get all active instances
 */
export function getActiveInstances(): GameInstance[] {
  return Array.from(instances.values());
}

// ============================================
// Initialization
// ============================================

/**
 * Initialize the SDK with configuration
 */
export async function initSDK(userConfig?: ALUGamesConfig): Promise<void> {
  config = { ...config, ...userConfig };
  initialized = true;
}

/**
 * Check if the SDK has been initialized
 */
export function isInitialized(): boolean {
  return initialized;
}

/**
 * Get current configuration
 */
export function getConfig(): ALUGamesConfig {
  return { ...config };
}

// ============================================
// Compatibility Checks
// ============================================

/**
 * Check if WebGL is supported
 */
function checkWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

/**
 * Check browser compatibility
 */
export function checkCompatibility(): CompatibilityReport {
  const webgl = checkWebGLSupport();
  const audio = typeof AudioContext !== 'undefined' || typeof (window as unknown as { webkitAudioContext?: unknown }).webkitAudioContext !== 'undefined';

  const issues: string[] = [];

  if (!webgl) {
    issues.push('WebGL is not supported - some games may not work');
  }

  if (!audio) {
    issues.push('Web Audio is not supported');
  }

  return {
    supported: true,
    webgl,
    audio,
    issues
  };
}

// ============================================
// Export Functions
// ============================================

export const gamesAPI = {
  init: initSDK,
  isInitialized,
  getGames: getAllGames,
  getGame: getGameById,
  searchGames,
  getGamesByCategory,
  embedGame,
  removeGame,
  getActiveInstances,
  checkCompatibility,
  getConfig
};

export default gamesAPI;
