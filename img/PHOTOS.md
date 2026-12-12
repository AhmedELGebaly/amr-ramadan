# Photo slots

Drop the photos in this folder with these exact names (lowercase, `.jpg`), then run
`python3 make-manifest.py` from the folder above `v2/` so the page knows which files exist.
(Or set `window.AMR_PHOTOS = null;` in `photos.js` and the page will simply try every slot.)

Any slot left empty disappears cleanly: gallery tiles hide, cards become text only,
and the hero, podcast and stage frames keep their designed green fallback.
Photos are cropped to fill their frame (`object-fit: cover`), so keep faces away from the edges.
Around 1600 px on the long side is plenty.

| File | What fits | Shape |
|---|---|---|
| `hero.jpg` | The best photo of Amr: strong portrait or on stage. Top of the page. | Portrait, about 4:5 |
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
