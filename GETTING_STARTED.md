# 🎯 Getting Started - Complete Guide

Welcome to your new portfolio website! Let's get it up and running in 5 minutes.

## 📖 Documentation Index

Choose what you need:

### 🚀 I want to...

**...start developing RIGHT NOW**
→ Skip to [Step 1: Launch Dev Server](#step-1-launch-development-server)

**...understand the project structure**
→ Read [STRUCTURE.md](./STRUCTURE.md) first, then [Step 1](#step-1-launch-development-server)

**...customize my information**
→ Follow [Step 2: Customize](#step-2-customize-your-information), then [CUSTOMIZATION.md](./CUSTOMIZATION.md)

**...deploy the website**
→ Skip to [Step 4: Deploy](#step-4-deploy) or read [DEPLOYMENT.md](./DEPLOYMENT.md)

**...learn how a component works**
→ Read [CUSTOMIZATION.md](./CUSTOMIZATION.md) for details

**...understand everything**
→ Read [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) first, then come back here

---

## ⚡ 5-Minute Quick Start

### Prerequisites
- Node.js installed ([Download](https://nodejs.org/))
- VS Code or any code editor ([Download](https://code.visualstudio.com/))
- A terminal/command prompt

### Step 0: Verify Installation
```bash
node --version  # Should show v14 or higher
npm --version   # Should show v6 or higher
```

### Step 1: Launch Development Server

```bash
cd e:\sudharsanPortfolio
npm run dev
```

**Expected Output:**
```
VITE v5.4.21 ready in XXX ms

➜  Local:   http://localhost:5173/
```

Open `http://localhost:5173/` in your browser. ✨ Your portfolio site is live!

### Step 2: Customize Your Information

Open the project in your code editor:

1. **Update Your Name & Contact**
   - Open: `src/components/Hero.jsx`
   - Find: `Sudharsan J`
   - Replace with: Your name
   - Find: `+91 9344673962`
   - Replace with: Your phone

2. **Save File** (Ctrl+S)
   - Browser auto-refreshes! 🔄

3. **See Changes**
   - Check browser at http://localhost:5173/

**That's it!** Continue customizing other sections following the same pattern.

### Step 3: Test Your Changes

- **Mobile View:** Press F12 → Click device toggle (Ctrl+Shift+M)
- **Dark Mode:** Click moon icon in top-right
- **Scrolling:** Click navigation links
- **Contact Form:** Send yourself a test message

### Step 4: Deploy

When ready to go live:

```bash
npm run build
```

This creates a `dist/` folder ready to deploy.

**Then:**
- Go to [Vercel.com](https://vercel.com) (recommended)
- Or [Netlify.com](https://netlify.com)
- Or [GitHub Pages](https://pages.github.com)
- Upload the `dist/` folder (takes 2 minutes)

[Full deployment guide →](./DEPLOYMENT.md)

---

## 📁 File-by-File Customization Guide

### Most Important Files to Edit

#### 1. Hero Section
**File:** `src/components/Hero.jsx`

```jsx
// Line ~20: Change your name
<h1>Sudharsan J</h1>

// Line ~26: Change your title
<p>Full Stack Developer</p>

// Line ~31: Update introduction
<p>Passionate about building responsive...</p>

// Line ~46: Update phone
<a href="tel:+919344673962">+91 9344673962</a>

// Line ~53: Update email
<a href="mailto:muralisudharson53@gmail.com">muralisudharson53@gmail.com</a>
```

**Save:** Ctrl+S
**Result:** Browser auto-updates! ✨

#### 2. Skills Section
**File:** `src/components/Skills.jsx`

```jsx
// Look for skillsData array (around line 13)
// Add/remove skills:
{ name: 'React', level: 92 }

// Change level number (0-100) to adjust progress bar
// Add new category:
{
  category: 'DevOps',
  icon: '🚀',
  skills: [
    { name: 'Docker', level: 80 },
  ],
}
```

#### 3. Projects Section
**File:** `src/components/Projects.jsx`

```jsx
// Look for projectsData array (around line 15)
{
  title: 'Your Project Name',
  description: 'What this project is about',
  technologies: ['React', 'Node.js'],
  link: 'https://project-link.com',
  icon: '🎨',  // Change emoji
}
```

#### 4. Experience Section
**File:** `src/components/Experience.jsx`

```jsx
// Look for experiences array (around line 13)
{
  title: 'Your Job Title',
  company: 'Company Name',
  duration: 'Jan 2024 – Jun 2024',
  location: 'City, Country',
  achievements: [
    'Achievement 1',
    'Achievement 2',
  ],
}
```

#### 5. Education Section
**File:** `src/components/Education.jsx`

```jsx
// Look for educationData array (around line 18)
{
  degree: 'Your Degree Name',
  percentage: '85',  // Your percentage
  year: '2024',
  icon: '🎓',
  status: 'Completed',
}
```

#### 6. Contact Section
**File:** `src/components/Contact.jsx`

```jsx
// Update contact info (around line 23)
const contactInfo = [
  {
    value: '+91 9344673962',  // Your phone
    link: 'tel:+919344673962',
  },
  {
    value: 'your-email@gmail.com',  // Your email
    link: 'mailto:your-email@gmail.com',
  },
]

// Line ~102: Setup contact form (see DEPLOYMENT.md)
fetch('https://formspree.io/f/YOUR_FORM_ID', {
```

---

## 🎨 Easy Customizations

### Change Colors

**File:** Look in any component for:
```jsx
className="bg-gradient-to-r from-blue-600 to-purple-600"
```

**Replace with:**
```jsx
className="bg-gradient-to-r from-green-600 to-teal-600"
```

[More color options →](https://tailwindcss.com/docs/colors)

### Change Fonts

**File:** `index.html` (line ~7)

```html
<!-- Current font: Inter -->
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">

<!-- Change to: Poppins -->
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">

<!-- Update Tailwind config to use Poppins -->
```

[Google Fonts Gallery →](https://fonts.google.com)

### Add Your Photo

1. Put image in `public/` folder (e.g., `public/photo.jpg`)

2. Edit `src/components/Hero.jsx`:
```jsx
<img 
  src="/photo.jpg" 
  alt="Your Name" 
  className="w-32 h-32 rounded-full mb-6"
/>
```

### Change Hero Background

**File:** `src/components/Hero.jsx`

```jsx
// Find the section tag
<section className="bg-gradient-to-br from-white to-gray-50 dark:from-slate-900 dark:to-slate-800">
  // Change to:
  // from-blue-50 to-purple-50  (light blue-purple)
  // from-red-50 to-orange-50   (light red-orange)
  // from-white to-white        (plain white)
</section>
```

---

## 🔧 Common Tasks

### Task: Hide a Section
**Example:** Don't want to show Experience?

1. Open `src/App.jsx`
2. Find: `<Experience />`
3. Comment it out: `{/* <Experience /> */}`
4. Save
5. Browser auto-updates

### Task: Reorder Sections
**Example:** Want Skills before About?

1. Open `src/App.jsx`
2. Cut the `<Skills />` line
3. Paste it before `<About />`
4. Save
5. Done!

### Task: Add New Section
1. Create `src/components/MySection.jsx`
2. Copy another component as template
3. Edit content
4. Import in `App.jsx`: `import MySection from './components/MySection'`
5. Add to JSX: `<MySection />`

### Task: Change Button Text
Search for the text in the component file and update it.

Example in Hero.jsx:
```jsx
<a href="#contact">Get in Touch</a>  // Change to:
<a href="#contact">Contact Me</a>
```

### Task: Add / Remove Education

**File:** `src/components/Education.jsx`

```jsx
// Add new degree:
const educationData = [
  // ... existing degrees
  {
    degree: 'PhD - Computer Science',
    percentage: '90',
    year: '2026',
    icon: '🏆',
    status: 'In Progress',
  },
]

// Remove: Just delete the entire object
```

---

## 🧪 Testing Checklist

After customizing, test these:

- [ ] **Desktop View** - Does it look good at full screen?
- [ ] **Mobile View** - Press F12, toggle device (Ctrl+Shift+M)
- [ ] **Navigation** - Click each nav link, does it scroll?
- [ ] **Dark Mode** - Click moon icon in navbar
- [ ] **Contact Form** - Can you fill it and submit?
- [ ] **Links** - Do project links work?
- [ ] **Responsiveness** - Resize browser window

---

## ⚠️ Troubleshooting

### Problem: "Port 5173 already in use"
```bash
# Use different port:
npm run dev -- --port 3000
```

### Problem: Changes don't show up
```bash
# Save file (Ctrl+S)
# Clear browser cache (Ctrl+Shift+Delete)
# Refresh page (Ctrl+R)
```

### Problem: npm commands don't work
```bash
# Make sure you're in the right directory:
cd e:\sudharsanPortfolio

# If that doesn't work:
npm install  # Reinstall everything
npm run dev
```

### Problem: "Cannot find module 'react'"
```bash
rm -r node_modules package-lock.json
npm install
```

### Problem: Dark mode isn't working
```bash
# Clear browser storage:
1. Open browser DevTools (F12)
2. Go to Application tab
3. Clear Local Storage
4. Reload page
```

---

## 📚 Learning Paths

### Path 1: Just Launch It (5 min)
1. `npm run dev`
2. Open browser
3. Done!

### Path 2: Customize & Run (20 min)
1. Follow [Step 2](#step-2-customize-your-information)
2. Edit key files (Name, Skills, Projects)
3. Test in browser
4. See your portfolio live

### Path 3: Full Deep Dive (1-2 hours)
1. Read [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)
2. Read [STRUCTURE.md](./STRUCTURE.md)
3. Read [CUSTOMIZATION.md](./CUSTOMIZATION.md)
4. Customize everything
5. Learn how each component works

### Path 4: Deploy & Share (30 min)
1. Follow Path 2
2. Read [DEPLOYMENT.md](./DEPLOYMENT.md)
3. Deploy to Vercel/Netlify
4. Share with the world!

---

## 🎓 Next Steps by Goal

### Goal: "I just want it running"
✅ You're done! 
- Site is running at localhost:5173
- All sections are already populated with sample data
- You can customize later

### Goal: "I want to add my information"
→ Follow [Step 2](#step-2-customize-your-information)
→ Read [CUSTOMIZATION.md](./CUSTOMIZATION.md) for details

### Goal: "I want to deploy it"
→ Read [DEPLOYMENT.md](./DEPLOYMENT.md)
→ Takes ~10 minutes to go live

### Goal: "I want to learn how it works"
→ Read [STRUCTURE.md](./STRUCTURE.md)
→ Check comments in component files
→ Visit [React Docs](https://react.dev)

### Goal: "I want to change colors/design"
→ Read "Change Colors" section above
→ Or [CUSTOMIZATION.md](./CUSTOMIZATION.md) for detailed guide

---

## 📞 Support Resources

**Problem with React?**
→ [React Documentation](https://react.dev)

**Problem with Tailwind CSS?**
→ [Tailwind CSS Docs](https://tailwindcss.com/docs)

**Problem with Deployment?**
→ [DEPLOYMENT.md](./DEPLOYMENT.md)

**Problem with Customization?**
→ [CUSTOMIZATION.md](./CUSTOMIZATION.md)

**Problem with Structure?**
→ [STRUCTURE.md](./STRUCTURE.md)

**General Questions?**
→ [README.md](./README.md)

---

## 🚀 Quick Links

- [🏃 5-Minute Start](#5-minute-quick-start)
- [📁 Customization Guide](./CUSTOMIZATION.md)
- [🌍 Deployment Guide](./DEPLOYMENT.md)
- [📐 Structure Overview](./STRUCTURE.md)
- [📝 Full Documentation](./README.md)
- [📊 Project Summary](./PROJECT_SUMMARY.md)

---

## ✨ You're Ready!

Your portfolio is fully functional and waiting for your customizations.

**Next action:**
1. Open terminal
2. Run: `npm run dev`
3. Open: http://localhost:5173
4. Edit: Your first component
5. See: Instant changes in browser
6. Customize: All your information
7. Deploy: When ready (see DEPLOYMENT.md)

---

**Happy coding! Your modern portfolio awaits! 🎉**

*Any issues? Check the troubleshooting section above or refer to one of the guide documents.*
