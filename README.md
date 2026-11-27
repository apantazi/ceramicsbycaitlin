# Ceramics by Caitlin

Online editor: https://ceramicsbycaitlin.com/admin/. It links to Pages CMS, which uses GitHub sign-in. Follow [Caitlin’s editor guide](CAITLIN-EDITOR.md) for the one-time repository authorization and editing routine.

For local work, run `npm start`. Portfolio: http://localhost:5173. Optional local editor: http://localhost:5173/admin.html.

## Optional local editing routine

1. Open the editor and choose a pot.
2. Enter height, width/diameter, capacity (including units), description, and a default photo description. Describe each photo separately below its preview.
3. Choose its category. For statement mugs, check **Drink your coffee with a purpose**.
4. Check **Show on website**, then click **Save website**. Refresh the portfolio.

Save writes `catalog.json` and `content.js` to disk. The previous catalog is retained in `catalog.json.backup`. This is not browser-only storage.

## New pottery and categories

Put new JPG, PNG, or WebP photos in `images`, click **Add a pot**, and enter image paths one per line. The first photo is the cover. HEIC originals need conversion before use on the web.

Under **Manage categories**, add future categories such as Gravy boats or Berry bowls. Planters and Dog bowls & dishes are available in the editor and portfolio. Categories with no published pieces stay hidden. Hide a pot by clearing **Show on website** and saving.

The initial 45 HEIC photographs have been converted to JPG and grouped into 12 apparent pieces. Titles and photo groupings are editable; dimensions have deliberately been left blank for Caitlin to measure. That initial batch contains three statement mugs: two Fight fascism designs and one anti-AI mug. Confirm whether these represent the two designs Caitlin described. Original files are preserved.

## Publishing

Repository: https://github.com/apantazi/ceramicsbycaitlin. Website: https://ceramicsbycaitlin.com.

Pushing changes to `main` publishes the portfolio automatically through GitHub Pages. After saving local edits, commit and push `catalog.json` and any new photos or videos. The build generates the public `content.js` from the catalog.

Run `npm run build` to create the public site in `dist`. The deployment includes the portfolio and browser-ready media, and excludes the local editor, camera originals, and review files. See `DOMAIN-SETUP.md` for the DNS records and GitHub Pages settings.

Instagram remains the contact and repeat-order route. Custom ordering is not offered on the site.

The optional local editor is a backend bound to 127.0.0.1, with same-origin writes and a backup on save. It has no public login. Do not expose this server or deploy the editor as a public backend. The online editor instead uses Pages CMS and GitHub authorization; its GitHub App must be enabled for this repository before remote saving works.

## Photo presentation and studio media

Gallery photos are grouped by collection, with up to two views per pot (four for the anti-AI mugs) and no individual captions. All remaining views are available in the enlarged viewer. Titles and dimensions are shown only in the enlarged view.

`media/originals/photos` and `media/originals/videos` contain the 35 loose originals, renamed descriptively. `media/filename-map.json` records their former filenames. `media/photos` contains browser-ready JPGs and video posters; `media/videos` contains two selected H.264 MP4 clips with audio removed. Original media is retained. Three original mug-motion MP4 files could not be decoded and are retained without being published.

For static publishing, also upload `media/photos` and `media/videos`. Do not upload the original-media directory. Contact sheets are in `review`.

HTML is saved as UTF-8, and the local server specifies UTF-8 for text responses. Always use explicit UTF-8 when editing these files programmatically.

Studio photos open in a large viewer; video cards open real MP4 videos with playback controls. Both clips are silent and user-triggered. The viewer supports previous/next buttons, arrow keys, and Escape; closing it stops playback.

## November 27, 2026 photo update

All 39 new HEIC photos (IMG_3739 through IMG_3794, including the three late-added forest bowl views) were visually reviewed and added as 20 pottery entries. The gallery now includes four planters, dog bowls and dishes, new statement and nature-inspired mugs, a pair of forest mugs, a handleless cup, and the forest bowl. Titles are descriptive; measurements, prices, availability, and care instructions remain for Caitlin to supply. Original HEIC files are preserved in the ignored originals folder.

The new public JPEGs have descriptive filenames in `images/`, a maximum edge of 1600 pixels, progressive encoding, and no EXIF location metadata. The lead photo is `images/IMG_3267.jpg`, the sage-green and blue bowl with carved hills and evergreen trees.

Each image has its own description beside its `src` in the catalog’s `photos` list. The build supplies the gallery’s `images` list and `imageAlts` map. The gallery, enlarged photo, and thumbnail button labels use that description; older entries fall back to `alt`. The enlarged image description updates when a different thumbnail is selected. The local editor exposes a description for each photo and retains the default description as a fallback. Dimensions and sales fields were not inferred from photographs.

The nature-inspired mug collection is headed **Nature, carved in clay**. The statement-mug heading and catalog titles use Caitlin’s wording: **No corporate goon makes me use AI**.

## Online editing and contact

`.pages.yml` defines the Pages CMS forms for the pottery catalog and home page/contact settings. `site.json` supplies the main photo, its alt text, and the public email. `scripts/site-data.js` validates these settings and preserves compatibility with the optional local editor. The static `/admin/` page contains only a link and instructions; it does not expose the local save API or any credentials.

The contact section and footer link to `ceramicsbycaitlinmcglade@gmail.com`. GitHub repository write access and the Pages CMS GitHub App authorization are required to enable remote editing. Adding the configuration does not by itself activate an account. See [CAITLIN-EDITOR.md](CAITLIN-EDITOR.md) for setup, photo-format limits, and publication behavior.
