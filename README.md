[Personal portfolio website](https://matussolcany.com) built with Sveltekit deployed as a static website

1. `pnpm install`
2. `pnpm dev` starts the dev server, including draft projects
3. `pnpm build` writes the static site to `build/`

## Adding a project

Each project is a folder in `src/content/projects/` (or `src/content/drafts/` while unfinished, those only show in `pnpm dev`) with an `index.svx` and an `image/` folder, plus `video/` if needed.

The frontmatter of `index.svx` holds everything the site needs: `title`, `date`, `year`, `categories`, `competencies`, an optional `description` (the subtitle under the title and on the card), `thumbnail_alt`, `is_listed`, `is_showcased`, `showcase_column` and `showcase_column_position`.

## Images

Every image is one of two kinds, and its file format tells the build which:

| Kind | Examples | Export as |
| --- | --- | --- |
| Photo or screenshot | photos, renders, UI screenshots, anything with gradients or texture | `.jpg`, quality 85–88, full colour (no chroma subsampling) for screenshots with text |
| Graphic | flat colour, line art, diagrams, maps, pixel art | `.webp`, lossless |

Export at the largest size you have and never upscale:

- full width images: around 2600 px wide, so they stay sharp on 4K screens
- images side by side in a `Polyptych`: around 1400 px wide
- `image/thumbnail.jpg`: the 1024:601 shape, at least 1024 px wide, ideally 1600–1800 px

Every image needs alt text, the thumbnail gets its alt text from `thumbnail_alt`.

### What the build does

- makes WebP versions at 480, 768, 1080, 1366, 1600, 2048 and 2560 px, only those smaller than the original, and serves the original as the largest option
- photos (`.jpg`) get lossy WebP versions, graphics (`.webp`) get lossless ones, and a lossless version is dropped when it would be bigger than the original
- tells the browser how wide each image is shown (a single image, an image side by side with others, or a thumbnail), so it downloads the smallest version that is sharp enough
- the lightbox and the pan and zoom view (`<Img pannable />`) always load the original
- warns during `pnpm dev` and `pnpm build` when an image is narrower than 1400 px, or a thumbnail is not 1024:601 and at least 1024 px wide

Video posters, `static/images/ogimage.jpg` (the link preview image for every page, 1200 × 630) and the favicons are used as they are.
