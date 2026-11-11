# Hex Wizards — SEO & AI Search setup

## Confirmed GitHub Pages address

The existing public repository found for the site is:
`hexwizardsteam-creator/hexwizardsteam-creator.github.io`

Its intended GitHub Pages user-site address is:
`https://hexwizardsteam-creator.github.io/`

The repository `hexwizardsteam-creator/hexwizards.github.io` is a different repository. Because it is not named after the account owner, it would be a project site under a path, not the root address. Do not use `https://hexwizards.github.io/` unless a separate GitHub account/organization named `hexwizards` owns and publishes that site.

## Files in this package

- `seo-head-el.html`: replace the existing placeholder SEO/Open Graph tags in the root `index.html` head with this block. Keep the existing stylesheet, font and favicon links.
- `robots.txt`: publish at the repository root.
- `sitemap.xml`: publish at the repository root.
- `llms.txt`: publish at the repository root. It is optional and experimental; it does not guarantee indexing by AI systems.
- `en/index.html`: publish as `en/index.html` to provide an English landing page.

## Exact installation steps

1. Open the repository `hexwizardsteam-creator/hexwizardsteam-creator.github.io`.
2. In the root `index.html`, change `<html lang="en">` to `<html lang="el">`. The current page content is Greek.
3. Replace the old `<title>`, placeholder `og:description`, relative `og:image`, `og:url` and old theme-color tags with the contents of `seo-head-el.html`. Do not add a second copy of the stylesheet, font or favicon links.
4. Add an English-language link to the Greek navigation, for example:
   `<a href="/en/">English</a>`
5. Upload `robots.txt`, `sitemap.xml` and `llms.txt` to the repository root.
6. Upload `en/index.html` into a new `en` folder.
7. In GitHub, open Settings → Pages and verify that deployment is enabled from the intended branch (usually `main`, root folder).
8. After deployment, test:
   - https://hexwizardsteam-creator.github.io/
   - https://hexwizardsteam-creator.github.io/en/
   - https://hexwizardsteam-creator.github.io/robots.txt
   - https://hexwizardsteam-creator.github.io/sitemap.xml
   - https://hexwizardsteam-creator.github.io/llms.txt

## Important accuracy notes

- Hex Wizards is a SCHOOL STUDENT robotics team. Its members are school students.
- Volunteer university students are the coaches/mentors.
- The team is based at the University of Crete; do not describe it as a university student team or imply that the university owns/operates it.
- The sitemap includes only the two actual HTML pages. The sections such as `#team` and `#impact` are anchors on the same page, not separate pages.
- If you later create separate `/team/`, `/mission/`, `/outreach/` and `/supporters/` pages, add their full canonical URLs to `sitemap.xml` and give each page its own title, description and canonical URL.
- The social preview currently uses the existing `images/hexwizards_logo2.png` asset. A dedicated 1200×630 `og-image.png` would usually make a better share card; update the `og:image` and `twitter:image` URLs if you add one.
- Open Graph tags can help Facebook, Messenger, WhatsApp, Viber and other link-preview systems, but Instagram DMs do not consistently show website preview cards.
- `OAI-SearchBot` is allowed in `robots.txt` for ChatGPT Search discovery. `GPTBot` is also allowed in this package; that is a separate crawler setting and can be removed if you do not want that crawler to access the site.
- Robots rules do not force crawling or guarantee search placement. Submit the sitemap in Google Search Console and Bing Webmaster Tools after deployment.
- The English page is an English summary based on the information currently present in the Greek home page. Review it and expand it as the team publishes more verified English content.

This guide and the SEO tags and other similar are generated with OpenAI(ChatGPT) ( "δυστυχως δεν τα γνωριαζα πως λειτουργουν ουτε πως γραφονται ,κτλ ,αλλα ηξερα πως υπαρχουν!"Πανταζης!)