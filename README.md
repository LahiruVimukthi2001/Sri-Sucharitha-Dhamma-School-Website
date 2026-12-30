# Sri Sucharitha Dhamma School Website
ශ්‍රී සුචරිත දහම් පාසල | මාවතගම

A one-page website in Sinhala and English.

## How to open
Unzip the folder and double-click `index.html`. No installation is needed.

## Files
| File | Purpose |
|---|---|
| `index.html` | Page text, sections and loading screen |
| `style.css` | Colours, layout, animation, mobile view |
| `script.js` | Language switch, dark mode, menu, gallery, video, form |
| `assets/` | Logo, photos, videos and placeholder images |

## Features
Sinhala/English switch, dark mode, mobile menu, photo gallery with full-screen view, loading animation.

## Add your own media (in `assets/`)
- `logo.jpg`
- `temple-1.jpg` to `temple-6.jpg`
- `temple-video.mp4` (temple section)
- `sample-temple-video.mp4` (home page)

Use these exact names. The `.svg` files are placeholders.

## Editing text
Each translated line in `index.html` has `data-si` (Sinhala) and `data-en` (English). Change both, and also the text between the tags.

## Loading screen time
In `script.js`, find `setTimeout(hideLoader, 2000)`. 2000 means 2 seconds after the page loads. `setTimeout(hideLoader, 5000)` is the maximum wait.

## Replace before publishing (sample data)
- [ ] Names of the chief monk, principal and teachers
- [ ] History years, class times, admission rules
- [ ] 2027 event dates (check Vesak and Poson against the official calendar)
- [ ] Phone, WhatsApp number and email
- [ ] Student, teacher and award figures
- [ ] Facebook page link
- [ ] Temple name: "Sudharma" differs from school name "Sucharitha". Confirm it is correct.

## Known limits
- The contact form is a demo and does not send messages.
- Videos do not play until you add the video files.
- To publish online, upload all files and the `assets` folder to a web host, keeping the same structure.

## Page sections (the `id` in `index.html`)
`home`, `intro-video`, `about`, `temple`, `classes`, `teachers`, `events`, `gallery`, `achievements`, `location`, `contact`

## Common changes
**Phone and WhatsApp:** search for `94771234567` and replace every match, then update the number shown on screen.

**Email:** search for `info@sridhammaschool.lk` and replace every match.

**Add an event:** in the `events` section, copy one whole `<article class="event">...</article>` block, paste it below and change the date and text.

**Colours:** edit the colour codes (such as `#a76c18`) in `style.css`.

## Publishing
1. Finish the checklist above.
2. Upload everything to a web host (for example Netlify or GitHub Pages).
3. Keep `index.html` in the top folder.
4. Test on a phone.

## Troubleshooting
| Problem | What to try |
|---|---|
| Old design still shows | Press Ctrl + F5 |
| Photo does not appear | Check the file name and that it is in `assets/`. Capital letters matter online. |
| Sinhala font looks different | Check the internet connection and installed fonts |
| Buttons do nothing | Keep `script.js` beside `index.html` |

## Before sharing photos
Get permission from parents before publishing photos of children.