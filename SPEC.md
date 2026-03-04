# ALU Games SDK - Tech Specs

## 1. Package Overview

**Package Name:** `alu-games-sdk`  
**Language:** TypeScript  
**Supported Platforms:** 
- Web browsers (vanilla JS/HTML)
- React-based frameworks (React 16.8+)
- Node.js (for SSR/SSG support)

**Core Functionality:** A unified SDK that allows developers to programmatically embed browser games into their web applications with a simple, consistent API.

---

## 2. Project Structure

```
alu-games-sdk/
├── src/
│   ├── core/
│   │   ├── index.ts              # Main entry point
│   │   ├── types.ts              # TypeScript interfaces and types
│   │   ├── games-registry.ts     # Game metadata registry
│   │   ├── game-loader.ts        # Core game loading logic
│   │   └── game-instance.ts      # Game instance management
│   ├── vanilla/
│   │   └── index.ts              # window.aluGames global API
│   ├── react/
│   │   ├── index.ts              # React exports
│   │   ├── useGame.ts            # useGame hook
│   │   ├── useGames.ts           # useGames hook (list all games)
│   │   └── GameContainer.tsx     # Game container component
│   ├── node/
│   │   └── index.ts              # Node.js server utilities
│   └── games/
│       ├── 2048/
│       ├── doodle-jump/
│       ├── minecraft-classic/
│       └── ... (other games)
├── dist/                          # Compiled output
├── package.json
├── tsconfig.json
├── vite.config.ts                 # Build configuration
└── SPEC.md
```

---

## 3. Core Types and Interfaces

### 3.1 Game Metadata

```typescript
interface GameMetadata {
  id: string;                    // e.g., 'doodle-jump', '2048', 'minecraft-classic'
  name: string;                  // Display name
  description: string;           // Game description
  category: GameCategory;        // Classification
  thumbnail: string;             // URL to thumbnail image
  tags: string[];                 // Search tags
  controls: GameControls;        // Supported input methods
  requiresWebGL: boolean;        // WebGL requirement flag
  requiresAudio: boolean;        // Audio support flag
  isMultiplayer: boolean;       // Multiplayer support
}

enum GameCategory {
  PUZZLE = 'puzzle',
  ACTION = 'action',
  ADVENTURE = 'adventure',
  SPORTS = 'sports',
  STRATEGY = 'strategy',
  ARCADE = 'arcade',
  SIMULATION = 'simulation',
  EDUCATION = 'education'
}

interface GameControls {
  keyboard: boolean;
  mouse: boolean;
  touch: boolean;
  gamepad: boolean;
}
```

### 3.2 Embed Options

```typescript
interface EmbedOptions {
  containerId: string;            // Target DOM element ID
  width?: number;                // Custom width (default: 800)
  height?: number;               // Custom height (default: 600)
  fullscreen?: boolean;          // Allow fullscreen (default: true)
  muted?: boolean;               // Start muted (default: false)
  autoplay?: boolean;            // Auto-start game (default: true)
  locale?: string;               // Language preference
  onReady?: () => void;          // Game ready callback
  onStart?: () => void;         // Game started callback
  onPause?: () => void;         // Game paused callback
  onResume?: () => void;        // Game resumed callback
  onGameOver?: (score?: number) => void;  // Game over callback
  onError?: (error: GameError) => void;  // Error callback
}
```

### 3.3 Game Instance

```typescript
interface GameInstance {
  id: string;                    // Unique instance ID
  gameId: string;                // Game identifier
  metadata: GameMetadata;       // Game metadata
  status: GameStatus;           // Current status
  
  // Methods
  play(): Promise<void>;
  pause(): void;
  resume(): void;
  restart(): Promise<void>;
  setMuted(muted: boolean): void;
  setVolume(volume: number): void;
  requestFullscreen(): Promise<void>;
  exitFullscreen(): Promise<void>;
  getScore(): number | null;
  destroy(): void;
}

enum GameStatus {
  IDLE = 'idle',
  LOADING = 'loading',
  READY = 'ready',
  PLAYING = 'playing',
  PAUSED = 'paused',
  GAME_OVER = 'game_over',
  ERROR = 'error'
}

interface GameError {
  code: ErrorCode;
  message: string;
  recoverable: boolean;
}

enum ErrorCode {
  GAME_NOT_FOUND = 'GAME_NOT_FOUND',
  ASSET_LOAD_FAILED = 'ASSET_LOAD_FAILED',
  WEBGL_UNAVAILABLE = 'WEBGL_UNAVAILABLE',
  CONTAINER_NOT_FOUND = 'CONTAINER_NOT_FOUND',
  UNSUPPORTED_BROWSER = 'UNSUPPORTED_BROWSER'
}
```

