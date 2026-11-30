# Recent Changes — March 16, 2026

## ✅ Completed

### 1. **Favicon Updated to Batman Logo**
   - Replaced old favicon with the orange Batman symbol (on black background)
   - Generated multi-format: `favicon.ico`, `favicon-192.png`, `favicon-512.png`
   - Applied to all browsers (desktop, mobile, Apple)

### 2. **Removed "Made with Runable" Tag**
   - **Removed from `index.html` (head):**
     - Analytics script: `<script defer src="/runable.js" ...></script>`
   
   - **Updated `src/web/pages/index.tsx` footer:**
     - Old: `"Built with systems, not slogans."`
     - New: `"Operator • Builder • Systems First"`
     - Added location: `"© {year} Keerthan Singhvi · Bangalore, India"`

### 3. **Files Modified**
   - `index.html` — Removed Runable analytics
   - `src/web/pages/index.tsx` — Updated footer text
   - `public/favicon.ico`, `favicon-192.png`, `favicon-512.png` — New Batman logo

### 4. **Git Status**
   - ✅ Locally committed: `51c5bd1 - Update: New Batman favicon + remove Runable tag + refresh footer`
   - ⏳ Push pending (network restrictions in sandbox)
   - **Manual push needed:**
     ```bash
     cd /home/user/keerthan-portfolio
     git push origin main
     ```

---

## 🔄 Website Live Preview
- Dev server running on **port 8393**
- Start: `cd /home/user/keerthan-portfolio && bun dev --port 8393`

---

## 📋 What's Next
1. **Manual git push** from your local machine to GitHub
2. **Verify favicon** appears in browser (refresh with `Ctrl+Shift+Del` to clear cache)
3. **Deploy** via Runable when ready

Your portfolio is now fully branded with the Batman logo and all Runable branding has been removed! 🦇
