# 🚀 Quick Deployment Guide - NAVAN iFlow Trigger

## Option 1: Deploy to Vercel (Easiest - Recommended)

### Step 1: Test Locally First (Optional)
1. Double-click `index.html` file to open in browser
2. Or right-click → Open with → Chrome/Edge
3. Test the form to make sure it works

### Step 2: Deploy to Vercel

#### Method A: Using Vercel Website (Easiest)

1. **Create GitHub Account** (if you don't have one)
   - Go to https://github.com and sign up

2. **Upload Files to GitHub**
   - Create a new repository on GitHub (click "New" button)
   - Name it: `navan-iflow-trigger`
   - Don't initialize with README
   - Click "Create repository"

3. **Upload Files Using GitHub Desktop or Web**
   
   **Option 1: Using GitHub Desktop (Easiest)**
   - Download GitHub Desktop: https://desktop.github.com
   - Install and sign in
   - Click "File" → "Add Local Repository"
   - Select your NAVAN folder
   - Click "Publish repository"
   - Select your GitHub account
   - Click "Publish repository"

   **Option 2: Using Git Commands**
   ```bash
   # Open PowerShell in your NAVAN folder
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/navan-iflow-trigger.git
   git push -u origin main
   ```

4. **Deploy to Vercel**
   - Go to https://vercel.com
   - Sign up/Login (you can use GitHub account)
   - Click "Add New Project" button
   - Import your `navan-iflow-trigger` repository
   - Click "Import"
   - Vercel will auto-detect settings
   - Click "Deploy" button
   - Wait 1-2 minutes for deployment

5. **Get Your Live URL**
   - After deployment completes, you'll see: ✅ "Congratulations! Your project has been deployed"
   - Copy the URL (e.g., `https://navan-iflow-trigger.vercel.app`)
   - **This is your live website URL!** Share this with your client

#### Method B: Using Vercel CLI (For Developers)

1. **Install Node.js** (if not installed)
   - Download from: https://nodejs.org
   - Install it

2. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

3. **Deploy**
   ```bash
   # Open PowerShell in your NAVAN folder
   cd C:\Users\ADMIN\Downloads\NAVAN
   vercel
   ```
   - Follow the prompts
   - Login to Vercel when asked
   - Press Enter to accept defaults
   - You'll get a URL at the end

---

## Option 2: Deploy to Netlify (Alternative)

1. Go to https://netlify.com and sign up
2. Drag and drop your entire NAVAN folder to Netlify dashboard
3. You'll get a URL immediately!

---

## Option 3: Use GitHub Pages (Free but Limited)

1. Upload to GitHub (same as Step 2 above)
2. Go to repository Settings → Pages
3. Select "main" branch and "/ (root)" folder
4. Click "Save"
5. Your site will be at: `https://YOUR_USERNAME.github.io/navan-iflow-trigger`

---

## ✅ After Deployment

1. **Test the Live URL**
   - Open the URL in browser
   - Fill the form and test

2. **Share with Client**
   - Send them the URL
   - They can bookmark it for easy access

3. **Important: Configure CORS in SAP CPI**
   - You need to allow your Vercel URL in SAP CPI CORS settings
   - Otherwise, you'll get CORS errors

---

## 🆘 Troubleshooting

**If you get CORS error:**
- The SAP CPI iFlow needs to allow your Vercel domain
- Add your Vercel URL to allowed origins in SAP CPI

**If deployment fails:**
- Make sure all files (index.html, styles.css, script.js) are in the folder
- Check that vercel.json and package.json exist

---

## 📞 Need Help?

The easiest way is **Option 1 - Method A** (Vercel Website). It takes about 10 minutes!
