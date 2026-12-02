# Aether website — Vercel deployment

This folder is a complete static site. It needs no package manager, framework,
or build command.

## Recommended deployment (direct Vercel download)

The optimized installer is 89.72 MB (85.57 MiB), so it fits under GitHub's
100 MiB command-line limit and Vercel Hobby's 100 MB static-source limit.
`site-config.js` already points to `./AetherSetup.exe`, so visitors download
the installer directly from the deployed site instead of being redirected to
GitHub Releases.

1. Create your website repository on GitHub.
2. Upload the **contents** of this `deployment` folder to the repository.
3. Because GitHub's browser uploader accepts only 25 MiB per file, add the
   repository with GitHub Desktop or the Git command line instead of dragging
   `AetherSetup.exe` into the website.
4. Import the repository in Vercel and deploy with **Framework Preset: Other**.
   Leave Build Command and Output Directory empty.

Example Git commands after creating an empty GitHub repository:

```powershell
git init
git add .
git commit -m "Deploy Aether website"
git branch -M main
git remote add origin https://github.com/YOUR-NAME/YOUR-REPO.git
git push -u origin main
```

## Optional GitHub Release mirror

If you prefer to keep the installer out of the website repository, upload it
as a GitHub Release asset and replace `downloadUrl` in `site-config.js` with
the release asset URL. This is optional; the direct Vercel configuration is
recommended for the current optimized build.

## Vercel root directory

- If this folder's contents are the root of the GitHub repository, leave the
  Vercel Root Directory blank.
- If you commit the whole Aether project and keep this folder named
  `deployment`, set Vercel's Root Directory to `deployment`.

## Before publishing a new Aether version

Update these fields in `site-config.js`:

- `downloadUrl`
- `version`
- `installerSize`
- `installerSha256`

Generate the fingerprint in PowerShell:

```powershell
Get-FileHash .\AetherSetup.exe -Algorithm SHA256
```

The current website is configured for Aether 1.3.0 with SHA-256:

```text
AE9FCC778488B3804EDFF9CFA4A0CA5F82BA709AD03C3E404C68801CE9EBBCFF
```

## File map

- `index.html` — content and semantic structure
- `styles.css` — responsive Aether design system
- `site-config.js` — version, download URL, fingerprint, and contact details
- `site.js` — download configuration, hash copying, and subtle page motion
- `vercel.json` — security and download response headers
- `assets/` — Aether logo and social preview artwork
- `PRIVACY_POLICY_AND_TERMS.txt` — installer privacy notice and terms
