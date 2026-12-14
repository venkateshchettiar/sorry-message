# I'm Sorry Mishtiiii ❤️ — Photo Journal

A mobile-first scrapbook-style apology website. This version uses a responsive photo journal instead of a carousel.

## Design and features
- Mobile layout: one large photo card per row, full photo visible without cropping.
- Desktop layout: two-column staggered scrapbook gallery.
- Images keep their natural aspect ratio (`height: auto` and `object-fit: contain`).
- Tap any photo to view it in a full-screen lightbox.
- Each photo has its own personal Hinglish message.
- Soft pastel styling and a virtual hug interaction.
- All 9 photos are bundled locally in `assets/`.

## Run locally
Open `index.html` in your browser. Internet is needed only for Google Fonts; all photos are local.

## Publish from VS Code to GitHub Pages
1. Extract this ZIP and open the `mishtiiii-photo-journal` folder in VS Code.
2. Create a public repository on https://github.com/new (for example `sorry-message`).
3. In VS Code Terminal, run:

```bash
git init
git add .
git commit -m "Create Mishtiiii photo journal"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/sorry-message.git
git push -u origin main
```

4. In GitHub, open the repository → Settings → Pages.
5. Select **Deploy from a branch**, choose `main` and `/(root)`, then Save.
6. Your live URL will be `https://YOUR-USERNAME.github.io/sorry-message/`.

## Update later
```bash
git add .
git commit -m "Update photo journal"
git push
```

Keep the `assets` folder in the project when uploading. To add a photo, add its file under `assets/` and copy one `<article class="memory-card">` block in `index.html`, updating its image path and message.