### 3.4 SDK Configuration

```typescript
interface ALUGamesConfig {
  basePath?: string;             // Base path for game assets
  cacheEnabled?: boolean;        // Enable asset caching (default: true)
  maxCacheSize?: number;         // Maximum cache size in MB (default: 100)
  preloadNextGame?: boolean;     // Preload adjacent games (default: false)
  analyticsEnabled?: boolean;   // Enable analytics (default: false)
  defaultLocale?: string;        // Default locale (default: 'en')
  errorHandler?: (error: GameError) => void;
}
```

---

## 4. Vanilla JS / HTML API

### 4.1 Global API (window.aluGames)

```typescript
declare global {
  interface Window {
    aluGames: ALUGamesAPI;
  }
}

interface ALUGamesAPI {
  // Initialize SDK
  init(config?: ALUGamesConfig): Promise<void>;
  
  // Get all available games
  getGames(): GameMetadata[];
  
  // Get game by ID
  getGame(id: string): GameMetadata | null;
  
  // Search games by query
  searchGames(query: string): GameMetadata[];
  
  // Filter games by category
  getGamesByCategory(category: GameCategory): GameMetadata[];
  
  // Embed a game
  embedGame(gameId: string, options: EmbedOptions): Promise<GameInstance>;
  
  // Remove a game instance
  removeGame(instanceId: string): void;
  
  // Get active instances
  getActiveInstances(): GameInstance[];
  
  // Check browser compatibility
  checkCompatibility(): CompatibilityReport;
  
  // Version
  version: string;
}

interface CompatibilityReport {
  supported: boolean;
  webgl: boolean;
  audio: boolean;
  issues: string[];
}
}
```

### 4.2 Usage Examples

**HTML Usage:**
```html
<!DOCTYPE html>
<html>
<head>
  <script src="https://cdn.example.com/alu-games-sdk.min.js"></script>
</head>
<body>
  <div id="game-container"></div>
  
  <script>
    // Initialize SDK
    await aluGames.init({
      basePath: '/games/',
      fullscreen: true
    });
    
    // Get all games
    const games = aluGames.getGames();
    console.log('Available games:', games);
    
    // Embed a game
    const game = await aluGames.embedGame('doodle-jump', {
      containerId: 'game-container',
      width: 800,
      height: 600,
      onGameOver: (score) => {
        console.log('Game over! Score:', score);
      }
    });
    
    // Control game
    game.pause();
    game.setMuted(true);
  </script>
</body>
</html>
```

**ES Module Usage:**
```typescript
import { embedGame, getGames, init } from 'alu-games-sdk';

await init({ basePath: '/assets/games' });

const game = await embedGame('minecraft-classic', {
  containerId: 'my-game',
  width: 1024,
  height: 768
});
```

---

## 5. React API (Hooks)

### 5.1 useGame Hook

```typescript
interface UseGameOptions {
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

interface UseGameReturn {
  instance: GameInstance | null;
  metadata: GameMetadata | null;
  status: GameStatus;
  isLoading: boolean;
  error: GameError | null;
  
  // Control functions
  play: () => Promise<void>;
  pause: () => void;
  resume: () => void;
  restart: () => Promise<void>;
  setMuted: (muted: boolean) => void;
  requestFullscreen: () => Promise<void>;
  destroy: () => void;
}
```

### 5.2 useGames Hook (List All Games)

```typescript
interface UseGamesOptions {
  category?: GameCategory;
  search?: string;
  sortBy?: 'name' | 'category' | 'date';
  sortOrder?: 'asc' | 'desc';
}

interface UseGamesReturn {
  games: GameMetadata[];
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}
```

### 5.3 Usage Examples

