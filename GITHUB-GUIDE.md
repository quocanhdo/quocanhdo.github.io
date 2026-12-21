# GitHub walkthrough

## 1. Store this website

1. Sign in at https://github.com/ using your existing account.
2. Choose **+ → New repository**. A repository is the website’s project folder.
3. Name it `personal-website` and add a short description.
4. Select **Private** to store it privately. You can choose public visibility if you want everyone to see the files, or if you decide to use free GitHub Pages hosting.
5. Leave the automatic README, licence, and .gitignore options off: these files are already prepared in this folder.
6. Create the repository.
7. Use **uploading an existing file** on the empty repository page, or **Add file → Upload files**.
8. Drag the contents of this `GitHub Website` folder into the upload area. Include `assets` and `files` as folders, along with all the top-level files. The website’s `index.html` must end up at the repository’s top level.
9. Use the commit message **Save complete personal website** and click **Commit changes**. A commit is a saved version.

Keep this local folder as your computer’s copy. If you edit on GitHub, download the updated repository before making a separate local edit, so the two copies stay consistent. GitHub Desktop can automate keeping copies in sync when you are ready.

## 2. Make a small edit on GitHub

1. Open your repository and select the file you want to edit, for example `travels.html`.
2. Click the pencil button (**Edit this file**).
3. Change the relevant text. Preserve the surrounding HTML tags and links.
4. Review the changes, then select **Commit changes**.
5. Enter a short description, such as **Update December travel dates**, and save.
6. Use **History** on that file to see earlier versions.

To update a PDF, use **Add file → Upload files** from the `files` folder and upload the replacement with the same filename. Commit the replacement. Keeping the same filename preserves existing links.

## 3. Optionally publish with GitHub Pages

Storing the files and publishing a browsable website are separate actions. Publishing is optional.

GitHub Free supports Pages for public repositories. Once you decide to publish:

1. Use a public repository. For a personal home-page address, a repository named `YOUR-USERNAME.github.io` publishes at `https://YOUR-USERNAME.github.io/`. A repository named `personal-website` publishes at `https://YOUR-USERNAME.github.io/personal-website/`.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch **main**, folder **/(root)**, and **Save**.
5. Wait for the deployment to finish. GitHub says this may take up to 10 minutes.
6. Return to **Settings → Pages** and click **Visit site**.

The existing relative links work under either address. `.nojekyll` keeps GitHub from processing the HTML as a Jekyll project.

After Pages is enabled, later commits to `main` automatically update the live site. Your Google Site can link to that address.

## Official guides

- https://docs.github.com/en/repositories/creating-and-managing-repositories/quickstart-for-repositories
- https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository
- https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
