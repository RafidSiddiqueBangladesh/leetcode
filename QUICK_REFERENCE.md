# Quick Reference Card

## 🎯 Extension Identity
```
Name:          LeetCode Whisper
ID:            efbihlmpdjhfnjakjhdmffffcljapdel
Version:       1.0.0
Author:        Rafid Siddique Bangladesh
License:       MIT
Repository:    https://github.com/RafidSiddiqueBangladesh/leetcode
Chrome Store:  https://chrome.google.com/webstore/detail/leetcode-whisper/efbihlmpdjhfnjakjhdmffffcljapdel
```

## 📁 Directory Structure
```
project-root/
├── src/                    # Source code
│   ├── background.js       # API handler
│   ├── content.tsx         # Main UI
│   └── ...                 # Components & utilities
├── public/icons/           # Extension icons
├── dist/                   # Built extension (load this!)
├── manifest.json           # Extension config
├── package.json            # Dependencies
└── *.md files              # Documentation
```

## 🚀 Commands

| Command | Purpose |
|---------|---------|
| `npm install` | Install dependencies |
| `npm run build` | Build for production |
| `npm run dev` | Start dev server |
| `npm run preview` | Preview build |

## 🔑 API Keys Needed
- **Google Gemini:** Get from https://aistudio.google.com/apikey
- **OpenAI:** Get from https://platform.openai.com/api-keys

## 📝 Important Files

| File | Purpose |
|------|---------|
| `manifest.json` | Extension configuration |
| `src/background.js` | API request handler |
| `src/content.tsx` | UI and user interactions |
| `README.md` | User guide |
| `DEPLOYMENT.md` | Release guide |
| `PROJECT_SUMMARY.md` | Full project info |

## ✅ Loading Extension

1. Go to `chrome://extensions/`
2. Enable **Developer mode** (top right)
3. Click **Load unpacked**
4. Select `dist` folder ← ⚠️ Important!
5. Done!

## 🐛 Troubleshooting Quick Fixes

| Problem | Fix |
|---------|-----|
| Icon error | Make sure loading from `dist/` folder |
| API 401 | Check API key validity and billing |
| No response | Check internet and API limits |
| Chat not saving | Clear storage, reload extension |

## 🔗 Important Links

- **GitHub Repo:** https://github.com/RafidSiddiqueBangladesh/leetcode
- **Chrome Store:** https://chrome.google.com/webstore/detail/leetcode-whisper/efbihlmpdjhfnjakjhdmffffcljapdel
- **Google AI Keys:** https://aistudio.google.com/apikey
- **OpenAI API:** https://platform.openai.com/api-keys

## 📋 Before Deployment

- [ ] Version updated
- [ ] Build succeeds (`npm run build`)
- [ ] No errors in console
- [ ] All features tested
- [ ] Documentation updated
- [ ] Ready to submit

## 📊 Key Metrics to Track

- Chrome Web Store ratings
- Active users count
- Error reports
- Feature requests
- User feedback

---

**Extension ID to remember:** `efbihlmpdjhfnjakjhdmffffcljapdel`

**GitHub Repository:** https://github.com/RafidSiddiqueBangladesh/leetcode
