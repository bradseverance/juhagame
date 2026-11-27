# Juha’s Treasure Trail

Explore Juha’s house and answer ten Arabic vocabulary cards. After the last card, continue the story to see how Juha gets the magic key. Select **Next** to open the village map, then select the lane outside the house to play eleven more cards.

Tap a marked spot in either illustration or choose a word from its list. Each correct answer earns one point the first time you solve that word. Both chairs share a card.

## Play locally

Install dependencies with Node.js 20.19+ or 22.12+ and start the Vite development server.

```sh
npm ci
npm run dev
```

Open the address printed by Vite. The game shares its React scene, word list, and quiz components between both stops. Vocabulary and hotspot positions live in [houseWords.js](src/houseWords.js) and [outsideWords.js](src/outsideWords.js).

On a keyboard, use **1** through **5** to choose an answer and **Esc** to close the card. Progress and the current place on the trail are stored in the current browser for the address where you play.

Choose **Listen in Arabic** after answering or reviewing a card. Pronunciation uses an Arabic voice provided by your browser. To replay a stop, use **Reset room** or **Reset stop** below its word list.

The [original five-stop trail](public/classic.html) is available from the game header and keeps its own progress.

## Publish

Run `npm run build` and preview the result with `npm run preview`. Upload the contents of `dist/` to the IONOS `juhagame` directory. Publish `index.html` after the assets it references.

<details>
<summary>Original room illustration prompt</summary>

[Juha’s house illustration](assets/juhas-house.webp) was generated with the built-in image generation tool.

> Use case: illustration-story. Create one wide 3:2 playable picture-book game scene of the interior of Juha’s traditional storybook house, seen indoors at a slight angle from the near corner so everything is visible. Honey-colored sunlit plaster, simple old wooden furniture, terracotta, teal and indigo accents, art-directed hand-painted gouache with fine paper grain and clear distinct silhouettes. Use the full room and include these exact interactable targets, each spaced apart and immediately recognizable: (1) a single adult woman, Juha’s wife in an indigo headscarf and long teal dress, seated on the left near x17% y58%, with a warm relaxed expression; (2) one large gold key hanging visibly by itself on the wall a little LEFT of the doorway around x77% y40%; (3) one turquoise ceramic drinking cup sitting prominently on a low wooden table, around x49% y50%; (4) the clearly readable wooden table below that cup around x49% y63%; (5) two clearly visible, widely separated, rustic wooden chairs on either side of the table around x34% y69% and x65% y66%, with simple recognizable backs; (6) a low bed with indigo woven blanket and white pillow against the back-left wall around x27% y44%, visibly distinct from the woman; (7) a broad arched window with shutters and morning light on the back wall around x50% y25%; (8) a closed tall wooden door on the far right around x87% y44%; (9) a richly woven red geometric carpet in the open foreground around x53% y87%. The positions are approximate but the spacing matters. The window, door, and all furniture have clean contours and generous playable space between targets. Morning sun brings out bone-white plaster, golden wood, muted terracotta, and soft green shadows. Intimate, inviting storybook scene with authentic hand-painted detailing, charming rather than silly. No extra people, extra doors, extra cups, or extra keys. No text, lettering, UI, labels, markers, frame, or border.

</details>

<details>
<summary>Revised room illustration prompt</summary>

The built-in image generation tool edited the original illustration to create the [current room art](assets/juhas-house-v2.webp).

> Use case: precise-object-edit. Edit this exact illustrated picture-book interior for an interactive vocabulary game. Keep the 3:2 landscape framing, the perspective, hand-painted gouache style, palette, sunlight, and positions of Juha’s wife, the bed, window, key, door, table, two chairs, and foreground rug. Make two precise changes. First, replace only the upright tapered turquoise tumbler on the table with a squat, wide turquoise ceramic coffee cup with a clearly visible large C-shaped handle pointing to the right, sitting on a simple cream-colored saucer, at the same central location on the table. Show a little dark coffee inside. Second, add Juha’s young son seated cross-legged on a small floor cushion just to the right of his mother, in the lower-left foreground, nearer to the viewer than the left chair. His head and torso should have an obvious separate silhouette around x25 percent, y77 percent, and he should leave most of the left chair, carpet, and mother clearly visible. Give him short dark hair, a thoughtful cheerful expression, a warm ochre tunic and muted indigo trousers. Integrate him with the existing light and perspective. Keep the two existing chairs as two chairs. No other people, additional mugs, text, UI, labels, marks, borders, or changes to the room.

