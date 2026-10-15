# Performance Budget / Optimize Notes
- Build target: <600ms (achieved 520ms, 3 routes ✅)
- Image: about logo `unoptimized` removed → Next.js image optimization enabled
- Lazy load: works-section cards already `loading={lazy}`; footer/header `loading="lazy"`
- Font preload: Inter/Bebas preloads in layout (load-bearing for first paint)
- Remaining: lighthouse / bundle-analyzer / Core Web Vitals (external measurement required)
- Recommendation: add `lighthouse-ci` to pipeline for CWV tracking.
