# Content Guide for AI Assistants

This document defines how to correctly create and edit portfolio posts and zines for lindallrobinson.com. Follow these rules exactly.

---

## Project structure

```
src/content/portfolio/   ← portfolio post markdown files
src/content/zines/       ← zine post markdown files
public/images/portfolio/ ← portfolio images
public/images/zines/     ← zine images
```

---

## Slugs

The filename of the `.md` file IS the slug. It must be:
- Lowercase
- Hyphens instead of spaces
- No special characters
- Descriptive and short

Example: `blasterds-two-player-game-system.md` → URL: `/portfolio/blasterds-two-player-game-system`

---

## Image naming and directory rules

Images for a post MUST live in a folder that matches the post slug exactly.

**Portfolio post:**
```
src/content/portfolio/my-project.md
public/images/portfolio/my-project/hero.jpg
public/images/portfolio/my-project/01.jpg
public/images/portfolio/my-project/02.jpg
```

**Zine post:**
```
src/content/zines/downtown-winter.md
public/images/zines/downtown-winter/cover.jpg
public/images/zines/downtown-winter/01.jpg
public/images/zines/downtown-winter/02.jpg
```

Rules:
- Image filenames: lowercase, hyphens, no spaces
- The `heroImage` / `coverImage` frontmatter path must match the actual file location exactly
- All image paths start from `/` (web root = `public/`)
- Number sequential images `01.jpg`, `02.jpg` etc. — not `image1`, `photo_final`, etc.

---

## Portfolio post frontmatter

```markdown
---
title: "Project Title"
date: "YYYY-MM-DD"
tags: ["tag1", "tag2"]
heroImage: "/images/portfolio/post-slug/hero.jpg"
video: ""
---
```

- `title`: Title case, any length
- `date`: ISO format `YYYY-MM-DD`
- `tags`: See tag rules below
- `heroImage`: Must match `/images/portfolio/{slug}/hero.jpg`
- `video`: Optional YouTube or Vimeo URL. Leave as `""` if none.

---

## Zine post frontmatter

```markdown
---
title: "Zine Title"
subtitle: "Optional subtitle"
date: "YYYY-MM-DD"
camera: "Minolta X-700"
format: "35mm"
film: "Kodak Ektar 100"
lens: "Rokkor 50mm f/2"
coverImage: "/images/zines/post-slug/cover.jpg"
coverColor: "#E8D5C4"
tags: ["35mm", "ektar", "street"]
---
```

- `coverImage`: Must match `/images/zines/{slug}/cover.jpg`
- `coverColor`: Hex color that complements the cover photo. Used as card background.
- `camera`, `format`, `film`, `lens`: Use exact gear names, consistent formatting

---

## Tag rules

- Always **lowercase**: `hardware` not `Hardware`
- Always **hyphenated** for multi-word: `raspberry-pi` not `raspberrypi` or `Raspberry Pi`
- **Reuse existing tags** before creating new ones
- Only create a new tag if none of the existing ones fit

### Existing portfolio tags
`hardware`, `audio`, `raspberry-pi`, `iot`, `arduino`

### Existing zine tags
`35mm`, `120`, `ektar`, `portra`, `street`, `winter`, `landscape`, `summer`

---

## Image markdown syntax

Single image (full width):
```markdown
![Alt text describing the image](/images/portfolio/post-slug/01.jpg "Visible caption text")
```

Multiple images in a grid — use the `<ImageGrid>` component:
```mdx
<ImageGrid cols={2}>
  ![First image](/images/portfolio/post-slug/01.jpg "Caption one")
  ![Second image](/images/portfolio/post-slug/02.jpg "Caption two")
</ImageGrid>

<ImageGrid cols={3}>
  ![Image A](/images/portfolio/post-slug/03.jpg)
  ![Image B](/images/portfolio/post-slug/04.jpg)
  ![Image C](/images/portfolio/post-slug/05.jpg)
</ImageGrid>
```

- `cols` options: `1`, `2`, `3`
- Captions still work inside `<ImageGrid>`
- On mobile, 2- and 3-column grids collapse to 1 column
- Alt text: plain description for screen readers, no punctuation needed
- Caption (in quotes after the path): optional, shows as visible text below the image

---

## Writing style

- Write in first person
- Prose narrative — not bullet points
- Explain the problem before the solution
- Weave images between paragraphs, not all at the end
- Keep it honest and direct — no marketing language

---

## Checklist before saving a post

- [ ] Filename slug matches image folder name exactly
- [ ] `heroImage` / `coverImage` path matches actual file
- [ ] All image paths in body content match actual files in `public/`
- [ ] Tags are lowercase and reuse existing tags where possible
- [ ] Date is in `YYYY-MM-DD` format
- [ ] `video` field is present (even if empty string `""`) on portfolio posts
