# Design system

Light grey page, near-black rounded cards, one saffron accent. The layout and feel follow raunakpatil.com at the owner's request; the code, artwork, text and colours are our own. Do not copy assets, code or copy from that site.

## Tokens

They live at the top of `src/app/globals.css`.

| Role | Value |
|---|---|
| Page / white surface | `#f2f2f2` / `#ffffff` |
| Dark card / hairline on it | `#151515` / `#2c2c2c` |
| Text / quiet text | `#111111` / `#636363` |
| Text on cards / quiet | `#f3f3f3` / `#a3a3a3` |
| Accent (dark cards only) | `#f2b84b` |
| Error (on dark cards) | `#ff9c8f` |

- **Type:** Inter Tight for everything, light weights at large sizes with tight tracking. JetBrains Mono for data (coordinates, clock ends). Instrument Serif for book covers and the quote only.
- **Shape:** 16px cards, 10px gaps, full pills for tabs, chips and buttons.
- **Depth:** white controls are raised; the chosen filter or view is pressed in.
- **Colour:** the multicolour range is for the skill bars, map events, book covers and event passes. Nothing else.

## Logo

The YN lion, drawn once in `src/components/logo.tsx`. It takes the text colour: black on the page, white on dark or coloured tiles. Use it in one flat colour, never stretched or outlined. The tab icon, phone icon and link preview (`icon.svg`, `apple-icon.png`, `opengraph-image.png` in `src/app/`) are separate files; if the logo changes, replace all four.

## Layout

- Dashboard: greeting, clock and skill matrix on top; project tunnel and map below. It fills one desktop screen.
- Experience map: a Bhutan / Asia / World switch. Asia is the default and fills the card; Bhutan and World show the whole shape. The marker is always Bhutan.
- Console: opens from the greeting card and fills the screen. The same turning lion as on the card stands beside the conversation; it spins when a question is asked and can be dragged. It looks up answers in `src/lib/answers.ts`; it is not an AI and says so.
- Collaborations: event passes hang from straps beside a 3D turntable (`team-scene.ts`), with the lion as a medal in the middle and a stage for each group or event around it. Each stage has its pass colour, one object that shows its subject (`team-keepsakes.ts`) and a figure for each person, gold for the leader. Choosing a pass, pressing a stage or dragging the turntable brings a stage forward and shows its details. Without WebGL a flat drawing stays. Only known details are shown. The last pass is blank and says "Coming soon".
- Library: four shelves of books, drawn in 3D with Three.js over flat CSS ones, which stay as the fallback and take the clicks. Each cover carries one object that shows its subject (`book-ornaments.ts`): certificates a gold seal, competitions a gold cup. Photos are shown whole, never cropped. An empty shelf says "Coming soon". The searchable toolbox sits below the shelves.
- Contact: fills one desktop screen like the dashboard, around one idea, a letter reaching Bhutan. The globe is lit by the real daylight of the moment, and each letter typed in the form flies to Bhutan on it. The saffron lion stamp gets a postmark once the message is sent, the envelope opens on hover or focus, and the names of other sites gather from dots.
- Breakpoints: 1180px (two columns) and 760px (one column, tabs move to the bottom of the screen).

## Motion

- Canvas scenes go through `useCanvas`, which stops them off screen and in hidden tabs.
- Everything must respect "Pause motion" in the menu and the system's reduced-motion setting: show one still frame.
- Animate only transform and opacity. Hover colours and shadows may fade.
- Hover and press styles live in one block in `globals.css`. Every control answers to both. Movement uses `translate`, `rotate` and `scale`, so "Pause motion" can cancel it, and needs a real mouse.
- Never scale a button whose hit area covers a card: the click is lost. Scale the card.

## Content

All text, links and projects are in `src/content.ts`. Show only true facts: no invented numbers, clients or dates. The profile chart counts `toolbox` and `skills`; never give skills a score.
