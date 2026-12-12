# Photo slots

Drop the photos in this folder with these exact names (lowercase, `.jpg`), then run
`python3 make-manifest.py` from the folder above `v2/` so the page knows which files exist.
(Or set `window.AMR_PHOTOS = null;` in `photos.js` and the page will simply try every slot.)

The site already looks complete without them: place photos from `img/places/` (credits in the footer and in
`places/CREDITS.json`) stand in. A real photo of Amr simply takes over its spot:
`hero.jpg` covers the whole hero background, `portrait.jpg` replaces the Alexandria photo in the story,
`chevening.jpg`, `ucl-graduation.jpg`, `imf.jpg` and `cop27.jpg` replace the place photo on their honor cards,
and `empower-*.jpg` replace the Bibliotheca photo beside Empower Hub. Empty gallery slots stay hidden.
Photos are cropped to fill their frame (`object-fit: cover`), so keep faces away from the edges.
Around 1600 px on the long side is plenty. `from-ahmed.jpg` is Ahmed's own photo for the last section; keep it.

| File | What fits | Shape |
|---|---|---|
| `hero.jpg` | The best photo of Amr: on stage or a strong wide portrait. Fills the whole hero, text sits over the lower half. | Landscape for desktop; face in the upper middle so the phone crop works |
| `portrait.jpg` | Calm close portrait for the story section | Portrait, 4:5 |
| `chevening.jpg` | With the Chevening logo, certificate or at a Chevening event | Landscape, 16:10 |
| `ucl-graduation.jpg` | Graduation day at UCL, gown and cap (used in Honors and in the Chevening diary) | Landscape, 16:10 |
| `imf.jpg` | At the IMF in Washington | Landscape, 16:10 |
| `cop27.jpg` | At COP27 in Sharm El Sheikh | Landscape, 16:10 |
| `ted.jpg` | On the TED or TEDx stage, wide shot | Landscape, 16:10 |
| `podcast.jpg` | Recording the podcast "تعليم وتمكين" | Landscape, 16:10 |
| `empower-1.jpg` to `empower-4.jpg` | Empower Hub programs, students, team | Landscape, 4:3 |
| `honor-1.jpg` to `honor-6.jpg` | Plaques, shields, certificates, award moments | Portrait, 4:5 |
| `stage-1.jpg` to `stage-8.jpg` | Talks, panels, events | Landscape, 4:3 |
| `travel-1.jpg` to `travel-8.jpg` | Travel shots: London, New York, Washington, UAE, Spain, Italy, Denmark, Morocco | Landscape, 4:3 |

Total: 34 slots. None is required.
