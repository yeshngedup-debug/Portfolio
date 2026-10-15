# Portfolio Surface Brief — /login
Mode: Operate (credential gate). Single centered column, max-width 30rem, min-height 100svh.
States per DESIGN.md: LOADING (session lookup bounded 5s), EMPTY (form shown), ERROR (form preserved, never stalls), SUCCESS (session panel), PARTIAL (next-param preserved).
A11y: focus ring 3px silver at 18%; aria-invalid dashed borders; prefers-reduced-motion disables GSAP.
Touch: 44px min pill links/buttons.
