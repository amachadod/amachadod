# The profile video

`tools.json` is the script. `index.html` draws it. `render.mjs` films it into `showreel.mp4` (1920 x 1080) and `showreel.gif`.

**To change it:** edit `tools.json` on GitHub and commit. The workflow renders the new video and commits it, which takes a few minutes.

- **Change a tool:** edit its text, numbers or colours.
- **Delete a tool:** remove its block, and update the number in `intro`.
- **Add a tool:** copy a block. Use `"scene": "list"` with three to five short lines in `rows` if none of the other drawings fit.
- **Length:** must stay at 30 seconds or less. If it does not, the render stops and says so. Lower `seconds.tool`.

To render on a computer: Node.js 20+, ffmpeg, `npm install playwright`, then `node render.mjs`.

The numbers come from the fictional examples in each tool's demo. Fonts: Bricolage Grotesque and DM Mono, SIL Open Font License.
