# Promptvale Shorts (Remotion)

Vertical YouTube Shorts pipeline for the YouTube Videos Project.

- **Size:** 1080×1920 @ 30fps  
- **Short #1:** `Short01Autocomplete` — *In This Town, Everyone Trusts the Autocomplete*  
- **Town bible:** Promptvale · Jay · Kev · Linda · Nan · SFX `tik, tik, tik`

The repo root still hosts the original Gleam/JS drawing animator. Shorts live here so production does not collide with that app.

## Commands

```bash
cd shorts
npm install
npm start          # Remotion Studio
npm run render:preview
npm run stills     # storyboard JPEGs → out/stills
```

## VO gap

Place locked AI voiceover at `public/audio/short-01-vo.mp3` when a TTS key is available, then attach `<Audio src={staticFile("audio/short-01-vo.mp3")} />` in `Short01Autocomplete.tsx`.

Script + production notes (Project store):

- `/cursor/stores/self/docs/shorts/01-autocomplete/script.md`
- `/cursor/stores/self/docs/shorts/01-autocomplete/production-notes.md`
