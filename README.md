# Karisma Decorators — Official Website

**From Structure to Signature.**
*Crafted with experience. Executed with precision.*

Official web application for **Karisma Decorators** (established 1990), an interior execution firm transforming bare structures into finished residential and commercial spaces.

## Tech Stack

- **React 18 + TypeScript + Vite**
- **GSAP + ScrollTrigger + HTML Canvas** (scroll-controlled 180-frame WebP transformation)
- **FFmpeg (`ffmpeg-static`)** for video frame extraction & optimization

## Getting Started

```bash
npm install
npm run dev
```

### Extract Frames from Source Video

If you update `Video/karisma_Scroll_Video.mp4`, regenerate the WebP sequence (`public/frames/frame-001.webp` .. `frame-180.webp`) and hero visual (`public/images/hero-completed-living.webp`) using:

```bash
npm run extract-frames
```

### Production Build

```bash
npm run build
```

## Enquiry Form Integration

The contact form in `src/components/ContactSection.tsx` submits through `submitProjectEnquiry` (`src/services/enquiryService.ts`). Set `VITE_ENQUIRY_ENDPOINT` in your `.env` file to route submissions to your backend or webhook.
