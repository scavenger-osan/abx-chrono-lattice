# Chrono Lattice (`CLAT`) — ABX SeriesCode on Base

Interactive deterministic harmonic lattice generative toy deployed via `@artblocks/abx-cli` (`0.12.2`) using on-chain `SeriesCode` storage and `https://resolver.abx.io`.

- **GitHub Pages Live Demo**: https://scavenger-osan.github.io/abx-chrono-lattice/
- **Base Mainnet (`8453`) Contract**: [`0x796F913554BbaA83119C9f6f3721Ed060D5d524d`](https://basescan.org/address/0x796F913554BbaA83119C9f6f3721Ed060D5d524d) (Factory: `0xEAB8a19fEada0DDba2FDE324715eBbB6234B5616`, Deploy Block: `63143734`)
- **Base Mainnet Sponsored Transactions**:
  - Deploy/Content: [`0xea6ab547f4b3a825fbb9de55c1064d78f54d2b3c22a124c2cba66153b008739f`](https://basescan.org/tx/0xea6ab547f4b3a825fbb9de55c1064d78f54d2b3c22a124c2cba66153b008739f)
  - Param Schema + Mint Tokens `0..2`: [`0x55c169986d9b1f5e9f748e9b68daf1b4a206dbf938a5454370eb5106d5236cde`](https://basescan.org/tx/0x55c169986d9b1f5e9f748e9b68daf1b4a206dbf938a5454370eb5106d5236cde)
- **ABX Mainnet Live View (Token #0)**:
  - Canonical `animation_url`: https://resolver.abx.io/a/8453/0x796f913554bbaa83119c9f6f3721ed060d5d524d/0
  - Token Viewer: https://t-mrzarosri62772qkvu5zkcqxghyrxukqqhwdeqhlfo2jb3dck6qa.abxcontent.app/
  - Metadata (`tokenURI(0)`): https://resolver.abx.io/t/8453/0x796f913554bbaa83119c9f6f3721ed060d5d524d/0
- **Base Sepolia (`84532`) Rehearsal Contract**: [`0x8F4E44aec6Bd09790b78D53E127d163Bb40c79B3`](https://sepolia.basescan.org/address/0x8F4E44aec6Bd09790b78D53E127d163Bb40c79B3) (Deploy Block: `64485642`)

## Features & Controls
- **On-chain deterministic seed**: Reads `window.abx.tokenData.hash` and post-mint owner-configurable parameters `window.abx.params.palette` (`Solar`, `Tidal`, `Obsidian`, `Verdant`) and `rings` (`12..28`).
- **Interactive controls**:
  - Move pointer across the canvas to warp wave phase and amplitude dynamically.
  - Click anywhere on the canvas to cycle through 3 geometry modes (harmonic orbits, cosine-modulated lattice, rotated ring squares).
  - Press `Space` to pause/resume motion.
  - Standalone preview HUD (`index.html`) adds **New Seed** and **Cycle Palette** controls plus live trait readout via `window.abx.traits(...)`.

## Reproduction Steps
1. Preview standalone locally:
   ```bash
   npx serve .
   ```
   Open `http://localhost:3000` (or open directly via GitHub Pages).
2. Re-deploy on Base with `@artblocks/abx-cli` (`0.12.2`):
   ```bash
   npm install @artblocks/abx-cli@0.12.2
   ABX_CHAIN=base abx login --embedded
   ABX_CHAIN=base abx deploy-code \
     --script ./sketch.js \
     --name "Chrono Lattice" \
     --symbol CLAT \
     --description "Interactive deterministic harmonic lattice toy on ABX" \
     --public-base-url https://resolver.abx.io \
     --schema "palette:Select[Solar|Tidal|Obsidian|Verdant]:TokenOwner,rings:Uint256Range[12..28]:TokenOwner" \
     --max 3 --mint-all --embedded --json
   abx add <CONTRACT_ADDRESS> --remote abx
   abx verify <CONTRACT_ADDRESS> --remote https://resolver.abx.io
   ```
   > **Windows note**: `abx.cmd` splits on `|` inside `--schema "palette:Select[Solar|Tidal|...]"`; invoke `node node_modules/@artblocks/abx-cli/dist/bin.js ...` directly on Windows shells, and always pass an explicit remote target (`--remote abx`).