```tsx
import React from 'react';
import { useGame, useGames } from 'alu-games-sdk/react';

function GamePlayer({ gameId }) {
  const {
    instance,
    status,
    isLoading,
    error,
    play,
    pause,
    resume,
    setMuted
  } = useGame({
    gameId,
    width: 800,
    height: 600,
    onGameOver: (score) => {
      console.log('Game over! Score:', score);
    }
  });
  
  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  
  return (
    <div>
      <div id="game-container" />
      <button onClick={status === 'playing' ? pause : resume}>
        {status === 'playing' ? 'Pause' : 'Resume'}
      </button>
    </div>
  );
}

function GameLibrary() {
  const { games, isLoading } = useGames({
    category: GameCategory.ARCADE,
    sortBy: 'name'
  });
  
  if (isLoading) return <div>Loading games...</div>;
  
  return (
    <ul>
      {games.map(game => (
        <li key={game.id}>{game.name}</li>
      ))}
    </ul>
  );
}
```

### 5.4 GameContainer Component

```tsx
import { GameContainer } from '@alu-games/sdk/react';

// Simplified wrapper component
function MyGamePage() {
  return (
    <GameContainer
      gameId="doodle-jump"
      width={800}
      height={600}
      onGameOver={(score) => console.log(score)}
    />
  );
}
```

---

## 6. Node.js API

### 6.1 Server-Side Utilities

```typescript
// For SSR/SSG frameworks like Next.js, Nuxt, Gatsby

interface NodeAPI {
  // Get game metadata for SSR
  getGameMetadata(gameId: string): Promise<GameMetadata>;
  
  // Get all games metadata
  getAllGamesMetadata(): Promise<GameMetadata[]>;
  
  // Generate game page HTML (for SSG)
  generateGameHTML(gameId: string, options: EmbedOptions): Promise<string>;
  
  // Get game assets manifest
  getAssetsManifest(): Promise<AssetsManifest>;
}

interface AssetsManifest {
  games: {
    [gameId: string]: {
      assets: string[];
      totalSize: number;
    }
  };
  version: string;
}
```

### 6.2 Next.js Integration Example

```typescript
// next.config.js
const withAluGames = require('alu-games-sdk/next')({
  outputDir: './public/games'
});

module.exports = withAluGames({
  // other Next.js config
});

// pages/games/[id].tsx
import { GetStaticProps } from 'next';
import { getGameMetadata, getAllGamesMetadata } from 'alu-games-sdk/node';

export async function getStaticPaths() {
  const games = await getAllGamesMetadata();
  return {
    paths: games.map(game => ({ params: { id: game.id } })),
    fallback: false
  };
}

export async function getStaticProps({ params }) {
  const metadata = await getGameMetadata(params.id);
  return { props: { metadata } };
}
```

---

## 7. Package Configuration (package.json)

### 7.1 Main Package Exports

```json
{
  "name": "alu-games-sdk",
  "version": "1.0.0",
  "description": "Embed browser games with a simple API",
  "main": "dist/vanilla/index.js",
  "module": "dist/vanilla/index.esm.js",
  "types": "dist/types/index.d.ts",
  "unpkg": "dist/vanilla/index.umd.js",
  "sideEffects": false,
  "files": [
    "dist"
  ],
  "exports": {
    ".": {
      "types": "./dist/types/index.d.ts",
      "import": "./dist/vanilla/index.esm.js",
      "require": "./dist/vanilla/index.js"
    },
    "./react": {
      "types": "./dist/types/react/index.d.ts",
      "import": "./dist/react/index.esm.js",
      "require": "./dist/react/index.js"
    },
    "./node": {
      "types": "./dist/types/node/index.d.ts",
      "import": "./dist/node/index.js",
      "require": "./dist/node/index.js"
    },
    "./games/*": {
      "types": "./dist/types/games/*.d.ts",
      "import": "./dist/games/*/index.esm.js",
      "require": "./dist/games/*/index.js"
    }
  },
  "scripts": {
    "build": "tsc && vite build",
    "build:vanilla": "vite build --config vite.vanilla.config.ts",
    "build:react": "vite build --config vite.react.config.ts",
    "build:node": "tsc -p tsconfig.node.json",
    "typecheck": "tsc --noEmit"
  },
  "peerDependencies": {
    "react": ">=16.8.0",
    "react-dom": ">=16.8.0"
  },
  "devDependencies": {
    "@types/react": "^18.0.0",
    "typescript": "^5.0.0",
    "vite": "^5.0.0"
  },
  "keywords": [
    "games",
    "browser-games",
    "embed",
    "web-games",
    "html5-games",
    "sdk"
  ]
}
```

