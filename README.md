# GoCaptionMaker

Free, animated, word-by-word captions for short videos, made entirely in the browser. No upload, no account, no watermark.

**[Try the live version](https://gocaptionmaker.govideomaker.com/)** · [Report a bug](https://github.com/iamherbertflores/gocaptionmaker/issues) · [Contribute](CONTRIBUTING.md)

![GoCaptionMaker editor with a caption on a vertical video](docs/editor.png)

> **Beta.** Transcription quality depends on the language, the model size and the audio. Mixed-language speech such as Taglish (Filipino and English) is still unreliable. Help is welcome.

## Features

- **Automatic transcription** with Whisper, running on the user's own device
- **Word-level timing**, with estimated timing as a fallback
- **26 caption templates**: kinetic, karaoke, highlight, editorial and more
- **Full editing**: fix words, adjust timing, choose fonts, colors, size and position
- **4:5 safe zone guide**, so captions stay visible in social feeds
- **Video export** at 1080p or 720p, plus SRT, VTT and plain-text transcripts
- **Local projects** saved in the browser with IndexedDB

## Run it locally

There is no build step and nothing to install. Serve the folder with any static server:

```bash
git clone https://github.com/iamherbertflores/gocaptionmaker.git
cd gocaptionmaker
python3 -m http.server 8000
```

Then open http://localhost:8000 in the latest Chrome or Edge.

The first transcription downloads an AI model (about 40 to 250 MB, depending on the accuracy setting). The browser keeps it for next time.

## Deploy it

Upload the folder to any static host. For faster transcription, send these two headers so the browser can use several CPU threads:

```
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Embedder-Policy: credentialless
```

The included `_headers` file does this on Netlify and Cloudflare Pages, and `.htaccess` does it on Apache. The app also works without them, only slower.

## Project structure

| Path | What it holds |
| --- | --- |
| `index.html` | Page markup |
| `css/style.css` | Styles, with light and dark themes |
| `js/app.js` | Caption renderer, templates, transcription worker, editor and export |
| `vendor/` | MP4 reading and writing libraries, with their licenses |
| `assets/` | Logos and the sample presenter image (not covered by the MIT license) |

## How it works

1. The browser decodes the video's audio and resamples it to 16 kHz.
2. A Web Worker runs Whisper through [Transformers.js](https://github.com/huggingface/transformers.js) and returns words with timestamps.
3. Words are grouped into short captions and drawn on a canvas. The preview and the export share the same renderer.
4. Export uses WebCodecs to process the video frame by frame. If the browser or file does not support that, it falls back to a real-time recorder.

## Privacy

Videos and captions stay on the user's device. The app does contact other servers to load its files: Google Fonts, jsDelivr (Transformers.js) and Hugging Face (the AI models).

## Contributing

Bug reports, language testing and pull requests are welcome. Start with [CONTRIBUTING.md](CONTRIBUTING.md) and the ideas in [ROADMAP.md](ROADMAP.md).

## License

The code is released under the [MIT License](LICENSE). Bundled libraries keep their own licenses, listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

The GoCaptionMaker name, the logos and the sample presenter character in `assets/` are not part of the MIT license. If you publish your own version, please use your own name and artwork.

## Credits

Created by Herbert Flores, an online marketer who loves video creation. Powered by [GoVideoMaker](https://govideomaker.com/).

If the tool saves you time, you can [buy me a coffee](https://ko-fi.com/herbertflores).
