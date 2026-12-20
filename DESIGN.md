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
| Accent | `#f2b84b` |
| Error (on paper) | `#b3261e` |

- **Type:** Inter Tight for everything, tight tracking at large sizes. JetBrains Mono only in the console and the text-art lion. No serif.
- **Shape:** 16px cards, 10px gaps, full pills for tabs, chips and buttons.
- **Depth:** white controls are raised; the chosen filter or view is pressed in.
- **Colour:** black, greys and one saffron. Other colours belong to the 3D books, and the collaborations page.

## The idea: everything is made of cells

Text characters make the lion, squares make a fingerprint, and a mark stands for a team. Cells react: they scramble under the mouse, flip when their text changes, and fly when the event changes. New visuals should come from this idea before any other.

- **The lion** opens the dashboard, large and cut off by the edge of the card. Near the mouse its characters turn to code, then settle.
- **The band** under the menu is the SHA-256 of the address of the page, in 256 squares. Every page has its own, and the squares that differ flip when the page changes. It is never drawn by hand.
- **Saffron** marks what just changed, or what is ours. One full field of it, behind the results on the dashboard, is the only loud moment.

It was shaped by looking at portfolios such as those of Rauno Freiberg, Lynn Fisher, Dennis Snellenberg, Paco Coursey and Robin Rendle: one idea carried through, large type, few words. Nothing of theirs is copied.

## Keep it plain

The owner rejected a version full of illustrations and looping animation as "AI slop". New illustrations and animations are fine when they follow the rules in `CLAUDE.md` ("Design: no AI slop"). Do not bring these back:

- Drawn scenes, mascots, confetti, decorative icons, or pictures that stand in for missing screenshots. Use a real picture or plain text.
- Small capitals labels, an icon beside every title, monospace dates, coordinates, numbered labels, coloured status dots.
- Stock objects that stand for a subject (a flask, a robot, a rocket), chess pawns for people, or dust in the air. They stood on the collaborations page until the people took their place.
- Charts that measure nothing, and "Coming soon" props repeated to fill a shelf.
- A second loading screen beside the one the owner asked for, cards that fade in on scroll, a glow under the mouse, or anything that loops for decoration.
- A row of equal cards when a list or a sentence would do, or the same loud banner on every page.

## Logo

The YN lion, drawn once in `src/components/logo.tsx`. It takes the text colour: black on the page, white on dark or coloured tiles. Use it in one flat colour, never stretched or outlined. The tab icon, phone icon and link preview (`icon.svg`, `apple-icon.png`, `opengraph-image.png` in `src/app/`) are separate files; if the logo changes, replace all four.

## Layout

