# 🎨 Component Customization Guide

Quick guide to customize each component of your portfolio.

## 📝 Hero Section
**File:** `src/components/Hero.jsx`

### Change Your Name & Title:
```jsx
// Find these lines and update:
<h1 className="text-5xl md:text-7xl font-bold...">
  Sudharsan J  // ← Change name
</h1>

<p className="text-2xl md:text-3xl...">
  Full Stack Developer  // ← Change title
</p>
```

### Update Introduction Text:
```jsx
<p className="text-lg md:text-xl...">
  Passionate about building responsive, user-friendly web applications...
  // ← Replace this text with your intro
</p>
```

### Change Contact Info:
```jsx
// Update phone number:
<a href="tel:+919344673962">  // ← Change number
  +91 9344673962  // ← And here

// Update email:
<a href="mailto:muralisudharson53@gmail.com">  // ← Change email
  muralisudharson53@gmail.com  // ← And here
</a>
```

### Modify CTA Button Links:
The buttons link to other sections. To change where they point:
```jsx
<a href="#contact">Get in Touch</a>  // Scrolls to Contact section
<a href="#projects">View Projects</a>  // Scrolls to Projects section
```

---

## 📍 Navigation Bar
**File:** `src/components/Navbar.jsx`

### Change Logo Text:
```jsx
<a href="#hero" className="text-2xl font-bold...">
  SJ  // ← Change to your initials or name
</a>
```

### Add/Remove Navigation Links:
```jsx
const navItems = [
  { href: '#hero', label: 'Home' },  // ← Change label or href
  { href: '#about', label: 'About' },
  // Add new item:
  { href: '#blog', label: 'Blog' },
]
```

---

## 🎯 About Section
**File:** `src/components/About.jsx`

### Update Career Objective:
```jsx
<h3 className="text-2xl font-bold...">
  Career Objective
</h3>
<p className="text-gray-700...">
  Seeking a Software Engineer position...  // ← Update your objective
</p>
```

### Change About Text:
```jsx
<p className="text-lg text-gray-700...">
  I'm a passionate Full Stack Developer...  // ← Replace with your bio
</p>
```

### Update Stats:
```jsx
{[
  { label: 'Projects Completed', value: '5+' },  // ← Change numbers
  { label: 'Years Experience', value: '1+' },
  { label: 'Technologies', value: '8+' },
  { label: 'Happy Clients', value: '100%' },
].map(...)}
```

---

## 💻 Skills Section
**File:** `src/components/Skills.jsx`

### Add/Remove Skills:
```jsx
const skillsData = [
  {
    category: 'Frontend',
    icon: '💻',  // ← Change emoji
    skills: [
      { name: 'HTML', level: 95 },  // ← Add/remove skills
      { name: 'CSS', level: 90 },
      // Add more:
      { name: 'TypeScript', level: 85 },
    ],
  },
  // Add new category:
  {
    category: 'DevOps',
    icon: '🚀',
    skills: [
      { name: 'Docker', level: 80 },
    ],
  },
]
```

### Change Skill Levels:
Just update the `level` number (0-100):
```jsx
{ name: 'React', level: 92 }  // ← Change 92 to your proficiency
```

---

## 🎪 Projects Section
**File:** `src/components/Projects.jsx`

### Update Existing Project:
```jsx
{
  title: 'Aerie Associates',  // ← Change project name
  description: 'A professional construction company website...',  // ← Update description
  technologies: ['React', 'Tailwind CSS', 'JavaScript'],  // ← Update tech stack
  link: 'https://aerieassociates.com',  // ← Change project link
  icon: '🏗️',  // ← Change emoji
}
```

### Add New Project:
```jsx
// In projectsData array, add:
{
  title: 'My New Project',
  description: 'Project description here',
  technologies: ['Tech1', 'Tech2', 'Tech3'],
  link: 'https://project-url.com',
  icon: '🎨',
},
```

### Remove Project:
Just delete the entire object from the `projectsData` array.

---

## 💼 Experience Section
**File:** `src/components/Experience.jsx`

### Update Job Entry:
```jsx
{
  title: 'Web Developer Intern',  // ← Change job title
  company: 'Webers Ink ITArchitects',  // ← Change company
  duration: 'January 2024 – June 2024',  // ← Update dates
  location: 'India',  // ← Change location
  achievements: [
    'Developed responsive web interfaces...',  // ← Update achievements
    'Fixed bugs and improved performance...',
  ],
}
```

### Add New Job:
```jsx
// In experiences array, add:
{
  title: 'Senior Developer',
  company: 'Tech Company',
  duration: 'July 2024 – Present',
  location: 'Remote',
  achievements: [
    'Achievement 1',
    'Achievement 2',
  ],
},
```

---

## 🎓 Education Section
**File:** `src/components/Education.jsx`

### Update Education Entry:
```jsx
{
  degree: 'Master of Computer Applications (MCA)',  // ← Change degree
  percentage: '70%',  // ← Update percentage
  year: '2024',  // ← Change year
  icon: '🎓',  // ← Change emoji
  status: 'Completed',  // ← or 'In Progress'
}
```

### Add/Remove Education:
Add or delete entries from the `educationData` array following the same format.

---

## 📧 Contact Section
**File:** `src/components/Contact.jsx`

