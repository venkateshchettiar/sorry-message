# Cute Sorry Website

Mobile-friendly static website using HTML, CSS and JavaScript. No npm install or build step required.

## Run locally
Open `index.html` in your browser. Photos load from Unsplash and therefore need an internet connection.

## Deploy to GitHub Pages

1. Create a **public** GitHub repository named `sorry-message`.
2. Open a terminal in this project folder and run (replace `YOUR-USERNAME`):

```bash
git init
git add .
git commit -m "Add cute sorry website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/sorry-message.git
git push -u origin main
```

3. In GitHub, open the repository → **Settings** → **Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main`, folder `/(root)`, then click **Save**.
6. After publishing, the website URL will be:

`https://YOUR-USERNAME.github.io/sorry-message/`

## Update later

```bash
git add .
git commit -m "Update sorry page"
git push
```

Edit the apology text in `index.html`. Your four uploaded photos are stored in `assets/` and are included in the website. To change a photo, replace the matching image file while keeping its filename.
