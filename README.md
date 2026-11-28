# abby's portfolio

Plain HTML, CSS, and JS. No build step.

## Files
- `index.html` is the homepage
- `case-study.html` is a template. Copy it for each project and point the rows on the homepage at the copies.
- `style.css` has the colors and fonts at the top under `:root`
- `script.js` handles the placeholders, the hover previews, and the scroll fade-ins
- `assets/` is where your animations go

## Adding your animations
Each spot is waiting for a specific filename. Until the file exists, the page shows a dashed box with the name on it.

| file | where it shows up |
|---|---|
| `hero.gif` | drawing that sits over the headline |
| `work-1.gif` to `work-4.gif` | follows the cursor when you hover each project (shows inline on phones) |
| `me.png` | about section |
| `scribble.gif` | small doodle under your email |
| `resume.pdf` | the Résumé link in the contact section |
| `case-hero.gif`, `case-1.png`, `case-2.png` | case study page |

Want a png instead of a gif (or the other way around)? Change the extension in the html too. For the work previews, the filename appears twice per row (data-preview and the img), so change both.

Tips:
- Transparent backgrounds look best on the paper texture. Export gifs or pngs with transparency, or use WebP or APNG for smoother edges.
- Keep gifs under about 2MB each so the page loads fast.

## Preview locally
Open `index.html` in your browser. That's it.

## Put it online (GitHub Pages)
1. Make a new public repo on GitHub and upload everything in this folder (keep `assets/` as a folder).
2. Go to the repo's **Settings**, then **Pages** in the sidebar.
3. Under "Build and deployment", set Source to **Deploy from a branch**, pick `main` and `/ (root)`, and click **Save**.
4. After a minute or two the site will be live at `https://YOUR-USERNAME.github.io/REPO-NAME/`.

If you name the repo `YOUR-USERNAME.github.io`, the site lives at that address with nothing after it.
