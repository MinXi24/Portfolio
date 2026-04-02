# Portfolio Website

A modern, minimalist portfolio website built with HTML, CSS, and JavaScript. This portfolio showcases your professional experience, skills, and achievements.

## Features

✨ **Modern & Minimalist Design** - Clean, professional layout with smooth animations
📱 **Fully Responsive** - Works perfectly on desktop, tablet, and mobile devices
🔗 **Smooth Navigation** - Sticky navbar with smooth scrolling between sections
🎨 **Professional Styling** - Carefully crafted color scheme and typography
⚡ **Fast Performance** - Lightweight static site with no external dependencies
🎭 **Interactive Elements** - Hover effects and fade-in animations

## Sections

- **Hero** - Eye-catching introduction
- **About** - Personal background and approach
- **Experience** - Detailed work history with highlights
- **Skills** - Organized skill categories
- **Projects** - Key achievements and notable projects
- **Contact** - Get in touch options

## How to Use

1. **Open the website**: Simply open `index.html` in any modern web browser
2. **Local server** (optional): For development, use a local server:
   ```bash
   # Using Python 3
   python -m http.server 8000

   # Using Python 2
   python -m SimpleHTTPServer 8000

   # Using Node.js (if installed)
   npx http-server
   ```
   Then navigate to `http://localhost:8000`

## Customization

### Update Contact Information
Edit the Contact section in `index.html`:
```html
<a href="mailto:your.email@example.com" class="contact-link">📧 Email Me</a>
<a href="https://linkedin.com/in/yourprofile" class="contact-link" target="_blank">💼 LinkedIn</a>
```

### Change Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #2c3e50;      /* Main color */
    --secondary-color: #3498db;    /* Accent color */
    --accent-color: #e74c3c;       /* Hover color */
    --text-color: #333;             /* Text color */
    --light-text: #666;             /* Light text */
    --bg-light: #f8f9fa;            /* Light background */
}
```

### Add More Experience
Add new experience items in the Experience section:
```html
<div class="experience-item">
    <div class="experience-header">
        <h3>Your Job Title</h3>
        <span class="experience-company">Company Name</span>
    </div>
    <p class="experience-duration">Start - End · Duration</p>
    <p class="experience-location">Location</p>
    <p class="experience-desc">Job description and key achievements.</p>
</div>
```

### Add New Skills
Add to the Skills section:
```html
<div class="skill-category">
    <h3>Category Name</h3>
    <div class="skill-tags">
        <span class="skill-tag">Skill 1</span>
        <span class="skill-tag">Skill 2</span>
    </div>
</div>
```

### Add New Projects
Add to the Projects section:
```html
<div class="project-card">
    <div class="project-icon">🚀</div>
    <h3>Project Title</h3>
    <p>Project description</p>
</div>
```

## File Structure

```
Portfolio/
├── index.html      # Main HTML file
├── styles.css      # Styling and responsive design
├── script.js       # Interactive features and animations
└── README.md       # This file
```

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## responsive Design

The website is fully responsive and adapts to different screen sizes:
- **Desktop**: Full-featured experience
- **Tablet**: Optimized layout for medium screens
- **Mobile**: Touch-friendly design for small screens

## Performance

- **Lighthouse Score**: High performance ratings
- **Load Time**: Fast loading with minimal resources
- **SEO**: Basic SEO-friendly structure

## Deployment

### Deploy to GitHub Pages

1. Create a GitHub repository named `your-username.github.io`
2. Push all files to the repository
3. Your portfolio will be live at `https://your-username.github.io`

### Deploy to Netlify

1. Connect your GitHub repository
2. Build settings: Leave empty (static site)
3. Publish directory: (root)
4. Deploy!

### Deploy to Other Hosting

- **Vercel**: Supports static sites
- **Surge.sh**: Simple static hosting
- **Any web host**: Upload files via FTP

## Tips for Best Results

1. **Keep it updated**: Regularly update your experience and skills
2. **Add a photo**: Consider adding a profile picture in the About section
3. **Customize colors**: Match your personal brand with custom colors
4. **Mobile test**: Always test on mobile devices
5. **Share the link**: Include your portfolio URL on LinkedIn and resumes

## Future Enhancements

Consider adding:
- Professional photo/profile picture
- Blog posts or articles section
- Portfolio projects with images
- Testimonials or recommendations
- PDF resume download
- Dark mode toggle

## Support

For questions or issues, refer to the code comments in each file or check the HTML structure.

---

**Last Updated**: March 2025
**Created for**: Professional Portfolio Showcase
