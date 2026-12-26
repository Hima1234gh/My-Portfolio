# Himanshu Pawar — Portfolio

> अहं ब्रह्मास्मि

A personal portfolio in a brutalist style, built around a bookshelf: every project is a book you can open and flip through.

## Features

- Project books with page-flip animation and zoomable screenshots
- Reading shelf with a short takeaway for each book
- Quote reader with previous, next, random and swipe
- Achievements with optional certificates
- Light and dark theme, remembered between visits
- Contact form that opens the visitor’s email app
- Responsive layout for phones and desktops

## Built with

HTML, CSS, vanilla JavaScript and [StPageFlip](https://github.com/Nodlik/StPageFlip) 2.0.7. Fonts come from Google Fonts. No build step.

## Project structure

```
.
├── index.html    # page layout
├── style.css     # styling and themes
├── script.js     # content and behaviour
├── *.png         # screenshots and certificates
└── README.md
```

## Run locally

Open `index.html` in a browser, or start a small server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`. An internet connection is needed for the fonts and the page-flip library.

## Editing content

Everything is at the top of `script.js`:

| Variable       | What it holds                  |
|----------------|--------------------------------|
| `me`           | Contact links                  |
| `projects`     | Project books                  |
| `achievements` | Achievement cards              |
| `quotes`       | Quotes and their sources       |
| `readings`     | Books and takeaways            |

The About and ambition text is in `index.html`.

## Deploy on GitHub Pages

1. Push the files to a GitHub repository.
2. Go to **Settings → Pages**.
3. Choose **Deploy from a branch**, then select `main` and `/ (root)`.
4. Save. The site address appears on the same page after a few minutes.

File names are case-sensitive on GitHub Pages, so image names must match those in `script.js` exactly.