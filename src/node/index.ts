/**
 * ALU Games SDK - Node.js Utilities
 * Server-side utilities for SSR/SSG support
 */

import type { GameMetadata, GameCategory, AssetsManifest } from '../core/types';
import { getAllGames, getGameById, getGamesByCategory, searchGames } from '../core/games-registry';

/**
 * Get game metadata for SSR
 */
export function getGameMetadata(gameId: string): GameMetadata | null {
  return getGameById(gameId);
}

/**
 * Get all games metadata for SSR
 */
export function getAllGamesMetadata(): GameMetadata[] {
  return getAllGames();
}

/**
 * Filter games by category
 */
export function getGamesByCategorySync(category: GameCategory): GameMetadata[] {
  return getGamesByCategory(category);
}

/**
 * Search games
 */
export function searchGamesSync(query: string): GameMetadata[] {
  return searchGames(query);
}

/**
 * Generate game page HTML for SSG
 * Returns a basic HTML template with the game container
 */
export function generateGameHTML(
  gameId: string,
  options: {
    width?: number;
    height?: number;
    title?: string;
  } = {}
): string {
  const { width = 800, height = 600, title = 'ALU Games' } = options;
  
  const metadata = getGameById(gameId);
  const gameTitle = metadata?.name || gameId;
  
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${gameTitle} - ${title}</title>
  <style>
    body {
      margin: 0;
      padding: 0;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      background: #1a1a2e;
    }
    #game-container {
      width: ${width}px;
      height: ${height}px;
      max-width: 100vw;
      max-height: 100vh;
    }
    #game-container iframe {
      width: 100%;
      height: 100%;
      border: none;
    }
  </style>
</head>
<body>
  <div id="game-container"></div>
  <script type="module">
    import { embedGame, init } from 'alu-games-sdk';
    
    await init({ basePath: '/games/' });
    
    await embedGame('${gameId}', {
      containerId: 'game-container',
      width: ${width},
      height: ${height}
    });
  </script>
</body>
</html>`;
}

/**
 * Get assets manifest for build processes
 */
export function getAssetsManifest(): AssetsManifest {
  const games = getAllGames();
  
  const manifest: AssetsManifest = {
    games: {},
    version: '1.0.0'
  };
  
  for (const game of games) {
    // In a real implementation, this would scan the game directories
    // For now, we return basic structure
    manifest.games[game.id] = {
      assets: [`/games/${game.id}/index.html`],
      totalSize: 0 // Would be calculated at build time
    };
  }
  
  return manifest;
}

/**
 * Get list of game IDs
 */
export function getGameIds(): string[] {
  return getAllGames().map((game: GameMetadata) => game.id);
}

/**
 * Check if a game exists
 */
export function gameExists(gameId: string): boolean {
  return getGameById(gameId) !== null;
}
