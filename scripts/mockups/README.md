# Device mockups

Screenshots a site at different device sizes and puts the screenshots into device
frames. The frames are drawn in HTML and CSS in `devices.mjs`, so all mockups look
the same. Needs Chrome installed. If the script does not find it, set `CHROME_PATH`.

```bash
npm run mockups                   # list the names
npm run mockups -- vietland-v2    # build one
npm run mockups -- --all          # build all
```

## Add a mockup

Add an entry to `mockups.config.mjs`:

```js
"my-project": {
  url: "https://example.com/",
  layout: "laptop-phone",
  out: "public/images/work/my-project/devices-mockup.webp",
},
```

| Option        | What it does                                                                        |
| ------------- | ----------------------------------------------------------------------------------- |
| `url`         | Page to screenshot                                                                  |
| `layout`      | `all` (monitor, laptop, tablet, phone), `laptop-phone`, `laptop` or `phones`        |
| `out`         | Where to save the WebP                                                              |
| `paths`       | A different page for one screen, e.g. `{ phone: "/guides/" }`                       |
| `images`      | Ready pictures instead of a URL, e.g. `{ phone1: "a.png" }`, for apps and games     |
| `hide`        | CSS selectors to hide, e.g. a cookie banner                                         |
| `replaceText` | `[[/pattern/g, "text"]]`, for private details. Fails if the pattern is not found    |
| `cropRight`   | Pixels to cut from the right, e.g. `{ laptop: 17 }`, when a page leaves a gap there |
| `storage`     | Saved settings to open the page with, e.g. `{ lang: "en" }` (localStorage)          |
| `settle`      | Wait before the screenshot in ms, 3500 by default                                   |

Screen names are `monitor`, `laptop`, `tablet` and `phone`, and `phone1` to
`phone3` in the `phones` layout. Pictures in `images` should have the proportions
of the `viewports` in `devices.mjs`.
