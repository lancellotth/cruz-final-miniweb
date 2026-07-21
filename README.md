# Apostolic Church Mini-Project Website

A clean, responsive, multi-page static website for a local United Pentecostal / Apostolic Pentecostal church. The design uses gold, white, and a small amount of light orange.

## Pages

- `index.html` - Home
- `about.html` - About Us
- `beliefs.html` - What We Believe
- `distinctives.html` - Why We Hold the Oneness View
- `salvation.html` - Salvation Matters
- `trivia.html` - Minimal Bible Trivia Game
- `contact.html` - Contact Form with JavaScript Validation
- `sources.html` - Sources and Bible References

## Course Requirements Covered

### HTML and CSS
- Multi-page website
- Semantic HTML: header, nav, main, section, article, aside, footer
- Responsive layout and mobile navigation
- Consistent typography and gold/white visual system
- Accessible focus states and skip links

### JavaScript
- Mobile menu toggle
- Dynamic greeting and current date
- Contact form validation and pre-filled email action
- Interactive Bible trivia with score and restart

### Web Technologies
- Contrast, alignment, repetition, and proximity
- Unique title and meta description on every page
- Alternative text for all images
- Responsive images and layouts

### Version Control
- Git repository initialized
- Meaningful commits
- Feature branch created and merged into `main`
- See `GIT-EVIDENCE.txt`

### Deployment
- Ready for GitHub Pages, Netlify, or Vercel
- See `DEPLOYMENT.md`

## Customize Before Submission

Edit only this file for the church details:

`assets/js/site-config.js`

Replace the sample church name, email, phone number, address, and service times.

## Run Locally

Open `index.html` directly in a browser, or run a local server:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Important Note

The contact form is designed for a static website. It validates the form, then opens the visitor's email application using a `mailto:` link. A real online submission database would require a backend or a form service.
