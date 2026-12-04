# Lokshana Chavan – Portfolio

A fast, static portfolio site. Plain HTML, CSS and JavaScript. No build step, no dependencies.

## What's in it

- Hero with a draggable, swinging lanyard badge
- Case study scroller (arrow buttons and left/right keys) that fits one screen at every breakpoint
- About and experience, contact card with a Gmail compose link
- Fully responsive from 360px phones to wide desktops

```
index.html        page content
css/styles.css    all styles (colour and font tokens are at the top)
js/main.js        badge physics, case study scroller, copy-email button
img/              portrait and case study screenshots
tools/make-qr.py  regenerates the QR code (optional)
vercel.json       Vercel settings (clean URLs, caching, basic headers)
favicon.svg       tab icon
```

## Run it locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Put it on GitHub

```bash
cd lokshana-portfolio
git init
git add .
git commit -m "Add portfolio site"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

Create the empty repository on github.com first, then use its URL in the `git remote add` line.

## Host it on Vercel

1. Sign in at vercel.com with your GitHub account.
2. Click **Add New → Project** and import the repository.
3. Framework Preset: **Other**. Leave Build Command, Output Directory and Install Command empty.
4. Click **Deploy**. Your site is live at `https://<project-name>.vercel.app`.

Every push to `main` redeploys automatically. To use your own domain, go to **Project → Settings → Domains**.

## Things to check before you share it

- **Figma links:** each "case study" button opens a Figma file. Set those files to "Anyone with the link can view", or visitors will see a permission screen.
- **Confidential work:** the BCM screens show enterprise data. Confirm your employer or client is fine with them being public.
- **Contact details:** your email and mobile number are in `index.html` (badge and contact card). Search for `lupomudra` and `99303` to edit them.
- **QR code:** it points to `instagram.com/ui.ux_8`. Scan it once from a phone after deploying.

## Common edits

| To change | Edit |
| --- | --- |
| Colours and fonts | `:root` block at the top of `css/styles.css` |
| Headline and bio | `<h1>` and `<p class="lede">` in `index.html` |
| A case study | the matching `<article class="slide">` in `index.html` and its images in `img/` |
| Add a case study | copy one `<article class="slide">` block, change its text and images. The counter and arrows update themselves |
| Portrait on the badge | replace `img/lokshana.jpg` (square, about 640px works well) |
| Email link | the `https://mail.google.com/mail/?view=cm...&to=` links in `index.html` open Gmail compose with your address filled in |

Fonts (Instrument Serif, Instrument Sans, DM Mono) load from Google Fonts. If you want to self-host them, download the files and replace the `<link>` tags in `index.html`.
