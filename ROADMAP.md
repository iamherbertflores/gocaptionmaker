# Roadmap

Ideas that would help the most. If one interests you, open an issue so others know you are working on it.

## Good first contributions

- Test a language and report how accurate the captions are with Fast, Balanced and Best
- Add a caption template to `PRESETS` in `js/app.js`
- Improve keyboard and screen reader support in the editor

## Help wanted

- **Better Taglish transcription.** Whisper picks one language per pass, so sentences that mix Filipino and English often come out wrong.
- **Rotated phone clips.** These currently use the real-time recorder instead of the frame-by-frame export.
- **Firefox and Safari testing**, especially video export
- **Split `js/app.js` into modules** without adding a build step
- **Import SRT and VTT files**, so existing subtitles can be styled
- **Automated tests** for word grouping and subtitle formatting