</details>

<details>
<summary>Magic key, village map, and lane illustration prompts</summary>

The built-in image generation tool created [the magic key panel](assets/the-magic-key.webp), [the village map](assets/village-trail.webp), and [the lane outside the house](assets/outside-juhas-house.webp).

**Magic key panel**

> Use case: illustration-story. Make a fresh landscape 3:2 storybook panel using the supplied house painting as the setting and character reference. The wife is the same adult woman with the indigo embroidered headscarf and teal dress; show her from the waist up on the left. On the right is her husband Joha, a kindly middle-aged man with a short dark beard, off-white wrapped turban, simple pale shirt and dark teal vest, facing her. She offers him the distinctive large brass key from the house and he reaches out with one open hand. The key must be clear and central. Keep their faces, the reaching hands and key within the middle 60 percent of the frame vertically so the game can crop the top and bottom on wide screens. Familiar wooden window, plaster, warm angled morning sunlight and a suggestion of a woven carpet behind them, same hand-painted gouache and paper texture as the reference. Warm human exchange, clean character silhouettes. Only these two people in the frame. Full bleed. No text, lettering, glyphs, dialogue bubbles, UI, borders, frame or watermark; the app will render bilingual dialogue below the image.

**Village map**

> Use case: illustration-story. Paint one wide landscape 3:2 illustrated adventure map of Joha’s village, a readable oblique bird’s-eye miniature landscape, hand-painted gouache with paper grain, warm ochre stone, terracotta, muted teal and olive trees. Make four visually distinct landmarks: Joha’s modest home with a teal arched door at x17%, y62%, then a small tree and wooden fence in the lane immediately outside the house around x32%, y64% (the two close together, connected by a very short visible stretch of sandy footpath); a lively market with red striped fabric canopies farther away around x61%, y38%; a clearly distinct little restaurant with a wide shaded dining terrace and a few round tables far right around x81%, y60%. Connect the nearby lane, market and restaurant with a curving painted road easy to trace. Compose all four landmarks well within the frame and leave the surroundings airy enough that separate clickable labels will read clearly. Gentle hills, gardens and cypress trees, warm morning light. Full bleed landscape, no UI, arrows, numbers, pins, text, letters, buildings with lettering, border, or watermark.

**Lane outside the house**

> Use case: illustration-story. Paint a wide 3:2 full-bleed storybook game scene in the lane just outside Joha’s house, a warm ochre village with teal-painted details, morning sun, earthy hand-painted gouache and fine paper grain. Arrange eleven clearly visible subjects in a readable picture, each with its own space and silhouette so taps can be placed over them. On the left middle around x19% y52% put a GREY DONKEY standing in profile, large ears visible. Farther back around x42% y23% put a distinctly visible group of three HOUSES. A clearly open sandy PATH runs from around x49% y60% toward the houses. A rustic rail FENCE is at x66% y52% on the right side of the path. On the far right put one mature olive TREE, its trunk clearly visible around x86% y49%; place three clearly visible BIRDS perched on a separate branch in its upper canopy near x85% y20%. In the open foreground place a small group of CHICKENS on the far left around x10% y83%; a BOY in an ochre vest at x29% y77%; a distinct ginger CAT at x46% y85%; a GIRL in a muted plum dress at x65% y81%; and a DOG at far right near x85% y80%. The boy and girl are fully separate, each standing or crouching in their own space, equal scale. All animals unmistakable at small size, especially the birds and hens, no figures or objects cut off, no other clutter centered on these targets. Keep the village intimate, with blue hills and a few wildflowers but clear visual hierarchy. No text, UI, labels, arrows, dots, frames, borders or watermark.

</details>
