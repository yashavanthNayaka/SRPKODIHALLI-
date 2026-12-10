# Shree Kshetra Kodihally — V4.0: Publishing guide

This is a plain HTML + CSS + JavaScript website. There is no server, no database, no Supabase, no PHP and nothing to pay for.

**How updates reach your visitors**

1. You tap the creator name 5 times and log in as admin.
2. You edit content on the real website page (events, temples, galleries, nearby places…).
3. You press **Publish**. The site first saves a backup of the old data, then saves your changes to your **GitHub repository** in one step.
4. Your free host (GitHub Pages) redeploys from GitHub automatically.
5. The admin panel then checks the real website and only says **“✅ Published and live”** when the live site is actually serving your update. If that is not confirmed, it says so.

## 1. Files in this package

| Path | What it is |
|---|---|
| `index.html` | The page (same design as your V3.17 / preview) |
| `assets/style.css` | Your original styles, unchanged and in the same order |
| `assets/v4.css` | Only the new V4.0 additions |
| `assets/app.js` | Public site (loads `data/site.json`) |
| `assets/admin.js` | Admin panel (loaded only after the 5-tap login) |
| `data/site.json` | All editable content (events, temples, places, galleries…) |
| `media/site/` | Your temple photos and devotional song (now normal files, not embedded) |
| `media/uploads/` | Photos and videos you upload through the admin panel |
| `backups/` | Automatic backup before every publish |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

## 2. One-time setup (about 10 minutes)

### A. Put the files in GitHub (keeps your URL)

**If your site is already on GitHub Pages:** open your repository, choose **Add file → Upload files**, drag in **everything inside this folder** (including the hidden `.nojekyll`), and press **Commit changes**. Your web address stays the same.

Then go to **Settings → Pages** and check: *Source = Deploy from a branch*, *Branch = main*, *Folder = / (root)*.

**If your site is on another free host (Netlify, Cloudflare Pages, Vercel):** create a free GitHub repository, upload the files as above, and connect the host to that repository (no build command, publish directory = the repository root). To keep your existing URL, keep using the same host project and point it at this repository. The admin panel works the same, because it only needs the GitHub repository and the website address.

### B. Create the admin key (a “fine-grained token”)

1. GitHub → your profile picture → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
2. **Repository access:** *Only select repositories* → choose your website repository (just this one).
3. **Permissions → Repository permissions → Contents: Read and write.** Nothing else is needed.
4. Choose an expiry (up to 1 year; set a reminder to renew it) and **Generate token**. Copy it (it starts with `github_pat_`).

### C. First admin login (once on each phone or computer)

1. Open your website. Tap **Yashavanth Nayaka** in the footer **5 times quickly**.
2. Enter the repository owner, repository name, branch (`main`) and the token.
3. Choose an **admin passcode (8+ characters)**. The token is encrypted with this passcode and stored only in that browser. Next time you only type the passcode. Wrong attempts are slowed down automatically.
4. Open **Publish & Backup** and set the **Kodihally temple coordinates** once (long-press the temple in Google Maps and copy the two numbers). All “Nearby” distances are calculated from this point.

## 3. Everyday use

- **📅 Events** — festival / pooja / event with date, time, Kannada + English text, photos and videos. Past events disappear from the public page automatically.
- **📢 Announcements** — festival announcements, pooja information, notices (optional “show until” date).
- **🖼️ Galleries** — Photo, Video, Festival, Temple Decoration, Daily Darshan, Weekly Pooja Darshan. Upload, edit titles, delete.
- **🛕 Temples** — name, location, history, description, photos, videos, map link. Edit and delete at any time.
- **📍 Nearby Places** — paste a full Google Maps link (or `lat, lng`) and the distance from Kodihally is calculated automatically. The page shows *View location* and *Navigate* buttons. It starts empty.
- **🎉 Jatra** and **🎞️ Slideshow & Music** — edit the Jatra items, slideshow photos and the devotional song.

Type the Kannada text and the English title fills in automatically. The English description is translated automatically when you are online. You can always correct the English text by hand.

Changes appear on the page immediately **for you** as a preview. Visitors see them after you press **🚀 Publish** and the panel shows **✅ Live**. Do not close the page before publishing. Unpublished edits are lost if you do.

## 4. Backups and restore

- Every publish first copies the old `data/site.json` to `backups/site-YYYYMMDD-HHMMSS.json` (the newest 40 are kept).
- GitHub also keeps the full history of every change.
- **Publish & Backup → Backups** lists backups. **Restore into editor** loads one, and nothing changes publicly until you press Publish.
- **Download current data (JSON)** saves a copy to your device.
- Uploaded photos and videos are never deleted automatically. This keeps old backups working.

## 5. Limits you should know

- **Videos:** direct upload up to 30 MB. For longer videos, upload to YouTube and paste the link. They play inside the site.
- **Photos** are resized to about 1600 px on upload (typically 100–400 KB), so the site stays fast on mobile data.
- GitHub works best when a repository stays under about 1 GB. A few hundred photos is fine.
- **Distance** is the straight-line distance, not road distance. The *Navigate* button opens Google Maps for the real route. Short links (`maps.app.goo.gl/…`) cannot be read by a website; open the link and copy the full address, or copy the two coordinate numbers.
- **Likes** on the video viewer are remembered per device only. A site without a server cannot share a like count between visitors.
- If two people publish at the same time, the second publish is stopped with a message instead of overwriting the first.

## 6. Troubleshooting

| Message | What to do |
|---|---|
| “GitHub rejected the token” | The token is wrong or expired. Create a new one (step B). |
| “Repository or branch not found” | Check the owner/repo spelling. The token must include this repository. |
| “cannot write to it” | The token needs **Contents: Read and write**. |
| “data/site.json was not found” | Upload all V4.0 files to the repository first (step A). |
| “Saved to GitHub, but not confirmed live” | Hosting is still rebuilding. In GitHub open **Actions** (pages build) and wait for the green tick, then press **Check again**. Hard refresh the website. |
| Site looks empty when opened from a file on your computer | Opening `index.html` directly cannot load data. Use the real website URL. |

## 7. Security notes

- There is no password inside the website's code. The real lock is the GitHub token. Without it nobody can change the site, even if they find the 5-tap login.
- The token is limited to this one repository and encrypted in your browser.
- The admin code is not even loaded for normal visitors.
- To revoke access (lost phone), delete the token in GitHub → Settings → Developer settings.
- To log out on a device: **Publish & Backup → Forget this device**.
