# The Final Door — UE5 Horror Showcase

Updated with your 5 Unreal Engine 5 screenshots and the Blueprint / Development Proof showcase tab removed.

## What was changed

- Converted uploaded `.jxr` screenshots into browser-safe `.jpg` files.
- Used one screenshot as the cinematic hero background.
- Used four different screenshots in the in-game image gallery.
- Removed the Blueprint / Development Proof tab from the Showcase section.
- Kept the Gameplay Videos tab ready for manual video replacement.
- Added generated video poster placeholders so videos do not reuse the same screenshots.
- Kept the rest of the website layout, theme, animations, and sections unchanged.

## Image placement

```txt
Hero background:
public/assets/images/hero-final-door.jpg

Gallery images:
public/assets/images/screenshot-1.jpg
public/assets/images/screenshot-2.jpg
public/assets/images/screenshot-3.jpg
public/assets/images/screenshot-4.jpg

Video thumbnails:
public/assets/images/video-thumb-gameplay.jpg
public/assets/images/video-thumb-walkthrough.jpg
public/assets/images/video-thumb-interaction.jpg
```

## Run locally

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal, usually:

```txt
http://localhost:5173/
```

## Build test

```bash
npm run build
```

If `dist` is created, the site is deployment-ready.

## Manual video upload guide

Your videos are too large to send through chat. Add them manually inside the project.

Place your final compressed MP4 files here:

```txt
public/assets/videos/gameplay-demo.mp4
public/assets/videos/environment-walkthrough.mp4
public/assets/videos/interaction-mechanics.mp4
```

Keep the names exactly the same. Replace the existing files when Windows asks.

### Required names

```txt
Gameplay Demo card:
public/assets/videos/gameplay-demo.mp4

Environment Walkthrough card:
public/assets/videos/environment-walkthrough.mp4

Interaction Mechanics card:
public/assets/videos/interaction-mechanics.mp4
```

### Recommended export settings

```txt
Format: MP4
Codec: H.264
Resolution: 1920x1080 or 1280x720
FPS: 30 FPS
Bitrate: 8 Mbps to 12 Mbps for 1080p
Audio: AAC
Duration: 10 to 60 seconds
```

### Compress a 1GB video before adding it

Use HandBrake:

```txt
1. Open HandBrake
2. Drop your video
3. Preset: Fast 1080p30
4. Format: MP4
5. Video Encoder: H.264
6. Constant Quality: 22 to 24
7. Export
8. Rename the exported file exactly as needed
9. Paste it into public/assets/videos/
```

After replacing videos:

```bash
npm run dev
```

Then open:

```txt
http://localhost:5173/
```

## Netlify settings

```txt
Build command: npm run build
Publish directory: dist
```

## Vercel settings

```txt
Framework preset: Vite
Build command: npm run build
Output directory: dist
```

## YouTube video setup

The Gameplay Videos area now uses embedded YouTube links instead of local MP4 files.

Current links:

- Part 1 — Gameplay Demo: https://youtu.be/9NHXzIjvUTw
- Part 2 — Build Proof: https://youtu.be/AqxNr_GvMFk

To change links later, edit:

```txt
src/data/showcaseData.ts
```

Change these two fields for each video:

```ts
youtubeUrl: 'https://youtu.be/YOUR_VIDEO_ID',
embedUrl: 'https://www.youtube.com/embed/YOUR_VIDEO_ID',
```

No files are needed inside `public/assets/videos/` anymore.
