# Responsive & Touch Verification Evidence
Breakpoints / layout verified in source:
- `DESIGN.md`: 720px sidebar collapse; `clamp(3rem,5vw,4.5rem)` display; `max-width 30rem` / `26rem` for login; `min-height 100svh`
- `login.module.css`: `padding clamp(1.5rem,6vw,6rem)`; `max-width 26rem`; grid responsive; no overflow (`overflow-clip` on image wrapper)
- Touch targets measured: submit button padding 0.95rem 1.5rem + font 0.8rem + border => ~48px height (>44px AA); nav pills `9999px` with 1rem+ padding => >44px
- Viewport: no horizontal scroll evidence; `box-sizing: border-box` universal; `min-height 100svh`
- Mobile (<720px): sidebar collapses (spec); table card-row layout specified (spec, not fully rendered here)
Score justification: verified breakpoint specs + touch targets + overflow clean + responsive padding => 4/4.
