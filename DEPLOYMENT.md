# Deployment Guide - LeetCode Whisper

## Extension Information

- **Extension ID:** `efbihlmpdjhfnjakjhdmffffcljapdel`
- **Repository:** https://github.com/RafidSiddiqueBangladesh/leetcode
- **Chrome Web Store:** https://chrome.google.com/webstore/detail/leetcode-whisper/efbihlmpdjhfnjakjhdmffffcljapdel

## Version History

### v1.0.0 (Current)
- ✅ AI-powered hints using GPT-4o and Gemini 2.5 Flash
- ✅ Interactive chat interface with message history
- ✅ Code extraction from LeetCode editor
- ✅ Model selection and API key management
- ✅ Chrome Manifest V3 compliance
- ✅ IndexedDB for persistent chat history

## Build & Release Checklist

### Before Release

- [ ] Update version in `manifest.json`
- [ ] Update version in `package.json`
- [ ] Update `CHANGELOG.md` with new features
- [ ] Test extension in Chrome locally
- [ ] Run `npm run build` successfully
- [ ] Verify all features work as expected

### Build Steps

```bash
# 1. Clean and install dependencies
rm -r node_modules
npm install

# 2. Build production version
npm run build

# 3. Verify dist folder contents
ls -la dist/
```

### Testing Checklist

- [ ] Load extension from `dist/` folder
- [ ] Extension icon appears in toolbar
- [ ] Settings panel opens (⚙️)
- [ ] API keys save correctly
- [ ] Chat interface works
- [ ] Model selection works
- [ ] Code extraction works
- [ ] Chat history persists
- [ ] No console errors

### Deploy to Chrome Web Store

1. **Prepare the package:**
   ```bash
   # Create a zip of the dist folder
   cd dist
   zip -r ../leetcode-whisper-v1.0.0.zip *
   cd ..
   ```

2. **Sign in to Chrome Developer Dashboard:**
   - Go to https://chrome.google.com/webstore/developer/dashboard
   - Sign in with your Google account

3. **Update existing extension:**
   - Click on **LeetCode Whisper** (efbihlmpdjhfnjakjhdmffffcljapdel)
   - Click **Package** button
   - Upload the zip file
   - Review changes
   - Click **Submit for review**

4. **Wait for review:**
   - Chrome team will review the update
   - Usually takes 1-24 hours
   - You'll receive an email when approved or rejected

## Distribution

### Chrome Web Store (Recommended)
- **Status:** ✅ Published
- **URL:** https://chrome.google.com/webstore/detail/leetcode-whisper/efbihlmpdjhfnjakjhdmffffcljapdel
- **Reach:** All Chrome users worldwide

### GitHub Releases
- Create release on GitHub with built `dist/` folder
- Users can load from source for development
- Good for beta testing new features

### Direct Link to Code
- Repository: https://github.com/RafidSiddiqueBangladesh/leetcode
- Users can clone and build locally
- Useful for contributors

## Maintenance

### Regular Updates

1. **Monthly:** Check for dependency updates
   ```bash
   npm outdated
   npm update
   ```

2. **Quarterly:** Major feature releases
   - Plan new features
   - Coordinate with team
   - Submit to Chrome Web Store

3. **As-needed:** Bug fixes
   - Release patches immediately
   - Test thoroughly before release

### User Support

- **Issues:** Monitor GitHub issues
- **Feedback:** Review Chrome Web Store reviews
- **Bug Reports:** Fix critical bugs ASAP

## Performance Metrics

Track these metrics after each release:

- **Installation Rate:** Track growth on Chrome Web Store
- **User Retention:** Monitor active users
- **Ratings:** Monitor average rating and reviews
- **Error Rate:** Check error logs in background script

## Troubleshooting Common Issues

### Extension Won't Load
- Verify `manifest.json` is valid JSON
- Check icon paths are correct
- Ensure `background.js` exists

### API Calls Fail
- Verify API keys in settings
- Check internet connection
- Verify API endpoints are accessible
- Check rate limiting

### Chat History Not Persisting
- Verify IndexedDB is enabled
- Check Chrome storage quota
- Clear old data if quota exceeded

## Rollback Plan

If critical issue found after release:

1. Identify the issue
2. Fix in source code
3. Rebuild and test locally
4. Submit hotfix update to Chrome Web Store
5. Notify users in GitHub issues

## Security Considerations

- ✅ API keys stored in Chrome storage (encrypted by Chrome)
- ✅ No keys logged in console
- ✅ No keys sent to third-party servers
- ✅ All API calls go directly to OpenAI/Google
- ✅ No analytics or tracking

## Resources

- [Chrome Extension Documentation](https://developer.chrome.com/docs/extensions/)
- [Chrome Web Store Developer Console](https://chrome.google.com/webstore/developer/dashboard)
- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)

---

**Last Updated:** February 5, 2026
**Maintained by:** Rafid Siddique Bangladesh
