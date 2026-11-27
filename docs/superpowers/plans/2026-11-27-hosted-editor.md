# Hosted pottery editor implementation plan

Goal: Let Caitlin edit the pottery catalog, images, alt text, main photo, and email through GitHub sign-in, while preserving the public site and its GitHub Pages publishing workflow.

Architecture: Pages CMS reads `.pages.yml` and commits to the existing repository after GitHub authorization. A canonical `photos` list groups each image with its alt text; `scripts/site-data.js` translates it to the existing gallery format and back for the optional local editor. `site.json` provides the main image and contact email. The public `/admin/` page is a link to the hosted editor, with no local save API or credentials.

Research: Pages CMS supports nested JSON fields and image uploads, GitHub sign-in, a hosted service, and an existing Git-based deployment workflow. Official sources: https://pagescms.org/docs/quick-start/ and https://pagescms.org/docs/configuration/. GitHub Pages remains static hosting: https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages.

- [x] Verify current public admin and API URLs return 404; inspect the local save behavior.
- [x] Add the requested public email in the contact section and footer.
- [x] Define the CMS catalog, photo/alt, visibility, measurement, and home page forms in `.pages.yml`.
- [x] Implement catalog compatibility and safe home page rendering in `scripts/site-data.js`; preserve the local editor through `server.js`.
- [x] Prove that conversion preserves all 32 entries, all 84 image paths, order, and effective alt descriptions; keep regression checks for hosted edits, local saves, rejected inputs, and escaped settings.
- [x] Check desktop and mobile contact layouts and the optional local save round trip.
- [ ] Publish the email, configuration, and editor link. Verify the public site and successful GitHub Pages deployment.
- [ ] Have the repository owner review and authorize the Pages CMS GitHub App for only this repository. Caitlin must accept repository write access.
- [ ] Verify an authorized hosted edit and its publication before declaring remote editing operational.

Activation boundary: The configuration can be implemented and published without new permissions. A repository owner must authorize the new GitHub App. Do not imply that adding `.pages.yml` alone completes sign-in. No personal access tokens, OAuth secrets, or passwords belong in the repository or browser landing page.

Upload boundary: JPG/JPEG, PNG, and WebP are supported in the first version. HEIC conversion and automatic upload compression are not implemented and must not be claimed. Original photographs remain preserved.
