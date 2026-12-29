# Dental clinic site

A static site for GitHub Pages. No server, database or monthly fee.

| File | What it does |
| --- | --- |
| `index.html`, `styles.css`, `site.js` | The public page |
| `content.js` | All the text: clinic details, services, hours, team |
| `admin.html` | The edit screen for the admin |

## Put it online

1. On GitHub, create a new **public** repository, for example `dental-clinic`.
2. Choose **Add file > Upload files**, drag in every file from the unzipped folder, and commit.
3. Go to **Settings > Pages**. Under **Branch**, pick `main` and `/ (root)`, then save.
4. After a minute or two the site is at `https://YOUR-USERNAME.github.io/dental-clinic/`.

## Set up the admin

The admin needs a GitHub account that can edit this repository, and an access key.

1. In the GitHub account that owns the repository, go to **Settings > Developer settings > Personal access tokens > Fine-grained tokens** and generate a new token.
2. Under **Repository access**, select only this repository.
3. Under **Permissions**, set **Contents** to **Read and write**. Leave everything else alone.
4. Set an expiry date and copy the key into a password manager.
5. Open `admin.html` on the site, sign in with the key, edit, and select **Publish changes**.

Anyone can open the admin page, but nobody can publish without a key. Treat the key like a password: never put it in a file in this repository. If it leaks, delete it on the same GitHub page.

## Before you go public

- Replace all the sample text, including the phone number, email and address.
- Delete the `noindex` line near the top of `index.html` so search engines can list the site.
- Optional: buy a domain and add it under **Settings > Pages > Custom domain**.

Until then the site is hard to stumble on, but not private: the repository and page are visible to anyone who finds them.

Do not collect patient health information through this site. It has no secure place to store it.
