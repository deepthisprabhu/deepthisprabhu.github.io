# deepthisprabhu.github.io

Personal academic website of Deepthi S. Prabhu. This is plain HTML, CSS and a little JavaScript, with no build step and nothing to install.

## Pages

| File | Page |
|---|---|
| `index.html` | Home: Hanle photo with your portrait, news, research summary, selected papers, contact |
| `about.html` | Academic bio, positions, education, honours, interests, collaborations, expertise |
| `research.html` | Research themes and telescope time |
| `publications.html` | Publication list |
| `talks.html` | Invited and contributed talks |
| `mentoring.html` | Current and past students |
| `outreach.html` | Leadership, outreach events, academic service |
| `media.html` | YouTube videos, news coverage, press releases |
| `beyond.html` | Beyond Research: a short personal note and your photo gallery |
| `contact.html` | Email, address, office, links |

## Adding photos (the easy way)

Every empty photo frame on the site shows a dashed box with the **exact file name** it is waiting for, for example `images/outreach/svym-2024.jpg`.
Save your photo with that name in that folder, and it appears. Nothing else to edit.

- Your home-page photo: `images/profile.jpg` (square, at least 400 × 400 px, face centred)
- About-page portrait: `images/about/portrait.jpg` (portrait orientation, professional)
- Photos are cropped to fit their frame, so keep the subject near the centre.
- Keep files small: resize to about 1600 px on the long side before uploading (a phone photo is often 4–8 MB; aim for under 500 KB).
- File names are case-sensitive on GitHub: `Photo.JPG` is not the same as `photo.jpg`.

If you don't want a particular photo frame, delete its `<figure class="photo"> … </figure>` block from the HTML.

## Writing your personal text

Text you still need to write is **highlighted in yellow** on the page: your office number (home and Contact), the note on Beyond Research, research-image captions, the second video, and DST links.
In the HTML it looks like:

```html
<span class="fill-in">Describe your hometown …</span>
```

Replace the whole `<span …>…</span>` with your own words.
To find any left over, search all files for `fill-in`.

## Background photo

The sky photo (`images/hanle-hct.jpg`) shows the 2 m Himalayan Chandra Telescope at the Indian Astronomical Observatory, Hanle, credit Mr. Dorje Angchuk. The credit appears on the home photo and in the footer of every page; keep it there if you keep the photo.
To use a different background, replace that file (landscape, about 1800–2400 px wide).

## Beyond Research gallery

Open `assets/gallery.js`. Each line is one photo:

```js
{ src: "images/gallery/01.jpg", caption: "Sunset at Kitt Peak", tag: "Observatories" },
```

- Put the image in `images/gallery/` and add or edit a line.
- `tag` creates the filter buttons (use any words you like: "Hiking", "Kerala", "Food" …).
- Delete lines you don't need.

## Videos

In `media.html`, copy the existing video block and change the YouTube ID in the `src` (the part after `/embed/`).
For `https://youtu.be/ABC123xyz?t=60` the ID is `ABC123xyz` and you can add `?start=60` to start at 60 seconds.

## Other updates

- **New paper:** copy an `<li>` in `publications.html` and edit it. Add `class="key"` to mark a key paper.
- **News:** edit the "Recent news" list on `index.html`.
- **Talks:** add a line to the list in `talks.html`.
- **Contact details:** they appear on `index.html`, `contact.html` and in the footer of every page; search for the old value to update them all.
- **New CV:** replace `files/Prabhu_CV.pdf`, keeping the same name.
- **Menu:** the menu is repeated at the top of every page; if you add a page, add the link to each one.

## Publish on GitHub Pages

1. On GitHub, create a **public** repository named exactly `deepthisprabhu.github.io`.
2. Upload everything in this folder to the repository root, including the hidden `.nojekyll` file:
   ```bash
   cd deepthisprabhu-site
   git init
   git add -A
   git commit -m "Initial website"
   git branch -M main
   git remote add origin https://github.com/deepthisprabhu/deepthisprabhu.github.io.git
   git push -u origin main
   ```
   (Or drag and drop the files on the repository page with "Add file → Upload files".)
3. In the repository, go to **Settings → Pages**, set the source to **Deploy from a branch**, then choose `main` and `/ (root)`.
4. After a minute or two the site is live at https://deepthisprabhu.github.io. Later changes appear a minute or so after each upload.

To preview locally before uploading, open `index.html` in your browser.
