# Fix: Icon Loading Error

## Problem
```
Error: Could not load icon 'icons/icon16.png' specified in 'icons'.
Could not load manifest.
```

## Solution

### Option 1: Hard Reload Extension (Recommended)

1. Open Chrome and go to `chrome://extensions/`
2. Find "LeetCode Whisper" extension
3. Click the **trash/delete icon** to remove it
4. Clear browser cache:
   - Press `Ctrl+Shift+Delete`
   - Select "All time"
   - Check "Cookies and other site data" 
   - Click "Clear data"
5. Go back to `chrome://extensions/`
6. Enable **Developer mode** (top right toggle)
7. Click **Load unpacked**
8. Select: `C:\Users\FIX\Downloads\leetcode-whisper-chrome-extension-main\leetcode-whisper-chrome-extension-main\dist`
9. Click **Select Folder**

### Option 2: Clean Rebuild

If Option 1 doesn't work:

```powershell
cd "C:\Users\FIX\Downloads\leetcode-whisper-chrome-extension-main\leetcode-whisper-chrome-extension-main"

# Remove dist folder
rm -r dist

# Rebuild
npm run build
```

Then reload the extension in Chrome.

### Option 3: Direct Path to dist

Make sure you're loading from the **dist** folder, not the root folder.

✅ **Correct:** Load from `dist/` folder
❌ **Wrong:** Load from root folder

---

## File Verification

Icons are located at:
```
dist/icons/icon16.png    ✓ 0.25 kB
dist/icons/icon32.png    ✓ 0.37 kB
dist/icons/icon48.png    ✓ 0.48 kB
dist/icons/icon128.png   ✓ 1.50 kB
```

Manifest is at:
```
dist/manifest.json       ✓ 1.49 kB
```

---

## Quick Checklist

- [ ] Removed old extension from chrome://extensions/
- [ ] Cleared browser cache
- [ ] Enabled Developer mode
- [ ] Loading from **dist** folder (not root)
- [ ] Icons exist in dist/icons/
- [ ] manifest.json exists in dist/

After completing these steps, the extension should load without errors.

---

## Still Having Issues?

Try this nuclear option:
```powershell
# Navigate to project
cd "C:\Users\FIX\Downloads\leetcode-whisper-chrome-extension-main\leetcode-whisper-chrome-extension-main"

# Clean install
rm node_modules
rm package-lock.json
npm install

# Rebuild
npm run build
```

Then reload in Chrome.