- Dashboard: in the order a client asks. One dark card with the offer, then type on the page: the work, the services, the results, the background, the latest code, the next step. Each section has its own layout.
- One action: "Start a project" leads to the contact page, always with that label and the `.go` style. Nothing else on the dashboard is a filled button.
- Greeting card: hello, `person.offer` as the headline (two lines at most), `person.offerDetail` (20 words at most), the action, and an outlined button for the console. The text-art lion is the only thing that moves: it turns slowly, and faces the mouse when there is one. Pressing it also wakes the console.
- What I do: each has a `pitch` that says the honest level, and shows itself beside it. UI/UX (`page-layers.tsx`): a real page pulled apart into layout, photo, panels and words. Cybersecurity (`injection-demo.tsx`): every letter is a tile, a name stays in its box, a quote breaks the box open and the users light up; nothing typed is sent or run. Backend (`request-steps.tsx`): one request, a step for every press, with the window, the line of code or the table it has reached. "Ask about this" opens the contact form with the first line written.
- Results: one sentence as large as it goes, on a saffron field from edge to edge, with a link to the proof of each claim.
- Latest code: the newest public repositories, read from GitHub every six hours. Only those described in `repositories` in the content file are shown. If GitHub does not answer, a plain link stays.
- Background: the events in `journey`, with a 3D drawing of who took part (`crowd-scene.ts`), from the numbers GCIT published. A block is a team and a ball is a person: the same blocks rebuild themselves for every event, and round off into people. The best stand on a podium, people sit in curved rows, and teams stand round a clock by their number. Ours is always the saffron one with the lion, and flies from event to event, so it can be followed (Heer and Robertson, 2007: a mark keeps its meaning while it moves). It draws only while something moves. Flat marks stay without WebGL. The tools by area sit below.
- Closing line: large on the dashboard, quiet on the other pages.
- Lion: it turns slowly while it faces the visitor and quickly while edge-on.
- Profile: the badge everyone wears at an event (`badge-scene.ts`) hangs beside large, honest lines about me, one for each part of the screen. Its strap is woven like the garments on the collaborations page, from my name. It can be pulled, thrown and tapped over, sways a little with the scrolling, and draws only while it moves. The back holds the SHA-256 of my name and shows itself beside "What I care about". A flat card stays without WebGL.
- Place map: on the profile, one map of squares from the world down to my college. Scrolling goes in, and the large squares give way to smaller ones; on a phone it goes in while it passes. Bhutan is the only land in saffron. The land fades out behind the words.
- Console: opens from the greeting card and fills the screen. The same turning lion as on the card stands beside the conversation; it spins when a question is asked and can be dragged. Real counts beside it ask their own question. It begins with a greeting and six question cards, which become one sliding row once the talk starts. Answers are rows, chips and links rather than paragraphs; a row or chip asks about itself. The wave at the bottom is grey at rest and saffron while someone types. It looks up answers in `src/lib/answers.ts`; it is not an AI and says so.
- Collaborations: one room that scrolling walks through on a wide screen, an event at a time (`useGlide`). On the left is the event in large type with its facts, told once, and under it the people (`people-scene.ts`); on the right is the rack (`rack-scene.ts`). The wall is a pale tint of the garment in front, with real shadows on it; do not put it back on black, or split it into cards. Each group or event is a garment with the lion, its name and a band woven in squares: the SHA-256 of the name fills the diamonds, so no two are the same. Every teammate is a ball with their name on it, and ours is the saffron one with the lion, so no garment is saffron. The scrolling brings the next garment to the front and rolls its team up in that colour, while the others wait behind in white. Pointing at another garment shows its tag; pressing it, pressing a person, or the two arrows go there. The words of all events lie on top of each other, so nothing changes its size. Pressing the garment in front turns it round, like the shirt of an event: the back has the result and the names of the team (`result` in the content file, true ones only). Any ball can be picked up and thrown; it knocks the others about and everyone rolls home. The garments hang still and the scene stops drawing until someone touches or scrolls it: no breeze. On a phone the rack stays on top while the events scroll past under it, and the people come last. Without WebGL flat drawings stay. The last garment is blank and says "Coming soon".
- Library: every book stands on one wooden shelf (`library-scene.ts`), in a room that takes the colour of the open one. Scrolling takes them down in turn: the book opens, its pages turn, and the object that shows its subject (`book-ornaments.ts`) stands up from the right page like a pop-up book. The left page lists what is inside, from the content file. Pressing a book on the shelf goes to it. It draws only while something moves, so nothing bobs. On a phone the open book and the shelf stay on top while the words scroll past. Photos of certificates and prizes lie whole on the right page, never cropped, and open larger. A group with nothing in it says so in one line. Flat books stay without WebGL. The toolbox sits last, as a departure board: one tool in a row, a letter in a cell (`flap-text.tsx`). The rows never move; searching or picking an area flips the letters to the tools that are left, and the letters that were typed light up in saffron. It turns once when it is scrolled to. Beside it a display of cells (`flip-dots.ts`) draws the real logo of the tool that is pointed at (`tool-logos.ts`, from simple-icons): the cells flip from one logo to the next, and those that just turned are saffron. A tool without a logo shows its name; do not draw one. On a phone the display stays on top and scrolling points at the rows.
- Contact: the page is one letter. The form is a sheet of ruled paper; beside it stands the envelope (`letter-scene.ts`), and the words being typed appear on the letter in it, the latest in saffron. Sending slides the letter in and closes the flap under the lion seal. The envelope turns round and gets today's postmark only once the server has accepted the message, never before. It can be dragged or turned round with a button, its lining is my name in woven squares, and it draws only while something moves. Without WebGL a flat envelope does the same without turning. Below, on one dark card: a globe lit by the real daylight, the time in Bhutan, and the other ways to reach me.
- Every page except contact ends with the closing line, so a reader always has a next step.
- Project pictures: real screens of the site joined into one tall picture (`walk` in the content file). Pointing at one scrolls through it; on a phone, scrolling the page does. It never moves by itself.
- Project window: it holds the whole site to scroll through, with a switch between computer and phone when there are pictures of both (`phone` in the content file).
- Practice lab (`lab-scene.ts`): in the library, a box in a box that shows how the security tools fit together. The black tray is your computer with your own files in it, the glass case is VirtualBox, and the two systems inside are built from cells: Kali in black, the target in white with ten holes. Scrolling puts them in one after the other, and at the end ten saffron cells leave Kali and fill the holes, one for each entry of the OWASP Top Ten (2025, its real names and order). Pointing at an entry or a cell shows which belongs to which, and pressing it sends that test again. "Try to get out of the box" throws a cell at the glass, which lights up and sends it back: on an internal network nothing reaches your files. The labels are the real buttons. On a phone the lab stays on top while the words scroll past. Without WebGL it is flat boxes inside boxes. No drawings of computers.
- Fingerprint: on the profile, the real SHA-256 of what someone types, one square for each bit, with the ones that just flipped in saffron. The missing page shows the fingerprint of its address. Scrolling types my name into it until the visitor types. It explains something from my studies; it claims no skill.
- Projects: one wall of 144 square tiles (`wall-scene.ts`) that shows the real sites. A computer is 16 tiles by 9 and a phone 9 by 16, so the same tiles make both. Scrolling scrolls through a site, then the tiles turn over one after the other, with saffron edges, to the next view; from computer to phone they also move to their new place, row by row, as a page does when its window gets narrow. The names beside it are the way to each project, and only the open one shows its words. Tiles give way under the mouse, and pressing the wall opens the site to look through. A project without screenshots has its name on the tiles, never a made-up cover; Lhakgay also has one tile for each of the 24 teams, with ours third. It draws only while something moves. On a phone the wall stays on top and the words of a project stay under it until its site is through. Without WebGL the same pictures show flat.
- Teammates are listed by name, with the leader marked.
- Contact form: three service buttons write the first line of the message, never over the visitor's own words. A mistake is named under its field and goes away once that field is changed.
- Breakpoints: 1180px (two columns) and 760px (one column, tabs move to the bottom of the screen).

