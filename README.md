# Aether website — Vercel deployment

This folder is a complete static site. It needs no package manager, framework,
or build command.

## Recommended deployment (GitHub Release download)

The current installer is approximately 150 MB. A normal GitHub repository
rejects individual files larger than 100 MiB, and Vercel Hobby static uploads
are also limited to 100 MB. For this build, host the installer as a GitHub
Release asset and host only the website on Vercel.

1. Create your website repository on GitHub.
2. Upload the **contents** of this `deployment` folder to the repository.
3. Create a release in GitHub (for example, tag `v1.1.1`).
4. Attach `AetherSetup.exe` from `installer/Output/AetherSetup.exe` to the release.
5. Copy the release asset URL.
6. Open `site-config.js` and replace `downloadUrl` with that URL.
7. Import the repository in Vercel and deploy with **Framework Preset: Other**.
   Leave Build Command and Output Directory empty.

Example download URL:

```text
https://github.com/YOUR-NAME/YOUR-REPO/releases/download/v1.1.1/AetherSetup.exe
```

## Same-folder download (supported for a smaller future installer)

The default configuration uses `./AetherSetup.exe`. If a future installer is
below your GitHub and Vercel limits, place it beside `index.html` and leave
`site-config.js` unchanged.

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

The current website is configured for Aether 1.1.1 with SHA-256:

```text
AD8B1A4A0FECAAFD017758D7EBEF4DEE69AB06124F2421751AF79A7AD23986F6
```

## File map

- `index.html` — content and semantic structure
- `styles.css` — responsive Aether design system
- `site-config.js` — version, download URL, fingerprint, and contact details
- `site.js` — download configuration, hash copying, and subtle page motion
- `vercel.json` — security and download response headers
- `assets/` — Aether logo and social preview artwork
- `PRIVACY_POLICY_AND_TERMS.txt` — installer privacy notice and terms

