# Juha’s Treasure Trail

Explore Juha’s house and answer ten Arabic vocabulary cards. Tap a marked spot in the room or pick a word from the list. Each correct answer earns one point the first time you solve that word. Both chairs share a card.

## Play locally

Install dependencies with Node.js 20.19+ or 22.12+ and start the Vite development server.

```sh
npm ci
npm run dev
```

Open the address printed by Vite. The game uses React components for the scene, word list, and quiz. Vocabulary and hotspot positions live in [houseWords.js](src/houseWords.js).

On a keyboard, use **1** through **5** to choose an answer and **Esc** to close the card. Progress is stored in the current browser for the address where you play.

Choose **Listen in Arabic** after answering or reviewing a card. Pronunciation uses an Arabic voice provided by your browser. To replay the whole room, choose **Reset room** under **Room words** and confirm.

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