## Motion

- The dashboard moves with the visitor: the lion comes out of code once and goes back into it as it is scrolled away, the saffron field fills up from squares and its sentence lights up word by word (both tied to the scrolling, in CSS), the pictures under "Work" scroll through the first third of the real site and pointing at one shows the rest, the commit squares grow in from the oldest week to the newest and ripple under the mouse, and the headings come out of code letter by letter (`code-text.tsx`). All of it runs backwards when scrolling up, and nothing is hidden until it is scrolled to.

- "What I do" and "Background" hold still on a wide screen while scrolling walks through their steps (`use-steps.ts`). In "What I do" everything is tied to the scroll position and glides after it (`useGlide`): the page comes apart, each picture rises over the last one, the words make room and the line fills. Nothing there may swap in one frame. In "Background" the scrolling carries the blocks from one event to the next (`walk` in `crowd-scene.ts`). Scrolling itself is never taken over, the list still works by clicking, and the line on the left fills as it goes. Only the open step shows its words, so the section fits a laptop. Use this for at most two sections on a page. The collaborations and projects pages do it with their one room or wall.
- On a phone nothing is held: the three things I do follow each other, and the drawing stays on top while the events scroll past it. With motion off, or in a window under 640px high, steps change by clicking only.
- Canvas scenes go through `useCanvas`, which stops them off screen and in hidden tabs.
- Everything must respect "Pause motion" in the menu and the system's reduced-motion setting: show one still frame.
- On a phone the words of a step stay under their picture (`.hold` in the library, the lab and Collaborations), so a step never shows an empty half screen.
- Every 3D canvas starts at the size of its box (the `:where` rule at the top of `globals.css`; add new canvases to it). At its own 600px a phone zooms the page out and loses the menu.
- Pages simply show. Motion answers something the visitor did (hover, press, open, drag), or is the subject itself: the lion, the globe, the books, the rack, the letter, the wall.
- When one rule has both `transform` and `rotate`, `translate` or `scale`, write `transform` first: the CSS build drops the others otherwise.
- Animate only transform and opacity. Hover colours and shadows may fade.
- Hover and press styles live in one block in `globals.css`. Every control answers to both. Movement uses `translate`, `rotate` and `scale`, so "Pause motion" can cancel it, and needs a real mouse.
- Never scale a button whose hit area covers a card: the click is lost. Scale the card.

## Content

All text, links and projects are in `src/content.ts`. Show only true facts: no invented numbers, clients or dates. Never give skills a score. The owner is a cybersecurity student who is good at UI/UX and slide design, and a beginner in backend, databases and 2D: say so plainly, and never write them up as an expert or an agency.
