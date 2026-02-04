# LeetCode Whisper - AI Assistant Chrome Extension

**AI-powered hints and step-by-step guidance for LeetCode problems**

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Chrome Web Store](https://img.shields.io/badge/Chrome%20Extension-Published-brightgreen)

## 🚀 Quick Start

- **Chrome Extension ID:** `efbihlmpdjhfnjakjhdmffffcljapdel`
- **Repository:** [GitHub](https://github.com/RafidSiddiqueBangladesh/leetcode)
- **Chrome Web Store:** [LeetCode Whisper](https://chrome.google.com/webstore/detail/leetcode-whisper/efbihlmpdjhfnjakjhdmffffcljapdel)

## ✨ Features

- 🤖 **AI-Powered Hints** - Get intelligent hints from GPT-4o or Gemini
- 💬 **Interactive Chat** - Ask questions about problems in a chat interface
- 📝 **Code Analysis** - AI analyzes your code directly from LeetCode editor
- 💾 **Chat History** - Persistent storage of your conversations per problem
- 🔄 **Model Selection** - Switch between OpenAI GPT-4o and Google Gemini 2.5 Flash
- 🔐 **Secure** - API keys stored locally in Chrome storage
- ⚡ **Fast** - Uses latest AI models for real-time responses

## 🛠 Tech Stack

- **React** 18+ with TypeScript
- **Vite** - Lightning fast build tool
- **Tailwind CSS** - Utility-first styling
- **Chrome Manifest V3** - Modern extension API
- **Vercel AI SDK** - Unified API for multiple AI models

## 📥 Installation

### From Chrome Web Store (Recommended)

1. Visit [LeetCode Whisper on Chrome Web Store](https://chrome.google.com/webstore/detail/leetcode-whisper/efbihlmpdjhfnjakjhdmffffcljapdel)
2. Click **Add to Chrome**
3. Click **Add extension** in the popup
4. Done! Visit any LeetCode problem to get started

### From Source (Development)

1. Clone the repository:
   ```bash
   git clone https://github.com/RafidSiddiqueBangladesh/leetcode.git
   cd leetcode-whisper-chrome-extension-main
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Build the extension:
   ```bash
   npm run build
   ```

4. Load in Chrome:
   - Go to `chrome://extensions/`
   - Enable **Developer mode** (top right)
   - Click **Load unpacked**
   - Select the `dist` folder
   - Done!

## 🔑 Setup API Keys

### Google Gemini

1. Go to [Google AI Studio](https://aistudio.google.com/apikey)
2. Create a new API key
3. In the extension, click ⚙️ → Paste your key

### OpenAI

1. Go to [OpenAI API Keys](https://platform.openai.com/api-keys)
2. Create a new API key (requires billing)
3. In the extension, click ⚙️ → Paste your key

## 🎯 How to Use

1. Open any LeetCode problem
2. Click the **LeetCode Whisper** icon in Chrome toolbar
3. Select your preferred AI model (Gemini or GPT-4o)
4. Type your question or ask for hints
5. Get AI-powered responses instantly!

## 📁 Project Structure

```
leetcode-whisper-chrome-extension-main/
├── src/
│   ├── background.js              # Background service worker
│   ├── content.tsx                # Main UI component
│   ├── main.tsx                   # Entry point
│   ├── components/                # React components
│   ├── services/                  # Modal services
│   ├── hooks/                     # Custom React hooks
│   ├── lib/                       # Utility functions
│   ├── constants/                 # Configuration
│   └── interface/                 # TypeScript interfaces
├── public/
│   └── icons/                     # Extension icons
├── dist/                          # Built extension
├── manifest.json                  # Extension manifest
├── vite.config.ts                 # Vite configuration
└── package.json                   # Dependencies
```

## 🚀 Development

### Run Development Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Preview Build
```bash
npm run preview
```

## 🐛 Troubleshooting

**Issue:** "Could not load icon" error
- **Solution:** Load from the `dist` folder, not the root folder

**Issue:** API returns 401 Unauthorized
- **Solution:** Check that your API key is valid and has proper billing setup

**Issue:** CORS Error
- **Solution:** Make sure `host_permissions` in manifest.json include the API domains

## 📝 Configuration

Edit `src/constants/prompt.ts` to customize system prompts for different use cases.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request to [our GitHub repository](https://github.com/RafidSiddiqueBangladesh/leetcode).

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

## 👨‍💻 Author

**Rafid Siddique Bangladesh**
- GitHub: [@RafidSiddiqueBangladesh](https://github.com/RafidSiddiqueBangladesh)
- Repository: [leetcode](https://github.com/RafidSiddiqueBangladesh/leetcode)

## 🙌 Acknowledgments

- Built with React, Vite, and TypeScript
- Uses Vercel AI SDK for model integration
- Icons and UI inspired by modern design principles
- Powered by OpenAI and Google Gemini

---

**Having trouble?** Check [ICON_FIX.md](./ICON_FIX.md) or [CONFIG_SUMMARY.md](./CONFIG_SUMMARY.md) for more help.

```js
// eslint.config.js
import react from 'eslint-plugin-react'

export default tseslint.config({
  // Set the react version
  settings: { react: { version: '18.3' } },
  plugins: {
    // Add the react plugin
    react,
  },
  rules: {
    // other rules...
    // Enable its recommended rules
    ...react.configs.recommended.rules,
    ...react.configs['jsx-runtime'].rules,
  },
})
```
