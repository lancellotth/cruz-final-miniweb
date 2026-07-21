# Deployment Guide

## Option 1: GitHub Pages

1. Create a new GitHub repository.
2. Upload or push every file in this folder.
3. Open the repository's **Settings**.
4. Select **Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select the `main` branch and `/ (root)` folder.
7. Save and wait for GitHub to provide the live URL.

Typical Git commands:

```bash
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

## Option 2: Netlify

1. Sign in to Netlify.
2. Choose **Add new site** and **Deploy manually**.
3. Drag this entire project folder into the upload area.
4. Netlify will provide a live URL.

## Option 3: Vercel

1. Import the GitHub repository into Vercel.
2. Choose **Other** or a static project preset.
3. Leave the build command empty.
4. Set the output directory to the project root.
5. Deploy.

## Final Submission

Paste the generated public link into your activity submission. A public live link cannot be created from this package without access to your GitHub, Netlify, or Vercel account.
