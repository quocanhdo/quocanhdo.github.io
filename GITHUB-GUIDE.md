# GitHub walkthrough

## Your website and repository

- Public website: [quocanhdo.github.io](https://quocanhdo.github.io/).
- Repository: [quocanhdo/quocanhdo.github.io](https://github.com/quocanhdo/quocanhdo.github.io).
- Publishing source: branch **main**, folder **/(root)**, with HTTPS enforced.

A repository is the website’s project folder. A commit is a saved version. This repository is public, so its files and history can be viewed by anyone.

## Make a small edit on GitHub

1. Sign in to GitHub and open the repository above.
2. Select the file you want to edit, for example `travels.html`. The six website pages are `index.html`, `research.html`, `teaching.html`, `advising.html`, `travels.html`, and `cv.html`. Research funding is on `cv.html`.
3. Click the pencil button (**Edit this file**).
4. Change the relevant text. Preserve the surrounding HTML tags and links.
5. Review the changes, then select **Commit changes**.
6. Enter a short description, such as **Update travel dates**, and commit to **main**.
7. GitHub Pages automatically builds and deploys the updated website. Check the **Actions** tab for **pages build and deployment**, then refresh the public website once it succeeds.

Use **History** on a file to see earlier versions. To update a PDF, open the `files` folder, use **Add file → Upload files**, and upload the replacement with the same filename. Commit the replacement. Keeping the filename preserves existing links.

## Keep your local copy in sync

Keep the local `GitHub Website` folder as your computer’s copy. If you edit on GitHub, download the updated repository before making a separate local edit, so the two copies stay consistent. GitHub Desktop can automate keeping copies in sync when you are ready.

The HTML files are the displayed website. Editing a supporting JSON file alone does not update a page. The `index.html` file, `assets` and `files` folders must remain at the repository’s top level. `.nojekyll` keeps GitHub from processing the HTML as a Jekyll project.

For local preview, run `python3 -m http.server 8765` in this folder and open [localhost:8765](http://localhost:8765/).

## Check publishing settings

Open **Settings → Pages**. Under **Build and deployment**, the source should remain **Deploy from a branch**, branch **main**, folder **/(root)**. The repository name `quocanhdo.github.io` gives the website its address. Your Google Site can link to this address.

## Official guides

- [Editing files](https://docs.github.com/en/repositories/working-with-files/managing-files/editing-files)
- [Adding files](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository)
- [Configuring a publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
