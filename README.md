# BDA — Commence. Teste. Construis.

Production system for BDA, a short-form educational video brand for young people in Tunisia.

## Creative direction
- Hybrid motion design: cinematic minimalism with selective kinetic typography and dimensional graphics.
- Anonymous human silhouette as the recurring character.
- French narration; vertical 9:16, 1080 × 1920, 30 fps.
- Palette: ink #090B0F, paper #F5F5F2, orange #F29B38, grey #8B929D.

## Run
Requires Node.js 20+.

```bash
npm install
npm run dev
```

Open the Remotion Studio URL shown in the terminal.

Render the pilot:
```bash
npm run render
```
Output: `out/bda-episode-001.mp4`.

## First pilot
**Trop réfléchir peut devenir ton plus grand obstacle.**

The first pilot uses animated typography and a custom vector silhouette. Voice-over, music and sound effects are not bundled; add licensed/self-recorded files under `public/audio`, then synchronize the scenes to the actual narration.

## Structure
- `src/Root.tsx`: composition registration.
- `src/episodes/episode-001`: pilot scenes and copy.
- `src/components`: reusable visual components.
- `src/styles`: design tokens and global styles.
- `public/audio`: audio assets.
