# Contributing to GoCaptionMaker

Thank you for helping. You do not need to write code to contribute: testing a language and reporting what went wrong is just as useful.

## Report a bug

Open an [issue](https://github.com/iamherbertflores/gocaptionmaker/issues) and include:

- What you did, what you expected and what happened
- Your browser and device
- The "Details" line shown under the progress bar after a transcription
- The video format and length

Please do not attach private videos.

## Send a pull request

1. Fork the repository and create a branch from `main`.
2. Run the app with any static server, for example `python3 -m http.server 8000`.
3. Keep the change focused on one thing.
4. Test it in the latest Chrome or Edge. If you touched the caption renderer, check both the preview and an exported video, because they share the same code.
5. Open the pull request and describe what changed and how you tested it.

For a large change, please open an issue first so we can agree on the approach.

## Ground rules for the code

- Plain HTML, CSS and JavaScript, with no build step
- Videos must never leave the user's device
- No required account, API key or paid service
- No watermark on exported videos
- Only add libraries, fonts and media that may be redistributed, and list them in `THIRD_PARTY_NOTICES.md`

## Conduct

Be respectful and assume good intentions. Harassment or personal attacks are not accepted, and the maintainer may remove such comments.

By contributing, you agree that your contribution is released under the project's MIT License.