---

## 8. Game Asset Strategy

### 8.1 Bundling Approach

Since the package bundles all game assets:

1. **Static Assets:** Games are bundled as static files and copied to `dist/games/{gameId}/`
2. **Entry Points:** Each game has a manifest file listing all required assets
3. **Lazy Loading:** Assets are loaded on-demand when embedding

### 8.2 Games Registry Generation

A build script scans all game directories and generates a registry:

```typescript
// games-registry.ts (generated)
export const GAMES_REGISTRY: Record<string, GameMetadata> = {
  '2048': {
    id: '2048',
    name: '2048',
    description: 'Join the numbers and get to the 2048 tile!',
    category: GameCategory.PUZZLE,
    thumbnail: '/games/2048/thumbnail.png',
    tags: ['puzzle', 'numbers', 'casual'],
    controls: { keyboard: true, mouse: false, touch: true, gamepad: false },
    requiresWebGL: false,
    requiresAudio: false,
    isMultiplayer: false
  },
  'doodle-jump': {
    id: 'doodle-jump',
    name: 'Doodle Jump',
    description: 'Jump as high as you can!',
    category: GameCategory.ARCADE,
    thumbnail: '/games/doodle-jump/logo.png',
    tags: ['arcade', 'platformer', 'casual'],
    controls: { keyboard: true, mouse: false, touch: true, gamepad: false },
    requiresWebGL: false,
    requiresAudio: true,
    isMultiplayer: false
  },
  // ... more games
};
```

---

## 9. Mermaid Architecture Diagram

```mermaid
graph TB
    subgraph "User Applications"
        HTML[HTML/JS Apps]
        React[React Apps]
        Node[Node.js/SSR Apps]
    end
    
    subgraph "@alu-games/sdk"
        subgraph "Entry Points"
            Vanilla[vanilla/index.ts]
            React[react/index.ts]
            NodeAPI[node/index.ts]
        end
        
        subgraph "Core Layer"
            Types[types.ts]
            Registry[games-registry.ts]
            Loader[game-loader.ts]
            Instance[game-instance.ts]
        end
        
        subgraph "Integration Layer"
            GlobalAPI[window.aluGames]
            Hooks[useGame, useGames]
            ServerUtils[SSR utilities]
        end
        
        subgraph "Game Assets"
            Games[dist/games/*]
            Manifest[assets-manifest.json]
        end
    end
    
    HTML --> Vanilla
    React --> Hooks
    Node --> NodeAPI
    
    Vanilla --> GlobalAPI
    Vanilla --> Types
    Vanilla --> Registry
    Vanilla --> Loader
    Vanilla --> Games
    
    React --> Hooks
    React --> Types
    React --> Loader
    
    Node --> ServerUtils
    Node --> Registry
    
    Loader --> Instance
    Instance --> Games
```

---

## 10. Implementation Priority

### Phase 1: Core Functionality
1. Set up TypeScript project structure
2. Implement core types and interfaces
3. Create games registry
4. Build vanilla JS API (window.aluGames)
5. Implement game loading and embedding

### Phase 2: React Integration
1. Create React hooks (useGame, useGames)
2. Add GameContainer component
3. Support React 18 concurrent features

### Phase 3: Node.js Support
1. Create Node.js utilities for SSR
2. Add Next.js integration example
3. Generate assets manifest

### Phase 4: Polish
1. Add error handling and recovery
2. Implement caching
3. Add analytics hooks
4. Create documentation and examples

---

## 11. API Summary

| Method | Returns | Description |
|--------|---------|-------------|
| `init(config?)` | `Promise<void>` | Initialize the SDK |
| `getGames()` | `GameMetadata[]` | Get all available games |
| `getGame(id)` | `GameMetadata \| null` | Get specific game |
| `searchGames(query)` | `GameMetadata[]` | Search games |
| `embedGame(id, options)` | `Promise<GameInstance>` | Embed and play a game |
| `useGame(options)` | `UseGameReturn` | React hook for game |
| `useGames(options)` | `UseGameReturn` | React hook for game list |

---

## 12. Backward Compatibility Notes

- Game folder names are used as IDs (e.g., `doodle-jump`, `minecraft-classic`)
- Existing HTML structures are preserved and wrapped
- Unity WebGL games continue to work with Unity loader
- No breaking changes to existing game assets required
