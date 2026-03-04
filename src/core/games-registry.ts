/**
 * ALU Games SDK - Games Registry
 * Contains metadata for all available games
 */

import { GameMetadata, GameCategory } from './types';

/**
 * Registry of all available games
 * Generated from the games directory
 */
export const GAMES_REGISTRY: Record<string, GameMetadata> = {
  '2048': {
    id: '2048',
    name: '2048',
    description: 'Join the numbers and get to the 2048 tile!',
    category: GameCategory.PUZZLE,
    thumbnail: '/games/2048/logo.png',
    tags: ['puzzle', 'numbers', 'casual', 'strategy'],
    controls: { keyboard: true, mouse: false, touch: true, gamepad: false },
    requiresWebGL: false,
    requiresAudio: false,
    isMultiplayer: false
  },
  'doodle-jump': {
    id: 'doodle-jump',
    name: 'Doodle Jump',
    description: 'Jump as high as you can in this classic arcade game!',
    category: GameCategory.ARCADE,
    thumbnail: '/games/doodle-jump/logo.png',
    tags: ['arcade', 'platformer', 'casual', 'mobile'],
    controls: { keyboard: true, mouse: false, touch: true, gamepad: false },
    requiresWebGL: false,
    requiresAudio: true,
    isMultiplayer: false
  },
  'minecraft-classic': {
    id: 'minecraft-classic',
    name: 'Minecraft Classic',
    description: 'Play a classic version of Minecraft in your browser!',
    category: GameCategory.SIMULATION,
    thumbnail: '/games/minecraft-classic/pack.png',
    tags: ['sandbox', 'building', 'survival', 'creative'],
    controls: { keyboard: true, mouse: true, touch: false, gamepad: false },
    requiresWebGL: true,
    requiresAudio: true,
    isMultiplayer: true
  },
  'chrome-dino': {
    id: 'chrome-dino',
    name: 'Chrome Dino',
    description: 'The classic Chrome dinosaur game - jump over obstacles!',
    category: GameCategory.ARCADE,
    thumbnail: '/games/chrome-dino/favicon.ico',
    tags: ['arcade', 'runner', 'casual', 'endless'],
    controls: { keyboard: true, mouse: false, touch: true, gamepad: false },
    requiresWebGL: false,
    requiresAudio: false,
    isMultiplayer: false
  },
  'cookie-clicker': {
    id: 'cookie-clicker',
    name: 'Cookie Clicker',
    description: 'Click the cookie and become the ultimate cookie tycoon!',
    category: GameCategory.IDLE,
    thumbnail: '/games/cookie-clicker/assets/img/logo.png',
    tags: ['idle', 'clicker', 'incremental', 'casual'],
    controls: { keyboard: false, mouse: true, touch: true, gamepad: false },
    requiresWebGL: false,
    requiresAudio: false,
    isMultiplayer: false
  },
  'slope': {
    id: 'slope',
    name: 'Slope',
    description: 'Navigate your ball through a treacherous slope!',
    category: GameCategory.ACTION,
    thumbnail: '/games/slope/logo.png',
    tags: ['action', 'runner', '3d', 'speed'],
    controls: { keyboard: true, mouse: false, touch: true, gamepad: false },
    requiresWebGL: true,
    requiresAudio: true,
    isMultiplayer: false
  },
  'slope-plus': {
    id: 'slope-plus',
    name: 'Slope Plus',
    description: 'An extended version of the popular Slope game!',
    category: GameCategory.ACTION,
    thumbnail: '/games/slope-plus/logo.png',
    tags: ['action', 'runner', '3d', 'speed'],
    controls: { keyboard: true, mouse: false, touch: true, gamepad: false },
    requiresWebGL: true,
    requiresAudio: true,
    isMultiplayer: false
  },
  'vex3': {
    id: 'vex3',
    name: 'Vex 3',
    description: 'A challenging platformer with deadly obstacles!',
    category: GameCategory.PLATFORMER,
    thumbnail: '/games/vex3/assets/img/Logo.png',
    tags: ['platformer', 'puzzle', 'action', 'skill'],
    controls: { keyboard: true, mouse: false, touch: true, gamepad: false },
    requiresWebGL: false,
    requiresAudio: true,
    isMultiplayer: false
  },
  'vex4': {
    id: 'vex4',
    name: 'Vex 4',
    description: 'The fourth installment of the popular Vex series!',
    category: GameCategory.PLATFORMER,
    thumbnail: '/games/vex4/assets/img/Logo.png',
    tags: ['platformer', 'puzzle', 'action', 'skill'],
    controls: { keyboard: true, mouse: false, touch: true, gamepad: false },
    requiresWebGL: false,
    requiresAudio: true,
    isMultiplayer: false
  },
  'vex5': {
    id: 'vex5',
    name: 'Vex 5',
    description: 'The fifth installment with new challenges!',
    category: GameCategory.PLATFORMER,
    thumbnail: '/games/vex5/assets/img/Logo.png',
    tags: ['platformer', 'puzzle', 'action', 'skill'],
    controls: { keyboard: true, mouse: false, touch: true, gamepad: false },
    requiresWebGL: false,
    requiresAudio: true,
    isMultiplayer: false
  },
  'backrooms': {
    id: 'backrooms',
    name: 'Backrooms',
    description: 'Escape the endless maze of yellow rooms!',
    category: GameCategory.HORROR,
    thumbnail: '/games/backrooms/thumbnail.png',
    tags: ['horror', 'maze', 'survival', 'first-person'],
    controls: { keyboard: true, mouse: true, touch: false, gamepad: false },
    requiresWebGL: true,
    requiresAudio: true,
    isMultiplayer: false
  },
  'baldi': {
    id: 'baldi',
    name: "Baldi's Basics",
    description: 'A horror-style edutainment game with math challenges!',
    category: GameCategory.EDUCATION,
    thumbnail: '/games/baldi/thumbnail.png',
    tags: ['horror', 'education', 'math', 'stealth'],
    controls: { keyboard: true, mouse: false, touch: false, gamepad: false },
    requiresWebGL: true,
    requiresAudio: true,
    isMultiplayer: false
  },
  'fnaf': {
    id: 'fnaf',
    name: 'Five Nights at Freddy\'s',
    description: 'Survive five nights at the pizzeria!',
    category: GameCategory.HORROR,
    thumbnail: '/games/fnaf/thumbnail.png',
    tags: ['horror', 'survival', 'stealth', 'night'],
    controls: { keyboard: false, mouse: true, touch: false, gamepad: false },
    requiresWebGL: false,
    requiresAudio: true,
    isMultiplayer: false
  },
  'fnaf2': {
    id: 'fnaf2',
    name: 'Five Nights at Freddy\'s 2',
    description: 'The second installment of the horror series!',
    category: GameCategory.HORROR,
    thumbnail: '/games/fnaf2/thumbnail.png',
    tags: ['horror', 'survival', 'stealth', 'night'],
    controls: { keyboard: false, mouse: true, touch: false, gamepad: false },
    requiresWebGL: false,
    requiresAudio: true,
    isMultiplayer: false
  },
  'ducklife': {
    id: 'ducklife',
    name: 'Duck Life',
    description: 'Train your duck to become the champion!',
    category: GameCategory.SIMULATION,
    thumbnail: '/games/ducklife/logo.png',
    tags: ['simulation', 'training', 'racing', 'casual'],
    controls: { keyboard: true, mouse: false, touch: false, gamepad: false },
    requiresWebGL: true,
    requiresAudio: true,
    isMultiplayer: false
  },
  'ducklife2': {
    id: 'ducklife2',
    name: 'Duck Life 2',
    description: 'Train your duck for the World Championship!',
    category: GameCategory.SIMULATION,
    thumbnail: '/games/ducklife2/logo.png',
    tags: ['simulation', 'training', 'racing', 'casual'],
    controls: { keyboard: true, mouse: false, touch: false, gamepad: false },
    requiresWebGL: true,
    requiresAudio: true,
    isMultiplayer: false
  },
  'ducklife3': {
    id: 'ducklife3',
    name: 'Duck Life 3',
    description: 'Evolve your duck and compete in new challenges!',
    category: GameCategory.SIMULATION,
    thumbnail: '/games/ducklife3/logo.png',
    tags: ['simulation', 'training', 'evolution', 'casual'],
    controls: { keyboard: true, mouse: false, touch: false, gamepad: false },
    requiresWebGL: true,
    requiresAudio: true,
    isMultiplayer: false
  },
  'ducklife4': {
    id: 'ducklife4',
    name: 'Duck Life 4',
    description: 'The final chapter of the Duck Life series!',
    category: GameCategory.SIMULATION,
    thumbnail: '/games/ducklife4/logo.png',
    tags: ['simulation', 'training', 'racing', 'casual'],
    controls: { keyboard: true, mouse: false, touch: false, gamepad: false },
    requiresWebGL: true,
    requiresAudio: true,
    isMultiplayer: false
  },
  'tunnel-rush': {
    id: 'tunnel-rush',
    name: 'Tunnel Rush',
    description: 'Dodge obstacles in a colorful tunnel!',
    category: GameCategory.ACTION,
    thumbnail: '/games/tunnelrush/logo.png',
    tags: ['action', 'runner', '3d', 'reflexes'],
    controls: { keyboard: true, mouse: false, touch: true, gamepad: false },
    requiresWebGL: true,
    requiresAudio: true,
    isMultiplayer: false
  },
  'bitlife': {
    id: 'bitlife',
    name: 'BitLife',
    description: 'Live your virtual life from birth to death!',
    category: GameCategory.SIMULATION,
    thumbnail: '/games/bitlife/logo.png',
    tags: ['simulation', 'life', 'text-based', 'choices'],
    controls: { keyboard: false, mouse: true, touch: true, gamepad: false },
    requiresWebGL: true,
    requiresAudio: true,
    isMultiplayer: false
  },
  'rooftop-sniper': {
    id: 'rooftop-sniper',
    name: 'Rooftop Sniper',
    description: 'A sniper game set on city rooftops!',
    category: GameCategory.SHOOTER,
    thumbnail: '/games/rooftop-sniper/logo.png',
    tags: ['sniper', 'shooting', 'precision', 'action'],
    controls: { keyboard: true, mouse: true, touch: false, gamepad: false },
    requiresWebGL: true,
    requiresAudio: true,
    isMultiplayer: false
  },
  'retro-bowl': {
    id: 'retro-bowl',
    name: 'Retro Bowl',
    description: 'A retro-style American football game!',
    category: GameCategory.SPORTS,
    thumbnail: '/games/retro-bowl/logo.png',
    tags: ['sports', 'football', 'retro', 'arcade'],
    controls: { keyboard: true, mouse: false, touch: true, gamepad: false },
    requiresWebGL: false,
    requiresAudio: true,
    isMultiplayer: false
  },
  'fall-boys': {
    id: 'fall-boys',
    name: 'Fall Boys',
    description: 'Compete in obstacle courses with other players!',
    category: GameCategory.ACTION,
    thumbnail: '/games/fall-boys/logo.png',
    tags: ['action', 'obstacle', 'multiplayer', 'competition'],
    controls: { keyboard: true, mouse: false, touch: true, gamepad: false },
    requiresWebGL: true,
    requiresAudio: true,
    isMultiplayer: false
  },
  'temple-run-2': {
    id: 'temple-run-2',
    name: 'Temple Run 2',
    description: 'Run through ancient temples escaping from demons!',
    category: GameCategory.RUNNER,
    thumbnail: '/games/temple-run-2/logo.png',
    tags: ['runner', 'endless', '3d', 'adventure'],
    controls: { keyboard: false, mouse: false, touch: true, gamepad: false },
    requiresWebGL: true,
    requiresAudio: true,
    isMultiplayer: false
  },
  'firewater': {
    id: 'firewater',
    name: 'Fireboy and Watergirl',
    description: 'A cooperative puzzle platformer!',
    category: GameCategory.PUZZLE,
    thumbnail: '/games/firewater/logo.png',
    tags: ['puzzle', 'platformer', 'cooperative', 'multiplayer'],
    controls: { keyboard: true, mouse: false, touch: false, gamepad: false },
    requiresWebGL: false,
    requiresAudio: true,
    isMultiplayer: true
  },
  'firewater2': {
    id: 'firewater2',
    name: 'Fireboy and Watergirl 2',
    description: 'New temples to explore with both characters!',
    category: GameCategory.PUZZLE,
    thumbnail: '/games/firewater2/logo.png',
    tags: ['puzzle', 'platformer', 'cooperative', 'multiplayer'],
    controls: { keyboard: true, mouse: false, touch: false, gamepad: false },
    requiresWebGL: false,
    requiresAudio: true,
    isMultiplayer: true
  },
  'moto-x3m': {
    id: 'moto-x3m',
    name: 'Moto X3M',
    description: 'Extreme motorcycle racing with stunts!',
    category: GameCategory.RACING,
    thumbnail: '/games/moto-x3m/logo.png',
    tags: ['racing', 'motorcycle', 'stunts', 'action'],
    controls: { keyboard: true, mouse: false, touch: true, gamepad: false },
    requiresWebGL: false,
    requiresAudio: true,
    isMultiplayer: false
  },
  'cell-machine': {
    id: 'cell-machine',
    name: 'Cell Machine',
    description: 'A cellular automaton puzzle game!',
    category: GameCategory.PUZZLE,
    thumbnail: '/games/cell-machine/thumbnail.png',
    tags: ['puzzle', 'simulation', 'cellular', 'automaton'],
    controls: { keyboard: true, mouse: true, touch: false, gamepad: false },
    requiresWebGL: true,
    requiresAudio: false,
    isMultiplayer: false
  },
  'doom': {
    id: 'doom',
    name: 'Doom',
    description: 'The classic FPS game in your browser!',
    category: GameCategory.SHOOTER,
    thumbnail: '/games/doom/logo.png',
    tags: ['shooter', 'fps', 'classic', 'action'],
    controls: { keyboard: true, mouse: true, touch: false, gamepad: false },
    requiresWebGL: true,
    requiresAudio: true,
    isMultiplayer: false
  },
  'idle-breakout': {
    id: 'idle-breakout',
    name: 'Idle Breakout',
    description: 'Combine idle mechanics with breakout!',
    category: GameCategory.IDLE,
    thumbnail: '/games/idle-breakout/logo.png',
    tags: ['idle', 'breakout', 'incremental', 'casual'],
    controls: { keyboard: false, mouse: true, touch: true, gamepad: false },
    requiresWebGL: false,
    requiresAudio: true,
    isMultiplayer: false
  },
  'grindcraft': {
    id: 'grindcraft',
    name: 'Grindcraft',
    description: 'Minecraft-inspired idle clicker game!',
    category: GameCategory.IDLE,
    thumbnail: '/games/grindcraft/logo.png',
    tags: ['idle', 'clicker', 'minecraft', 'crafting'],
    controls: { keyboard: false, mouse: true, touch: true, gamepad: false },
    requiresWebGL: false,
    requiresAudio: false,
    isMultiplayer: false
  },
  'doge-miner': {
    id: 'doge-miner',
    name: 'Doge Miner',
    description: 'Mine for dogecoins in this clicker game!',
    category: GameCategory.IDLE,
    thumbnail: '/games/doge-miner/logo.png',
    tags: ['idle', 'clicker', 'mining', 'crypto'],
    controls: { keyboard: false, mouse: true, touch: true, gamepad: false },
    requiresWebGL: false,
    requiresAudio: false,
    isMultiplayer: false
  },
  'basketball-stars': {
    id: 'basketball-stars',
    name: 'Basketball Stars',
    description: 'Play basketball against the stars!',
    category: GameCategory.SPORTS,
    thumbnail: '/games/basketball-stars/logo.png',
    tags: ['sports', 'basketball', 'arcade', '2v2'],
    controls: { keyboard: true, mouse: false, touch: true, gamepad: false },
    requiresWebGL: false,
    requiresAudio: true,
    isMultiplayer: false
  },
  'cannon-basketball-4': {
    id: 'cannon-basketball-4',
    name: 'Cannon Basketball 4',
    description: 'Shoot basketballs through hoops using cannons!',
    category: GameCategory.PUZZLE,
    thumbnail: '/games/cannon-basketball-4/logo.png',
    tags: ['puzzle', 'physics', 'basketball', 'cannon'],
    controls: { keyboard: false, mouse: true, touch: true, gamepad: false },
    requiresWebGL: false,
    requiresAudio: true,
    isMultiplayer: false
  },
  'line-rider': {
    id: 'line-rider',
    name: 'Line Rider',
    description: 'Draw lines and watch the rider go!',
    category: GameCategory.SANDBOX,
    thumbnail: '/games/line-rider/logo.png',
    tags: ['sandbox', 'drawing', 'physics', 'creative'],
    controls: { keyboard: true, mouse: true, touch: false, gamepad: false },
    requiresWebGL: false,
    requiresAudio: true,
    isMultiplayer: false
  },
  'just-one-boss': {
    id: 'just-one-boss',
    name: 'Just One Boss',
    description: 'Fight against a powerful boss!',
    category: GameCategory.ACTION,
    thumbnail: '/games/just-one-boss/logo.png',
    tags: ['action', 'boss', 'fight', 'arcade'],
    controls: { keyboard: true, mouse: false, touch: true, gamepad: false },
    requiresWebGL: false,
    requiresAudio: true,
    isMultiplayer: false
  },
  'evil-glitch': {
    id: 'evil-glitch',
    name: 'Evil Glitch',
    description: 'A glitchy tactical shooter!',
    category: GameCategory.SHOOTER,
    thumbnail: '/games/evil-glitch/logo.png',
    tags: ['shooter', 'tactical', 'glitch', 'arcade'],
    controls: { keyboard: true, mouse: true, touch: false, gamepad: false },
    requiresWebGL: false,
    requiresAudio: true,
    isMultiplayer: false
  },
  'superhot': {
    id: 'superhot',
    name: 'SUPERHOT',
    description: 'Time moves only when you move!',
    category: GameCategory.SHOOTER,
    thumbnail: '/games/superhot/logo.png',
    tags: ['shooter', 'fps', 'time', 'tactical'],
    controls: { keyboard: true, mouse: true, touch: false, gamepad: false },
    requiresWebGL: true,
    requiresAudio: true,
    isMultiplayer: false
  },
  'death-run-3d': {
    id: 'death-run-3d',
    name: 'Death Run 3D',
    description: 'An endless runner with deadly traps!',
    category: GameCategory.RUNNER,
    thumbnail: '/games/death-run-3d/logo.png',
    tags: ['runner', '3d', 'obstacles', 'speed'],
    controls: { keyboard: true, mouse: false, touch: true, gamepad: false },
    requiresWebGL: true,
    requiresAudio: true,
    isMultiplayer: false
  },
  'eaglercraft-1-8-8': {
    id: 'eaglercraft-1-8-8',
    name: 'Eaglercraft 1.8.8',
    description: 'Minecraft in the browser - version 1.8.8!',
    category: GameCategory.SANDBOX,
    thumbnail: '/games/eaglercraft-1-8-8/logo.png',
    tags: ['sandbox', 'minecraft', 'building', 'survival'],
    controls: { keyboard: true, mouse: true, touch: false, gamepad: false },
    requiresWebGL: true,
    requiresAudio: true,
    isMultiplayer: true
  },
  'sm64': {
    id: 'sm64',
    name: 'Super Mario 64',
    description: 'Play Mario 64 in your browser!',
    category: GameCategory.PLATFORMER,
    thumbnail: '/games/sm64/logo.png',
    tags: ['platformer', '3d', 'classic', 'adventure'],
    controls: { keyboard: true, mouse: true, touch: false, gamepad: true },
    requiresWebGL: true,
    requiresAudio: true,
    isMultiplayer: false
  },
  'draw-the-hill': {
    id: 'draw-the-hill',
    name: 'Draw the Hill',
    description: 'Draw your path to the finish!',
    category: GameCategory.PUZZLE,
    thumbnail: '/games/draw-the-hill/logo.png',
    tags: ['puzzle', 'drawing', 'physics', 'creative'],
    controls: { keyboard: false, mouse: true, touch: true, gamepad: false },
    requiresWebGL: false,
    requiresAudio: true,
    isMultiplayer: false
  },
  'you-are-bezos': {
    id: 'you-are-bezos',
    name: 'You Are Bezos',
    description: 'Help Bezos reach space!',
    category: GameCategory.IDLE,
    thumbnail: '/games/you-are-bezos/logo.png',
    tags: ['idle', 'clicker', 'space', 'satire'],
    controls: { keyboard: false, mouse: true, touch: true, gamepad: false },
    requiresWebGL: false,
    requiresAudio: false,
    isMultiplayer: false
  },
  'there-is-no-game': {
    id: 'there-is-no-game',
    name: 'There Is No Game',
    description: 'A puzzle game where you talk to the game itself!',
    category: GameCategory.PUZZLE,
    thumbnail: '/games/there-is-no-game/logo.png',
    tags: ['puzzle', 'meta', 'humor', 'story'],
    controls: { keyboard: true, mouse: true, touch: false, gamepad: false },
    requiresWebGL: false,
    requiresAudio: true,
    isMultiplayer: false
  },
  'sort-the-court': {
    id: 'sort-the-court',
    name: 'Sort the Court',
    description: 'Make decisions as the royal advisor!',
    category: GameCategory.STRATEGY,
    thumbnail: '/games/sort-the-court/logo.png',
    tags: ['strategy', 'choices', 'medieval', 'pixel'],
    controls: { keyboard: true, mouse: true, touch: true, gamepad: false },
    requiresWebGL: false,
    requiresAudio: true,
    isMultiplayer: false
  },
  'suika-combination': {
    id: 'suika-combination',
    name: 'Suika Combination',
    description: 'Merge fruits like Suika Game!',
    category: GameCategory.PUZZLE,
    thumbnail: '/games/suika-combination/logo.png',
    tags: ['puzzle', 'merge', 'fruits', 'casual'],
    controls: { keyboard: false, mouse: true, touch: true, gamepad: false },
    requiresWebGL: false,
    requiresAudio: false,
    isMultiplayer: false
  },
  'game-inside': {
    id: 'game-inside',
    name: 'Game Inside',
    description: 'A game within a game!',
    category: GameCategory.PUZZLE,
    thumbnail: '/games/game-inside/logo.png',
    tags: ['puzzle', 'meta', '4d', 'maze'],
    controls: { keyboard: true, mouse: true, touch: false, gamepad: false },
    requiresWebGL: true,
    requiresAudio: true,
    isMultiplayer: false
  },
  'help-no-brake': {
    id: 'help-no-brake',
    name: 'Help! No Brake',
    description: 'A physics-based platformer!',
    category: GameCategory.PLATFORMER,
    thumbnail: '/games/help-no-brake/logo.png',
    tags: ['platformer', 'physics', 'puzzle', 'coop'],
    controls: { keyboard: true, mouse: false, touch: false, gamepad: false },
    requiresWebGL: true,
    requiresAudio: true,
    isMultiplayer: false
  },
  'ctf': {
    id: 'ctf',
    name: 'CTR - Crash Team Racing',
    description: 'Play the classic kart racer in your browser!',
    category: GameCategory.RACING,
    thumbnail: '/games/ctr/logo.png',
    tags: ['racing', 'kart', 'classic', 'multiplayer'],
    controls: { keyboard: true, mouse: false, touch: false, gamepad: true },
    requiresWebGL: true,
    requiresAudio: true,
    isMultiplayer: false
  },
  'ul6': {
    id: 'ul6',
    name: 'Urban Legend',
    description: 'Urban legend spreader!',
    category: GameCategory.ACTION,
    thumbnail: '/games/ul6/logo.png',
    tags: ['action', 'horror', 'myths', 'survival'],
    controls: { keyboard: true, mouse: true, touch: false, gamepad: false },
    requiresWebGL: true,
    requiresAudio: true,
    isMultiplayer: false
  },
  'minesweeper': {
    id: 'minesweeper',
    name: 'Minesweeper',
    description: 'The classic mine-finding puzzle game!',
    category: GameCategory.PUZZLE,
    thumbnail: '/games/minesweeper/logo.png',
    tags: ['puzzle', 'classic', 'logic', 'mines'],
    controls: { keyboard: false, mouse: true, touch: true, gamepad: false },
    requiresWebGL: false,
    requiresAudio: false,
    isMultiplayer: false
  },
  'pvz': {
    id: 'pvz',
    name: 'Plants vs Zombies',
    description: 'Defend your garden from zombies!',
    category: GameCategory.TOWER_DEFENSE,
    thumbnail: '/games/pvz/logo.png',
    tags: ['tower-defense', 'strategy', 'plants', 'zombies'],
    controls: { keyboard: false, mouse: true, touch: true, gamepad: false },
    requiresWebGL: false,
    requiresAudio: true,
    isMultiplayer: false
  },
  'sans-fight': {
    id: 'sans-fight',
    name: 'Sans Fight',
    description: 'Fight against Sans from Undertale!',
    category: GameCategory.FIGHTING,
    thumbnail: '/games/sans-fight/logo.png',
    tags: ['fighting', 'undertale', 'boss', 'pixel'],
    controls: { keyboard: true, mouse: false, touch: false, gamepad: false },
    requiresWebGL: false,
    requiresAudio: true,
    isMultiplayer: false
  },
  'worlds-hardest-game': {
    id: 'worlds-hardest-game',
    name: "World's Hardest Game",
    description: 'The hardest game in the world!',
    category: GameCategory.PUZZLE,
    thumbnail: '/games/worlds-hardest-game/logo.png',
    tags: ['puzzle', 'timing', ' reflex', 'hard'],
    controls: { keyboard: true, mouse: false, touch: false, gamepad: false },
    requiresWebGL: false,
    requiresAudio: true,
    isMultiplayer: false
  },
  'worlds-hardest-game-2': {
    id: 'worlds-hardest-game-2',
    name: "World's Hardest Game 2",
    description: 'The sequel to the hardest game!',
    category: GameCategory.PUZZLE,
    thumbnail: '/games/worlds-hardest-game-2/logo.png',
    tags: ['puzzle', 'timing', 'reflex', 'hard'],
    controls: { keyboard: true, mouse: false, touch: false, gamepad: false },
    requiresWebGL: false,
    requiresAudio: true,
    isMultiplayer: false
  }
};

/**
 * Get all available games
 */
export function getAllGames(): GameMetadata[] {
  return Object.values(GAMES_REGISTRY);
}

/**
 * Get a specific game by ID
 */
export function getGameById(id: string): GameMetadata | null {
  return GAMES_REGISTRY[id] || null;
}

/**
 * Get games by category
 */
export function getGamesByCategory(category: GameCategory): GameMetadata[] {
  return getAllGames().filter(game => game.category === category);
}

/**
 * Search games by query
 */
export function searchGames(query: string): GameMetadata[] {
  const lowerQuery = query.toLowerCase();
  return getAllGames().filter(game => 
    game.name.toLowerCase().includes(lowerQuery) ||
    game.description.toLowerCase().includes(lowerQuery) ||
    game.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
}
