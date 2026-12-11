# Aether website — Vercel deployment

This folder is a complete static site. It needs no package manager, framework,
or build command.

## Installer download (hosted outside this repository)

Since Aether 1.6.0 the installer bundles local speech recognition with the
NVIDIA CUDA libraries, so it is 1.14 GB (1.06 GiB). That is over GitHub's
100 MiB file limit and Vercel's static-file limit, so `AetherSetup.exe` is no
longer kept in this repository. `downloadUrl` in `site-config.js` points to
the hosted installer (a GitHub Release asset, or a Google Drive direct-download
link), and the Download buttons in `index.html` use the same URL as a fallback
when JavaScript is off.

For a Google Drive file shared as "Anyone with the link", use the direct form
`https://drive.usercontent.google.com/download?id=FILE_ID&export=download&confirm=t`
so large files skip Drive's "can't scan for viruses" page.

Deploy in Vercel with **Framework Preset: Other**, leaving Build Command and
Output Directory empty.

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

The current website is configured for Aether 1.7.0 with SHA-256:

```text
59BBD4DC02803E7FD673B6BBC8F895FEDBB6583175BDB0205224D31876F339BF
```

## File map

- `index.html` — content and semantic structure
- `styles.css` — responsive Aether design system
- `site-config.js` — version, download URL, fingerprint, and contact details
- `site.js` — download configuration, hash copying, and subtle page motion
- `vercel.json` — security and download response headers
- `assets/` — Aether logo and social preview artwork
- `PRIVACY_POLICY_AND_TERMS.txt` — installer privacy notice and terms
