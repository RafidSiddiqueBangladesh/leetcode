# Changelog

All notable changes to LeetCode Whisper will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Unreleased]

### Planned Features
- [ ] Code snippet saving and export
- [ ] Dark mode support
- [ ] Multi-language support (i18n)
- [ ] Conversation export to PDF
- [ ] Keyboard shortcuts
- [ ] Problem rating integration
- [ ] Progress tracking

---

## [1.0.0] - 2026-02-05

### Added
- **Initial Release** - LeetCode Whisper v1.0.0
- AI-powered hints using OpenAI GPT-4o and Google Gemini 2.5 Flash
- Interactive chat interface with real-time responses
- Automatic code extraction from LeetCode editor
- Per-problem chat history using IndexedDB
- Settings panel with API key management
- Model selection dropdown for switching between AI providers
- Beautiful responsive UI with Tailwind CSS
- Chrome Manifest V3 compliance
- Secure local API key storage
- Complete project documentation
- Deployment guide and troubleshooting resources

### Technical
- React 18 with TypeScript
- Vite build tool for fast compilation
- Vercel AI SDK for model integration
- Chrome Storage API for settings persistence
- IndexedDB for chat history
- Tailwind CSS for styling

### Security
- API keys stored locally in Chrome storage (encrypted)
- No data sent to third-party servers
- Direct API calls to OpenAI and Google
- No tracking, analytics, or telemetry

### Documentation
- Comprehensive README with setup instructions
- Quick reference guide
- Project structure documentation
- Configuration file documentation
- Deployment and release guide
- Troubleshooting guide
- Setup completion guide

### Testing
- Extension loads without errors
- All core features tested and working
- UI components responsive across screen sizes
- API integrations verified
- Chat history persistence validated

---

## Version History Details

### v1.0.0 Highlights

**Release Date:** February 5, 2026

**What This Version Includes:**
- Full Chrome extension for LeetCode
- Support for two major AI providers (OpenAI and Google)
- Chat-based interface for asking questions
- Automatic code analysis
- Persistent storage of conversations
- Secure API key management

**Browser Support:**
- Chrome 90+
- Edge 90+ (Chromium-based)
- Any Chromium-based browser

**System Requirements:**
- Chrome browser
- Internet connection
- OpenAI or Google API key (optional for second model)

**Known Limitations:**
- Requires valid API key with billing for OpenAI
- Chat history stored locally (not synced across devices)
- Only works on leetcode.com domain

---

## Installation & Setup

### From Chrome Web Store
```
https://chrome.google.com/webstore/detail/leetcode-whisper/efbihlmpdjhfnjakjhdmffffcljapdel
```

### From GitHub Release
1. Download `leetcode-whisper-v1.0.0.zip`
2. Extract to folder
3. Open `chrome://extensions/`
4. Enable Developer mode
5. Click "Load unpacked"
6. Select extracted folder

### From Source
```bash
git clone https://github.com/RafidSiddiqueBangladesh/leetcode.git
cd leetcode-whisper-chrome-extension-main
npm install
npm run build
# Load dist/ folder in Chrome
```

---

## Upgrade Instructions

### Coming in v1.1.0
- Code snippet saving feature
- Improved UI/UX
- Performance optimizations
- Bug fixes

---

## Project Links

- **Repository:** https://github.com/RafidSiddiqueBangladesh/leetcode
- **Chrome Web Store:** https://chrome.google.com/webstore/detail/leetcode-whisper/efbihlmpdjhfnjakjhdmffffcljapdel
- **Issues:** https://github.com/RafidSiddiqueBangladesh/leetcode/issues
- **Releases:** https://github.com/RafidSiddiqueBangladesh/leetcode/releases

---

## Contributors

- **Author:** Rafid Siddique Bangladesh
- **Maintainer:** Rafid Siddique Bangladesh

---

## License

MIT License - See LICENSE file for details

---

## Support

For issues, feature requests, or feedback:
- **GitHub Issues:** https://github.com/RafidSiddiqueBangladesh/leetcode/issues
- **Chrome Store Reviews:** https://chrome.google.com/webstore/detail/leetcode-whisper/efbihlmpdjhfnjakjhdmffffcljapdel/reviews

---

**Last Updated:** February 5, 2026
