# Caitlin’s online editor

Open https://ceramicsbycaitlin.com/admin/ and choose **Open the editor**. The editing service is Pages CMS, https://app.pagescms.org/.

## One-time activation by the repository owner

1. Add Caitlin’s GitHub account as a collaborator with write access to `apantazi/ceramicsbycaitlin`. She must accept the invitation.
2. Sign in at https://app.pagescms.org/ with the GitHub account that owns the repository.
3. Follow its GitHub App installation flow. Choose **Only select repositories** and select **ceramicsbycaitlin**. Review the requested permissions before installing.
4. Open the repository in Pages CMS and use its **main** branch. The `.pages.yml` configuration supplies the editing forms.
5. Caitlin signs in using her own GitHub account and chooses the repository. She does not need your password, a personal access token, Node, Git commands, or the local project files.

The repository owner must complete the GitHub App authorization. Publishing the configuration alone does not activate sign-in. Until that step and Caitlin’s own login are tested, remote editing remains unverified.

Official setup reference: https://pagescms.org/docs/quick-start/.

## Editing a pot

Open **Pottery catalog**, expand a pot by its name, and edit its fields. To add a pot, add an item under **Pottery**. Its ID is generated automatically.

Under **Photos and descriptions**, choose or upload a photo and describe that specific view. Put the cover photo first. Upload JPG, JPEG, PNG, or WebP images; convert HEIC originals before uploading. The editor does not claim to convert HEIC or automatically compress uploads. Keep a copy of your full-resolution originals.

Use **Show on website** to control whether a pot appears in the gallery. Hidden pottery and uploaded files are still in the GitHub repository; this is visibility control, not private storage.

Fill in only known measurements, prices, availability, and care information. Leave unknown values empty.

**Saving to main starts publication.** GitHub Actions checks the catalog and builds the site. Wait for the publishing workflow to finish, then refresh the public website. A failed check leaves the previous published version in place.

## Home page and contact

Open **Home page & contact** to choose the main photo, update its accessibility description, or change the public contact email. The email appears in the contact section and footer.

## Access and recovery

GitHub and Pages CMS handle sign-in and authorization. The public `/admin/` page is only a link and instructions. It contains no editor password, token, or write API. The original `/admin.html` local editor and local `/api/catalog` save endpoint are excluded from publication.

Removing someone’s repository access removes their direct GitHub write permission. Review the GitHub App installation and any separate Pages CMS invitations when changing access. No email-based Pages CMS collaborator invitations are configured by this project.

Changes are recorded in GitHub history. To reverse an accidental publication, ask the site maintainer to revert the relevant content commit and wait for the publishing workflow.

## Maintainer notes

`catalog.json` stores each photo as `{ "src": "/images/file.jpg", "alt": "Description of this view" }` in a pot’s `photos` list. `scripts/site-data.js` converts this to the existing gallery’s `images` and `imageAlts` format at build time. It also accepts the previous catalog format so the optional local editor remains compatible. `site.json` controls the main photo and public email; `index.html` is rendered as a template by the build and local server.

Run `node --test scripts/site-data.test.js` and `npm run build` after changing content handling. The server remains bound to 127.0.0.1. Run `npm start` to use the optional local editor at http://localhost:5173/admin.html; local Save writes files and still requires a Git commit and push to publish.

New categories need to be added to both `catalog.json` and the category dropdown in `.pages.yml`.
