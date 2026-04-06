# TICKET: Add Video Embed to Dark Pool Options Activity Article

**Type:** Feature
**Priority:** Medium
**Page:** `/trading-guides/options/dark-pool-options-activity`

## Summary
Add a video component between the dark pool anatomy explanation and the "How to Read Dark Pool Data" section. Improves time-on-page and provides an explainer for new visitors.

## Acceptance Criteria
- [ ] Video player renders in correct position (after infographic alt-text blocks, before "How to Read Dark Pool Data" heading)
- [ ] Placeholder thumbnail displays until YouTube URL is connected
- [ ] YouTube `<iframe>` embed replaces placeholder once URL is provided
- [ ] Full video transcript is present on the page (hidden, for SEO indexability)
- [ ] Video section is mobile-responsive (16:9 aspect ratio)

## Implementation Notes
- Placeholder: styled thumbnail card with play button overlay
- YouTube: swap `YOUTUBE_VIDEO_ID` constant in `VideoEmbed.jsx` when ready
- Transcript: rendered in visually-hidden `<div>` — fully indexable by Google, not visible to users

## To Do (Dev)
1. Connect YouTube video ID in `src/components/guides/dark-pool/VideoEmbed.jsx`
2. Update transcript text in `VideoEmbed.jsx` once final video is edited

---
**Status:** In Progress
**Owner:** Dev
**Linked asset:** `Sample Video.MP4` (local, to be uploaded to YouTube)