### Update Contact Information:
```jsx
const contactInfo = [
  {
    icon: '📱',
    label: 'Phone',
    value: '+91 9344673962',  // ← Change phone
    link: 'tel:+919344673962',
  },
  {
    icon: '📧',
    label: 'Email',
    value: 'muralisudharson53@gmail.com',  // ← Change email
    link: 'mailto:muralisudharson53@gmail.com',
  },
  {
    icon: '🔗',
    label: 'LinkedIn',
    value: 'Connect on LinkedIn',
    link: 'https://www.linkedin.com/in/sudharsan-j-0bb9a822b',  // ← Change LinkedIn URL
  },
]
```

### Change Social Links:
```jsx
<a href="https://www.linkedin.com/in/...">  // ← Your LinkedIn
<a href="mailto:your-email@gmail.com">  // ← Your email
```

### Setup Contact Form:
```jsx
// Line ~102, update the fetch URL:
const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
```
Get your form ID from [formspree.io](https://formspree.io)

---

## 🦶 Footer Section
**File:** `src/components/Footer.jsx`

### Update Footer Text:
```jsx
<p className="text-gray-400 text-sm...">
  Full Stack Developer creating beautiful and functional web experiences.
  // ← Update description
</p>
```

### Change Footer Links:
```jsx
const navLinks = [
  { href: '#hero', label: 'Home' },
  { href: '#about', label: 'About' },
  // Add/remove as needed
]
```

### Update Social Links:
```jsx
<a href="https://www.linkedin.com/in/...">  // ← Your LinkedIn
<a href="mailto:...">  // ← Your email
```

---

## 🎨 Global Styling

### Change Color Scheme
**File:** `src/App.jsx` and `tailwind.config.js`

Current colors:
- Primary: Blue `#2563eb` (blue-600)
- Secondary: Purple `#9333ea` (purple-600)

To change to different colors, update:

1. **In `tailwind.config.js`:**
   ```jsx
   theme: {
     extend: {
       colors: {
         primary: '#your-color',
         secondary: '#your-color',
       },
     },
   }
   ```

2. **Gradient buttons** (appears throughout):
   ```jsx
   className="bg-gradient-to-r from-blue-600 to-purple-600"
   // ↓ Change to:
   className="bg-gradient-to-r from-green-600 to-teal-600"
   ```

### Change Fonts
In `index.html`, search for Google Fonts import at the top:
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

Change `Inter` to any font from [Google Fonts](https://fonts.google.com)

### Update Dark Mode Colors
In `tailwind.config.js`:
```jsx
colors: {
  dark: {
    50: '#f8f9fa',  // ← Change these if needed
    100: '#f1f3f5',
    // ... more colors
  },
},
```

---

## 🎭 Component Structure

```
src/
├── components/
│   ├── Navbar.jsx          ← Navigation & dark mode toggle
│   ├── Hero.jsx            ← Introduction section
│   ├── About.jsx           ← About & career objective
│   ├── Skills.jsx          ← Skills with progress bars
│   ├── Projects.jsx        ← Showcase of projects
│   ├── Experience.jsx      ← Work experience timeline
│   ├── Education.jsx       ← Education with scores
│   ├── Contact.jsx         ← Contact form & info
│   └── Footer.jsx          ← Footer with links
├── App.jsx                 ← Main app, dark mode logic
├── main.jsx                ← React entry point
└── index.css               ← Global styles
```

---

## 🔧 Common Customizations

### Add Your Avatar/Photo:
1. Add image to `public/` folder
2. In `Hero.jsx`, add before the name:
```jsx
<img 
  src="/avatar.jpg" 
  alt="Your Name" 
  className="w-32 h-32 rounded-full mb-6 border-4 border-blue-600"
/>
```

### Add Links to External Sites:
```jsx
<a 
  href="https://github.com/yourprofile" 
  target="_blank" 
  rel="noopener noreferrer"
>
  View GitHub
</a>
```

### Change Animations Speed:
In any component, update Framer Motion `transition`:
```jsx
transition: { duration: 0.6 }  // ← Change 0.6 to faster (0.3) or slower (1)
```

### Hide a Section:
Comment out the import and usage in `App.jsx`:
```jsx
// import Experience from './components/Experience'

// In JSX:
// <Experience />
```

---

## 📱 Responsive Breakpoints

The portfolio uses Tailwind's responsive prefixes:
- `sm:` - 640px and up
- `md:` - 768px and up
- `lg:` - 1024px and up
- `xl:` - 1280px and up

Example:
```jsx
className="text-lg md:text-2xl lg:text-4xl"
// Small: large, Medium: 2xl, Large: 4xl
```

---

## ✅ Testing Your Changes

After customizing, test:
1. **Mobile view**: Press F12, toggle device mode (Ctrl+Shift+M)
2. **Dark mode**: Click the moon icon in navbar
3. **All links**: Click each navigation link
4. **Form submission**: Send a test message
5. **Performance**: Run `npm run build`

---

## 💡 Tips

- **Colors**: Use [Tailwind Color Docs](https://tailwindcss.com/docs/colors)
- **Icons**: Use emojis or replace with [Heroicons](https://heroicons.com)
- **Animations**: Visit [Framer Motion Docs](https://www.framer.com/motion/)
- **Before deploying**: Test on mobile devices
- **Keep backup**: Git commit before major changes

---

**Need more help?** Check the component files directly - they're well-commented! 🚀
