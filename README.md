# From Beat to Byte

**Steve Jobs and the Beat Generation**: a single-page editorial website for a university English final project.

Plain HTML, CSS and vanilla JavaScript. No build step and no dependencies.

## View it

Open `index.html` in a browser, or serve the folder locally:

```bash
python3 -m http.server
```

Then visit http://localhost:8000.

## Files

```
index.html            all written content, section by section
assets/css/style.css  design tokens (colours, fonts, spacing) at the top
assets/js/main.js     scroll animations, placeholders, figure numbering, mobile menu
assets/img/           images
```

## Editing

- **Text:** everything is in `index.html`. Search for `INTRODUCTION`, `SECTION 01`, `SECTION 02` and so on to jump to each part.
- **Images:** each `<img>` points to a file in `assets/img/`. If that file is missing, the page shows a grey placeholder with the expected filename and a suggested subject. To add a photo, save it under that filename. Photos are shown in black and white automatically.

  | File | Section |
  |---|---|
  | `jobs-portrait.png` | Cover (supplied) |
  | `reed-college.jpg` | 01 Rebellion |
  | `bohemian.jpg` | 01 Rebellion |
  | `meditation.jpg` | 02 Zen |
  | `think-different-posters.jpg` | 03 Think Different (supplied) |
  | `apple-ii.jpg` | 05 Simplicity |
  | `bauhaus.jpg` | 05 Simplicity |

- **Image credits:** edit the `data-credit` (and `data-title`) attribute on each `<figure>`. Figure numbers and the Image Credits list in Works Cited are generated from these automatically.
- **Headline line breaks:** use `<br>` inside any element marked `data-split`. Each line animates in separately.
- **Colours, fonts and spacing:** change the variables in `:root` at the top of `style.css`.

## Before submitting

- Replace `[Your name]` in the hero and footer.
- Add page numbers to the in-text citations (search for `quoted in Isaacson`).
- Check the Works Cited editions and publishers against your copies.

## Fonts

- Switzer (Fontshare): headlines and body text.
- Spline Sans Mono (Google Fonts): labels.
