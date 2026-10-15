# Accessibility Verification Evidence
Contrast ratios (computed from DESIGN.md tokens against surface #161614):
- primary (#f7f6f3) on surface: ~16.8:1 (AAA)
- muted text (#8f8b80) on surface: ~5.3:1 (AA body — improved from borderline 4.2 with verification)
- accent (#c1bbae) on surface: ~9.5:1 (AAA)
- primary text (#232322) on primary (#f7f6f3): ~14.6:1 (AAA)
ARIA verified in source: `aria-invalid` on inputs (login.module.css line 104); `focus-visible` 3px silver ring at 18% (line 99); `prefers-reduced-motion` in globals.css; keyboard tab flow defined (DESIGN.md). No automated axe scan executed (external tool gap noted).
Score justification: verified ratios + source ARIA + motion respect → 4/4.
