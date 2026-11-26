# ಶುಭ ವಿವಾಹ — Gowthami (Poorvika) & Nandeesh Kumar H.M.

A traditional South Indian bilingual (**Kannada & English**) wedding invitation website built with **React + Vite + Tailwind CSS**. Completely static — no backend, no database, and no API keys required.

---

## Editing Wedding Details

All names, dates, times, venues, family members, Swamiji blessings, and image/PDF paths live in a single configuration file:

```
src/data/weddingData.ts
```

Static assets (family photograph and original Kannada wedding PDF) are stored inside:

```
public/assets/aistudio/
```

---

## Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Create a production static build (outputs to dist/)
npm run build
```

---

## How to Deploy to Vercel (Free & Fastest)

### Option 1: Deploy via GitHub + Vercel Dashboard (Recommended)

1. **Download / Export the project** from this workspace to your computer.
2. **Push the project to a GitHub repository**:
   ```bash
   git init
   git add .
   git commit -m "Initial wedding invitation website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git push -u origin main
   ```
3. Go to **[vercel.com](https://vercel.com)** and sign in with your GitHub account.
4. Click **Add New… → Project** and import your wedding repository.
5. Verify the Build & Output Settings (Vercel auto-detects Vite automatically):
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
   - **Environment Variables:** None required!
6. Click **Deploy**. In about 30–60 seconds, Vercel gives you a live HTTPS URL (e.g., `https://gowthami-nandeesh-wedding.vercel.app`) ready to share on WhatsApp and with family!

*(Optional)* To connect a custom domain (like `gowthaminandeesh.com`), open your project in Vercel → **Settings → Domains** and add your domain.

---

### Option 2: Deploy Directly from Your Computer with Vercel CLI (No GitHub Needed)

1. Make sure [Node.js](https://nodejs.org) (v18 or newer) is installed on your computer.
2. Open a terminal inside the project folder and run:
   ```bash
   npm install
   npx vercel
   ```
3. Follow the prompts:
   - Log in to Vercel when prompted.
   - Confirm setting up and deploying the current directory (`Y`).
   - Accept the detected **Vite** settings (`npm run build` / `dist`).
4. To publish the final production URL, run:
   ```bash
   npx vercel --prod
   ```

---

## Verification Checklist Before Sharing

- Open the live Vercel link on both **mobile** and **desktop**.
- Click the silk curtains to confirm the smooth curtain-opening reveal.
- Test the **ಕನ್ನಡ / English** language toggle on the curtain and top bar.
- Verify the family photograph loads cleanly and opens full-size when tapped.
- Tap **Open in Google Maps**, **Get Directions**, **Add to Calendar**, and phone numbers to confirm all links work.
