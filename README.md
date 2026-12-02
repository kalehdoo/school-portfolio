# Laxmi Katoch Workshop — classroom learning studio

A responsive classroom learning site organized by class, subject and chapter. Start at the colorful class-tile home page and navigate to Class 10 → Social Science → Economics → Chapter 2, “Sectors of the Indian Economy.” The interface uses locally bundled Nunito typography, vivid sector colors and projector-friendly lesson materials.

## Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The page includes a native-controls video about wheat becoming biscuits, an interactive four-stop story, an animated GDP value-chain example, source-attributed sector charts, an employment diagram and a teacher discussion prompt.

## Build and checks

```bash
npm run lint
npm run typecheck
npm run build
```

## GitHub Pages

The `Deploy to GitHub Pages` workflow builds a static export with the repository base path and deploys it when changes land on `main`. Enable **Settings → Pages → Build and deployment → GitHub Actions** once for the repository. No server, database or API keys are needed for the demo.

## Source notes

Sector comparisons follow the official NCERT *Understanding Economic Development*, Class X, Chapter 2, Reprint 2026–27, p. 25, Graphs 2 and 3. Employment percentages are printed in Graph 3. Graph 2 has a 0–100% axis but no printed values for individual sectors, so its bar readings are explicitly marked approximate in the lesson.

Official textbook PDF: <https://ncert.nic.in/textbook/pdf/jess202.pdf>.

The editable HyperFrames classroom story is in `media/sector-story/`; its rendered 12-second MP4 and poster are bundled in `public/media/` for static hosting. The video is intentionally silent, with the same four-stop sequence available as text and illustrations below the player.
