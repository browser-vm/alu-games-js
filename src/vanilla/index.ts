/**
 * ALU Games SDK - Vanilla JS Entry Point
 * Provides window.aluGames global API
 */

import {
  ALUGamesAPI,
  ALUGamesConfig,
  GameMetadata,
  GameCategory,
  EmbedOptions,
  GameInstance,
  CompatibilityReport
} from '../core/types';
import {
  initSDK,
  checkCompatibility,
  embedGame as loadGame,
  removeGame as removeGameInstance,
  getActiveInstances as getActiveGameInstances
} from '../core/game-loader';
import { 
  getAllGames as fetchAllGames, 
  getGameById as fetchGameById, 
  searchGames as findGames, 
  getGamesByCategory as fetchGamesByCategory 
} from '../core/games-registry';

// Create the global API object
const aluGamesAPI: ALUGamesAPI = {
  version: '1.0.0',

  async init(config?: ALUGamesConfig): Promise<void> {
    await initSDK(config);
  },

  getGames(): GameMetadata[] {
    return fetchAllGames();
  },

  getGame(id: string): GameMetadata | null {
    return fetchGameById(id);
  },

  searchGames(query: string): GameMetadata[] {
    return findGames(query);
  },

  getGamesByCategory(category: GameCategory): GameMetadata[] {
    return fetchGamesByCategory(category);
  },

  async embedGame(gameId: string, options: EmbedOptions): Promise<GameInstance> {
    return loadGame(gameId, options);
  },

  removeGame(instanceId: string): void {
    removeGameInstance(instanceId);
  },

  getActiveInstances(): GameInstance[] {
    return getActiveGameInstances();
  },

  checkCompatibility(): CompatibilityReport {
    return checkCompatibility();
  }
};

// Export for different module systems
export default aluGamesAPI;
export { aluGamesAPI as ALUGamesAPI };
export * from '../core/types';

// Browser Global Registration
if (typeof window !== 'undefined') {
  (window as any).aluGames = aluGamesAPI;
  (window as any).ALUGames = aluGamesAPI;
}

// ES Module Export
export const init = aluGamesAPI.init;
export const getGames = aluGamesAPI.getGames;
export const getGame = aluGamesAPI.getGame;
export const searchGames = aluGamesAPI.searchGames;
export const getGamesByCategory = aluGamesAPI.getGamesByCategory;
export const embed = aluGamesAPI.embedGame;
export const remove = aluGamesAPI.removeGame;
export const getActiveInstances = aluGamesAPI.getActiveInstances;
export const checkBrowserCompatibility = aluGamesAPI.checkCompatibility;
