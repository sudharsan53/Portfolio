# 🚀 Quick Start Guide - Sudharsan's Portfolio

## ⚡ 5-Minute Setup

### Step 1: Install Dependencies
```bash
cd e:\sudharsanPortfolio
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

The website will open at `http://localhost:5173`

### Step 3: View in Browser
- The portfolio will automatically open in your browser
- All changes you make to files are instantly reflected (hot refresh)

## 🎨 Customization Quick Tips

### Change Your Name & Location
Edit `src/components/Hero.jsx`:
```jsx
<h1>Your Name Here</h1>
<p>Your Job Title Here</p>
```

### Update Skills
Edit `src/components/Skills.jsx`:
```jsx
{ name: 'Your Skill', level: 95 }
```

### Add New Projects
Edit `src/components/Projects.jsx`:
```jsx
{
  title: 'Your Project',
  description: 'Description',
  technologies: ['Tech1', 'Tech2'],
  link: 'https://project-link.com',
}
```

### Change Colors
Edit `tailwind.config.js` and `src/App.jsx` to customize the gradient colors from `blue-600`/`purple-600` to your preference.

### Toggle Dark Mode
Click the sun/moon icon in the navbar (top-right corner)

## 🎯 Development Workflow

### Making Changes

1. **Edit Any Component** - Make changes and save (Ctrl+S)
2. **See Live Updates** - The browser automatically refreshes
3. **Open DevTools** - Press F12 to inspect elements

### Common Edits

**Update Phone/Email:**
- `src/components/Hero.jsx` - Top section
- `src/components/Contact.jsx` - Contact details
- `src/components/Footer.jsx` - Footer links

**Update Experience:**
- `src/components/Experience.jsx` - Add/remove jobs

**Update Education:**
- `src/components/Education.jsx` - Add/remove degrees

**Update Projects:**
- `src/components/Projects.jsx` - Add/remove projects

## 📦 Build for Production

When ready to deploy:

```bash
npm run build
```

This creates a `dist/` folder with optimized files ready to upload.

### Deploy to:
- **Vercel** - `vercel deploy`
- **Netlify** - Drag & drop `dist` folder
- **GitHub Pages** - Push `dist` folder to `gh-pages` branch

## 🔗 Setup Contact Form

Your contact form needs an email service. Choose one:

### Option 1: Formspree (Free & Easy ✅ RECOMMENDED)
1. Go to https://formspree.io
2. Sign up with your email
3. Create new form, get the endpoint ID
4. In `src/components/Contact.jsx`, line ~102, update:
```javascript
fetch('https://formspree.io/f/YOUR_FORM_ID', {
```

### Option 2: EmailJS
1. Sign up at https://www.emailjs.com
2. Get your service ID, template ID, public key
3. Install: `npm install @emailjs/browser`
4. Update Contact.jsx to use EmailJS

## 🐛 Troubleshooting

**Dev Server Won't Start:**
```bash
# Clear node_modules and reinstall
rm -r node_modules
npm install
npm run dev
```

**Port 5173 Already in Use:**
```bash
npm run dev -- --port 3000
```

**Dark Mode Not Working:**
- Clear browser cache (Ctrl+Shift+Delete)
- Close and reopen the browser

**Contact Form Not Working:**
- Verify Formspree endpoint ID is correct
- Check browser console (F12 → Console tab)
- Make sure you're connected to internet

## 📱 Test Responsive Design

### In Browser:
- Press F12 for DevTools
- Click device toggle icon (Ctrl+Shift+M)
- Test on different screen sizes:
  - Mobile: 375px (iPhone)
  - Tablet: 768px (iPad)
  - Desktop: 1024px+

## ✨ Features to Explore

- 🌙 **Dark Mode** - Click moon icon in navbar
- 📜 **Smooth Scrolling** - Click any nav link
- ✉️ **Contact Form** - Send yourself a test message
- 📱 **Responsive** - Resize browser window
- 🎨 **Animations** - Scroll down to see effects

## 📚 File Reference

| File | Purpose |
|------|---------|
| `App.jsx` | Main component, dark mode logic |
| `components/` | All page sections |
| `index.css` | Global styles |
| `tailwind.config.js` | Tailwind settings |
| `package.json` | Dependencies list |

## 🎓 Learning Resources

- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [Vite Guide](https://vitejs.dev/guide/)

## 💡 Next Steps

1. ✅ Customize personal information
2. ✅ Add your projects with links
3. ✅ Setup contact form with email service
4. ✅ Add your photo/avatar
5. ✅ Test responsiveness on phone
6. ✅ Deploy to Vercel/Netlify

## 🚀 Ready to Deploy?

```bash
npm run build
# Upload 'dist' folder to your hosting
```

Popular free hosting:
- ⭐ **Vercel** - Best for React (https://vercel.com)
- **Netlify** - Easy deployment (https://netlify.com)
- **GitHub Pages** - Free with domain (pages.github.com)

---

**Need Help?** Check the main [README.md](./README.md) for detailed information!

Happy coding! 🎉
