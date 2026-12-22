# André Rugere — portfolio

This English-language site is ready to serve over static HTTP. The public folder is `docs/`. All fonts, illustrations and scripts are local. There is no API, MCP server or required package installation.

## GitHub Pages

1. Extract the archive at the root of the `andrerugere.github.io` repository. Keep the hidden `docs/.nojekyll` file. Commit the files on `main`.
2. In Settings → Pages → Build and deployment, choose **Deploy from a branch**, then **main** and **/docs**. Save.
3. After deployment, check `https://andrerugere.github.io/`, `/agent/`, `/robots.txt` and `/sitemap.xml`. The domain appears in `build.cjs` and `verify.cjs`. Update both if it changes.

See [GitHub's publishing source guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Edit and preview

Edit the English profile, employers, nested projects and skills in `docs/projects.js`. Keep stable, unique IDs for direct project links. Edit `template.html` for the layout, `docs/styles.css` for presentation, and replace `docs/resume.pdf` separately when the résumé changes. Rebuild with a recent Node.js release and commit the updated public files.

```sh
node build.cjs
node verify.cjs
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Open [the local site](http://127.0.0.1:8000/) and [the agent view](http://127.0.0.1:8000/agent/). The build also produces `Andre-Rugere.html` outside the public directory as a portable, offline preview. Its Agent View uses `#agent` and `#agent-json`.

## Public data

- The portfolio includes ProfilePage and Person JSON-LD. Each project has a link to its employer section and project details.
- `/agent/` contains the full Markdown profile in HTML. JavaScript adds format switching, copy and download. Direct requests to `/profile.md` and `/profile.json` return static exports.
- `/llms.txt` links the resources. `/sitemap.xml` lists the two HTML pages and the PDF. `/robots.txt` allows all crawlers, including training crawlers. All contact details in these files are public. Review them before publishing.
- Crawlers choose whether to consult these files or index the site. There is no agent authentication.

## Otter

The pixel-art renderer lives in `docs/otter.js`. Tap or click the otter to spin. The speech bubble stays visible and changes its text every five seconds. Click it to dismiss the jokes until the next spin. Escape also dismisses them when a project is not open. Reduced motion keeps the first line static on load and substitutes a wave for the spin.

Edit the English lines and interval in `docs/quips.js`. Keep lines short enough to fit two lines at 320 px. To use the previous otter, copy `extras/otter-classic.js` over `docs/otter.js` and update the accessible label and title in `template.html`. Rebuild after changes.
