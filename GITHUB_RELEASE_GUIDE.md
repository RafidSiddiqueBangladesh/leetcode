# GitHub Release Guide - v1.0.0

## 📋 Creating Release on GitHub

### Step 1: Prepare Release Assets

Before creating the release, prepare the distributable files:

```powershell
# Navigate to project
cd "C:\Users\FIX\Downloads\leetcode-whisper-chrome-extension-main\leetcode-whisper-chrome-extension-main"

# Create release zip from dist folder
cd dist
Compress-Archive -Path * -DestinationPath "../leetcode-whisper-v1.0.0.zip" -Force
cd ..
```

This creates `leetcode-whisper-v1.0.0.zip` (~600KB) ready for release.

### Step 2: Create Release on GitHub

1. **Go to GitHub Repository:**
   - https://github.com/RafidSiddiqueBangladesh/leetcode

2. **Navigate to Releases:**
   - Click "Releases" in the right sidebar
   - Or go to: https://github.com/RafidSiddiqueBangladesh/leetcode/releases

3. **Create New Release:**
   - Click "Draft a new release"
   - Or "Create a new release"

4. **Fill in Release Information:**

   **Tag name:** `v1.0.0`
   
   **Release title:** `v1.0.0 - Initial Release`
   
   **Description:** Copy from [RELEASE_NOTES_v1.0.md](./RELEASE_NOTES_v1.0.md)

5. **Upload Assets:**
   - Click "Attach binaries by dropping them here or selecting them"
   - Select `leetcode-whisper-v1.0.0.zip`
   - The file will upload

6. **Options:**
   - ✅ Check "Set as the latest release"
   - ✅ Check "Create a discussion for this release"
   - Leave "Set as a pre-release" unchecked (this is a stable release)

7. **Publish Release:**
   - Click "Publish release"
   - Done!

---

## 📝 Release Checklist

Before publishing:

- [x] Version updated to 1.0.0
- [x] Build successful (`npm run build`)
- [x] All features tested
- [x] No critical bugs
- [x] Documentation complete
- [x] Release notes written
- [x] Assets prepared (zip file)
- [x] Repository is up to date
- [x] Git tags synced

---

## 🔗 Release URL

After publishing, your release will be available at:

**https://github.com/RafidSiddiqueBangladesh/leetcode/releases/tag/v1.0.0**

---

## 📢 Announcement Suggestions

After releasing, consider:

1. **Update README:**
   ```markdown
   ## Latest Release
   
   **v1.0.0** - February 5, 2026
   - [Release Notes](./RELEASE_NOTES_v1.0.md)
   - [Download](https://github.com/RafidSiddiqueBangladesh/leetcode/releases/tag/v1.0.0)
   ```

2. **Pin Release Discussion:**
   - GitHub will create a discussion for your release
   - Pin it so users see it first

3. **Social Media (Optional):**
   - Share on Twitter: "Launched LeetCode Whisper v1.0.0! 🚀"
   - Link to GitHub release

---

## 🔄 For Future Releases

### v1.1.0 Release Process:
1. Update version in `manifest.json` to 1.1.0
2. Update version in `package.json` to 1.1.0
3. Update CHANGELOG.md
4. Test thoroughly
5. Build: `npm run build`
6. Create zip: `Compress-Archive -Path dist/* -DestinationPath "leetcode-whisper-v1.1.0.zip"`
7. Create GitHub release with tag `v1.1.0`
8. Upload zip file
9. Submit Chrome Web Store update

---

## 🚀 Syncing with Chrome Web Store

After GitHub release is live:

1. **Update Chrome Web Store:**
   - Go to Chrome Developer Dashboard
   - Select LeetCode Whisper extension
   - Upload same dist files
   - Submit for review

2. **Timing:**
   - Usually takes 1-24 hours for approval
   - Users will auto-update when approved

3. **Notify Users:**
   - GitHub release is live immediately
   - Chrome Store update may take 1-2 days to reach all users

---

## 📊 Release Metrics to Track

After v1.0.0 release, monitor:

| Metric | Where to Check |
|--------|-----------------|
| GitHub downloads | Release page |
| Chrome Web Store installs | Developer dashboard |
| Average rating | Chrome Web Store |
| User reviews | Chrome Web Store |
| Bug reports | GitHub issues |
| GitHub stars | Repository |

---

## 📝 CHANGELOG Template

Create `CHANGELOG.md` for future releases:

```markdown
# Changelog

All notable changes to LeetCode Whisper will be documented in this file.

## [1.0.0] - 2026-02-05

### Added
- Initial release
- AI-powered hints with GPT-4o and Gemini
- Interactive chat interface
- Code extraction from LeetCode
- Chat history persistence
- Settings panel with API key management

### Security
- API keys stored locally in Chrome storage
- No external analytics or tracking

## [Unreleased]

### Planned
- Code snippet saving
- Dark mode support
- Multi-language support
```

---

## ✅ Post-Release Steps

After publishing v1.0.0:

1. **Monitor Issues:**
   - Watch for bug reports
   - Respond to user feedback
   - Fix critical bugs quickly

2. **Collect Feedback:**
   - Read Chrome Web Store reviews
   - Check GitHub issues and discussions
   - Use feedback for v1.1 planning

3. **Plan Next Version:**
   - Create roadmap for v1.1
   - Prioritize feature requests
   - Schedule next release

4. **Maintenance:**
   - Keep dependencies updated
   - Monitor error logs
   - Maintain documentation

---

## 🎯 Success Criteria

Release is successful if:

- ✅ Release page live on GitHub
- ✅ Assets downloading correctly
- ✅ Extension loads from downloaded files
- ✅ Chrome Web Store updated within 1-2 days
- ✅ No critical bugs reported
- ✅ User feedback positive

---

## 📞 Reference Links

- **GitHub Releases:** https://docs.github.com/en/repositories/releasing-projects-on-github
- **Create Release:** https://github.com/RafidSiddiqueBangladesh/leetcode/releases/new
- **Chrome Web Store:** https://chrome.google.com/webstore/developer/dashboard
- **Release Notes:** https://github.com/RafidSiddiqueBangladesh/leetcode/blob/main/RELEASE_NOTES_v1.0.md

---

**Ready to release?** Follow this guide step-by-step to publish v1.0.0 on GitHub!
