/**
 * ALU Games SDK - React Integration
 * Provides React hooks for embedding games
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import {
  GameInstance,
  GameStatus,
  GameMetadata,
  GameCategory,
  GameError,
  UseGameOptions,
  UseGameReturn,
  UseGamesOptions,
  UseGamesReturn
} from '../core/types';
import {
  initSDK,
  embedGame as loadGame,
  removeGame as removeGameInstance
} from '../core/game-loader';
import { 
  getAllGames, 
  getGameById, 
  searchGames, 
  getGamesByCategory 
} from '../core/games-registry';

// Initialize SDK on module load
if (typeof window !== 'undefined') {
  initSDK();
}

// ============================================
// useGame Hook
// ============================================

/**
 * Hook for embedding and controlling a single game
 */
export function useGame(options: UseGameOptions): UseGameReturn {
  const {
    gameId,
    containerId,
    width = 800,
    height = 600,
    fullscreen = true,
    muted = false,
    autoplay = true,
    onReady,
    onStart,
    onPause,
    onResume,
    onGameOver,
    onError
  } = options;

  const [instance, setInstance] = useState<GameInstance | null>(null);
  const [metadata, setMetadata] = useState<GameMetadata | null>(null);
  const [status, setStatus] = useState<GameStatus>(GameStatus.IDLE);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<GameError | null>(null);

  const containerIdRef = useRef(containerId || `game-container-${gameId}-${Date.now()}`);

  useEffect(() => {
    let gameInstance: GameInstance | null = null;

    const load = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const gameMetadata = getGameById(gameId);
        if (!gameMetadata) {
          throw { code: 'GAME_NOT_FOUND', message: `Game '${gameId}' not found`, recoverable: true } as GameError;
        }
        setMetadata(gameMetadata);

        gameInstance = await loadGame(gameId, {
          containerId: containerIdRef.current,
          width,
          height,
          fullscreen,
          muted,
          autoplay,
          onReady: () => {
            setStatus(GameStatus.READY);
            onReady?.();
          },
          onStart: () => {
            setStatus(GameStatus.PLAYING);
            onStart?.();
          },
          onPause: () => {
            setStatus(GameStatus.PAUSED);
            onPause?.();
          },
          onResume: () => {
            setStatus(GameStatus.PLAYING);
            onResume?.();
          },
          onGameOver: (score) => {
            setStatus(GameStatus.GAME_OVER);
            onGameOver?.(score);
          },
          onError: (err) => {
            setError(err);
            onError?.(err);
          }
        });

        setInstance(gameInstance);
        setStatus(GameStatus.LOADING);
      } catch (err) {
        const gameError = err as GameError;
        setError(gameError);
        onError?.(gameError);
      } finally {
        setIsLoading(false);
      }
    };

    load();

    return () => {
      if (gameInstance) {
        removeGameInstance(gameInstance.id);
      }
    };
  }, [gameId, width, height, fullscreen, muted, autoplay, onReady, onStart, onPause, onResume, onGameOver, onError]);

  const play = useCallback(async () => {
    if (instance) {
      await instance.play();
    }
  }, [instance]);

  const pause = useCallback(() => {
    if (instance) {
      instance.pause();
    }
  }, [instance]);

  const resume = useCallback(() => {
    if (instance) {
      instance.resume();
    }
  }, [instance]);

  const restart = useCallback(async () => {
    if (instance) {
      await instance.restart();
    }
  }, [instance]);

  const setMuted = useCallback((muted: boolean) => {
    if (instance) {
      instance.setMuted(muted);
    }
  }, [instance]);

  const requestFullscreen = useCallback(async () => {
    if (instance) {
      await instance.requestFullscreen();
    }
  }, [instance]);

  const destroy = useCallback(() => {
    if (instance) {
      removeGameInstance(instance.id);
      setInstance(null);
      setStatus(GameStatus.IDLE);
    }
  }, [instance]);

  return {
    instance,
    metadata,
    status,
    isLoading,
    error,
    play,
    pause,
    resume,
    restart,
    setMuted,
    requestFullscreen,
    destroy
  };
}

// ============================================
// useGames Hook
// ============================================

/**
 * Hook for getting list of available games
 */
export function useGames(options: UseGamesOptions = {}): UseGamesReturn {
  const { category, search, sortBy = 'name', sortOrder = 'asc' } = options;
  const [games, setGames] = useState<GameMetadata[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let result: GameMetadata[];

    if (search) {
      result = searchGames(search);
    } else if (category) {
      result = getGamesByCategory(category);
    } else {
      result = getAllGames();
    }

    // Sort results
    result.sort((a, b) => {
      let comparison = 0;
      if (sortBy === 'name') {
        comparison = a.name.localeCompare(b.name);
      } else if (sortBy === 'category') {
        comparison = a.category.localeCompare(b.category);
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    setGames(result);
    setIsLoading(false);
  }, [category, search, sortBy, sortOrder]);

  const refetch = useCallback(() => {
    setIsLoading(true);
    setError(null);
  }, []);

  return {
    games,
    isLoading,
    error,
    refetch
  };
}

// ============================================
// GameContainer Component - Simplified for build
// Use useGame hook directly instead
// ============================================

// export function GameContainer(props: UseGameOptions & { className?: string }): ReactNode {
//   const { gameId, className, containerId, ...rest } = props;
//   const id = containerId || `game-container-${gameId}-${Date.now()}`;
// 
//   useGame({
//     gameId,
//     containerId: id,
//     ...rest
//   });
// 
//   return <div id={id} className={className} />;
// }

// ============================================
// Exports
// ============================================

export { GameCategory, GameStatus };
export type { GameError, UseGameOptions, UseGameReturn, UseGamesOptions, UseGamesReturn };
export default useGame;
