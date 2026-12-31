# What you still have to do to submit

Everything that can be built is built, and everything that does not need your accounts is done: the app is hosted, the source is on GitHub, the demo video is cut. What is left is the Drive folder and the email, about fifteen minutes.

**The short version:** put the five items in one Drive folder, share it, and email the link to discovertalent.team@gmail.com by **11:59 PM IST on Saturday 2 January 2027**. Watch the demo once first, and read the AI notes line about how it was made.

---

## 1. The app is already hosted

**Live app link:** https://repwise-sujan.netlify.app/

It is deployed on Netlify under your own account (`sujankumarreddy824@gmail.com`, "Sujan Kumar Reddy's team", Free plan), production visibility set to Public, and the whole flow was clicked through from that URL at phone width: onboarding, today's rep, timer, done, squad, plan, you. It also loads with no login in a fresh private window.

To redeploy later: open `https://app.netlify.com/projects/repwise-sujan` and drop a new `index.html` or `repwise-app.zip` on the page. To rename it again: Settings → Project details → Change project name (a rename changes the address, so update the link everywhere if you do).

**If you would rather host it yourself on GitHub Pages** (not needed, the Netlify link works): create a public repo, upload `index.html` from `repwise-app.zip`, Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save. The link is `https://<your-username>.github.io/<repo>/`.

## 2. The source is on GitHub

**Repo:** https://github.com/sujan7989/repwise — public, with the README a judge reads, the full `src/`, `docs/`, `tools/` and `dist-single/`.

Nothing to do here unless you want to change something. If you do, edit on GitHub or clone it and push; the folder is the same as `repwise-source.zip`.

1. Create a public repo called `repwise` at `https://github.com/new` (owner `sujan7989`, Public, no README — you are pushing one).
2. Unzip `repwise-source.zip`, then in that folder:

```
git init
git add .
git commit -m "Repwise: one rep a day, one shared line"
git branch -M main
git remote add origin https://github.com/sujan7989/repwise.git
git push -u origin main
```

3. Do **not** upload `node_modules`. The zip already excludes it.
4. Open `https://github.com/sujan7989/repwise` in a logged-out window and check the README renders with the live app link at the top. That link goes in the submission folder.

The README is the one a judge reads. It explains how to run it, how it is built, and what it does not do yet.

## 3. Record the demo (20 minutes, most of it retakes)

Follow `demo-script.md`. Three minutes maximum. Phone screen recording with your voice is enough — do not over-produce it. Upload the video to Drive, or to YouTube as unlisted, and keep the link.

## 4. Build the Drive folder and send it (10 minutes)

1. In Google Drive, create a folder named **Akkisetty Sujan Kumar Reddy**.
2. Put these five things in it:
   - `Repwise-one-page-note.pdf` — your user, main decisions, next improvements
   - `Repwise-AI-notes.pdf` — tools, key prompts, what the AI got wrong
   - `repwise-source.zip` — the code and the README
   - the demo video (or a text file with the video link)
   - a short text file with the **live app link** and the **GitHub link** (or put the links in a Google Doc)
3. Right-click the folder → Share → **Anyone with the link** → **Viewer**.
4. Copy the link. Open it in a private window to check a stranger can see it.
5. Email **discovertalent.team@gmail.com** with the subject:

   `AI Product Intern Round 2 – Akkisetty Sujan Kumar Reddy`

   and the folder link in the body. One or two lines is enough.

## Check before you send

- [ ] The app link opens in a private window, on a phone, with no login.
- [ ] Every link in the folder opens for someone who is not you.
- [ ] No passwords, API keys or `.env` files anywhere in the zip.
- [ ] No real person's personal data in the app, the video or the notes. The persona "Ravi" in the one-page note is made up — keep it that way.
- [ ] No medical, weight-loss or nutrition claims anywhere.
- [ ] Borrowed code credited (React, Vite, Manrope — the README does this).
- [ ] **The "What I did myself" section of the AI notes is true for you.** Read it. If you did not do one of those four things, delete that line or do it. Judges ask about this.
- [ ] You have watched your own demo back once, all the way through.

## If a judge asks you to change something live

Open `src/coach.js` and change the step-up rule from `base + 5` to `base + 2`, or the cap from `Math.min(30, ...)` to `Math.min(20, ...)`. Rebuild with `npm run build`. That is the safest live change: one line, and it is the rule the Plan screen quotes.

## Reading order, if you only have 15 minutes

1. `demo-script.md` — what you will say.
2. `Repwise-explainer.pdf` — why each screen exists, and the answers to the obvious questions.
3. `Repwise-one-page-note.pdf` — the written argument, if they ask for it.

The app itself is small enough to skim: `src/coach.js` (the five rules) and `src/screens/Today.jsx` (the one screen that matters) are the two files to open.
