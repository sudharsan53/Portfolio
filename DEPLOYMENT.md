# 🌐 Deployment Guide

This portfolio can be deployed to multiple platforms. Choose the one that best fits your needs.

## ⭐ Recommended: Vercel (Free, Fast, Easy)

### Setup:
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub/GitLab/Bitbucket account
3. Click "New Project"
4. Select this repository
5. Click "Deploy"

**That's it!** Your site is live. Vercel automatically rebuilds on every git push.

### Custom Domain:
1. In Vercel dashboard → Settings → Domains
2. Add your custom domain
3. Update DNS records as shown

---

## 🚀 Netlify (Beginner-Friendly)

### Option A: Direct Deploy (Easiest)
1. Build the project: `npm run build`
2. Go to [netlify.com/drop](https://netlify.com/drop)
3. Drag & drop the `dist/` folder
4. Your site is live instantly!

### Option B: GitHub Integration
1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Select your repository
5. Set build command: `npm run build`
6. Set publish directory: `dist`
7. Click "Deploy"

### Custom Domain:
1. Dashboard → Site Settings → Custom Domain
2. Add your domain
3. Update DNS settings (Netlify shows instructions)

---

## 🐱 GitHub Pages (Completely Free)

### Setup:
1. Create GitHub repository: `username.github.io`
2. In `package.json`, add:
   ```json
   "homepage": "https://username.github.io"
   ```
3. Install gh-pages: `npm install --save-dev gh-pages`
4. Update `package.json` scripts:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
5. Run: `npm run deploy`

**Your site will be live at:** `https://username.github.io`

### With Custom Domain:
1. Buy domain from any registrar (Namecheap, GoDaddy, etc)
2. In GitHub repo → Settings → Pages → Custom Domain
3. Add your domain
4. Update DNS A records to GitHub IP: `185.199.108.153`
5. Wait for DNS to propagate (24-48 hours)

---

## 🏷️ Custom Domain Setup

### Where to Buy Domains:
- **Namecheap** - Cheap & good support
- **GoDaddy** - Most popular
- **Google Domains** - Simple & integrated
- **Bluehost** - Includes hosting

### DNS Records to Add:

**For Vercel:**
```
CName: www → cname.vercel-dns.com
A Record for root domain
```
(Vercel shows exact records)

**For Netlify:**
```
CName: www → [your-site].netlify.app
A Record: 75.75.75.75
```

**For GitHub Pages:**
```
A Records:
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

---

## 📋 Step-by-Step Deployment Checklist

### Before Deploying:
- [ ] Update all personal information
- [ ] Add your projects
- [ ] Setup contact form
- [ ] Test on mobile
- [ ] Run `npm run build` without errors
- [ ] Preview the `dist/` folder output
- [ ] Test dark mode
- [ ] Check all links work

### Deployment Steps:
- [ ] Choose hosting platform
- [ ] Create account (if needed)
- [ ] Deploy the site
- [ ] Setup custom domain (optional)
- [ ] Test live site
- [ ] Add to portfolio/resume

---

## 🔄 Continuous Deployment (Automatic Updates)

### GitHub + Vercel (Recommended):
1. Push code to GitHub
2. Vercel automatically rebuilds and deploys
3. No extra steps needed

### Update Workflow:
```bash
git add .
git commit -m "Update portfolio"
git push origin main
# Vercel deploys automatically!
```

---

## 📊 Performance Optimization

Before deployment, optimize your build:

```bash
# Check build size
npm run build

# Analyze what's included
npm install -g vite-plugin-visualizer
```

Your build should be:
- HTML: ~1 KB
- CSS: ~23 KB
- JS: ~273 KB
- **Total: ~300 KB** (gzip: ~90 KB)

---

## 🆘 Troubleshooting Deployment

### Site Shows "Not Found" (404):
- Verify you're visiting the correct URL
- Check deployment logs for build errors
- Ensure `dist/` folder has `index.html`

### Site Looks Broken (No Styles):
- Clear browser cache (Ctrl+Shift+Delete)
- Check "Publish Directory" is set to `dist/`
- Verify Tailwind built correctly

### Contact Form Not Working:
- Verify Formspree endpoint is correct
- Check browser console for errors
- Make sure you're not in offline mode

### Custom Domain Not Working:
- DNS changes take 24-48 hours
- Verify DNS records are correct
- Check domain registrar settings
- Use DNS checker: https://mxtoolbox.com

### Slow Loading:
- Your site should load in <2 seconds
- Check Network tab (F12) for slow assets
- Verify hosting CDN is enabled
- Consider image optimization

---

## 🔐 Security Tips

- Keep dependencies updated: `npm update`
- Don't commit `.env` files
- Use HTTPS only
- Keep contact form email private
- Monitor for vulnerabilities: `npm audit`

---

## 💰 Cost Comparison

| Platform | Cost | Domain | Notes |
|----------|------|--------|-------|
| Vercel | Free | $12/yr | Fastest, recommended |
| Netlify | Free | $12/yr | User-friendly |
| GitHub Pages | Free | $12/yr | Good for developers |
| Cpanel Hosting | $2-5/mo | Included | Traditional hosting |

---

## 📈 Next Steps After Deploying

1. **Share Your Portfolio:**
   - LinkedIn profile
   - Resume/CV
   - Twitter/GitHub
   - Job application websites

2. **Monitor Traffic:**
   - Setup Google Analytics
   - Monitor uptime
   - Check performance

3. **Continuous Updates:**
   - Add new projects
   - Update experience
   - Keep content fresh

4. **SEO Optimization:**
   - Add meta descriptions
   - Submit sitemap to Google
   - Monitor search rankings

---

## 🎓 Resources

- [Vercel Docs](https://vercel.com/docs)
- [Netlify Docs](https://docs.netlify.com)
- [GitHub Pages Guide](https://pages.github.com)
- [Domain Transfer Guide](https://domains.google/get-started)

---

**Questions?** Refer to the main README.md or check the hosting platform's documentation.

Happy deploying! 🚀
