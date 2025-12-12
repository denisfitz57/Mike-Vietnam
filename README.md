# Mike Fitzpatrick — Vietnam Remembrances (Static Site)

This is a **static, no-build** website intended for **GitHub Pages**.

## What’s inside
- `index.html` renders `content/mike-in-vietnam.md` at runtime (Markdown → HTML).
- `images/` contains the hero image and combined clipping images.
- Fine-grained commenting is enabled via **Hypothes.is** (inline annotations on highlighted text).

## Deploy to GitHub Pages
1. Create a new GitHub repo (e.g., `mike-vietnam`).
2. Copy everything in this folder into the repo root and push.
3. In GitHub: **Settings → Pages**
   - Source: **Deploy from a branch**
   - Branch: `main` (root)
4. Visit the Pages URL GitHub shows you.

## Optional: private annotations
If you want comments limited to family/friends:
1. Create a Hypothes.is account.
2. Create a **private group** in Hypothes.is.
3. Edit `index.html` and set `group: 'YOUR_GROUP_ID'` in `window.hypothesisConfig`.

## Notes
- Hypothes.is requires visitors to sign in to comment.
- Paragraph permalinks (`¶`) make it easy to share a specific spot in the narrative.
