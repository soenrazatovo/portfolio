# Portfolio

## GitHub Pages deployment

The site is built locally and published to the `docs/` directory on the `main`
branch. No GitHub Actions workflow is required.

1. Install the project dependencies with `npm install`.
2. Run `npm run deploy` from the `main` branch. The predeploy script builds the
   site, then `gh-pages` pushes the output to `main/docs`.
3. In the GitHub repository, open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select **main** as the branch and **/docs** as the folder, then click
   **Save**.

The configured Vite base path is `/portfolio/`, matching this repository's
GitHub Pages project-site URL.