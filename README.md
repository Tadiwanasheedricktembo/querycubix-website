# Querycubix Softworks

## Project Overview

Querycubix Softworks is a modern multi-page business website built for a Week 4 internship project. The website showcases a technology and digital services company that offers web development, portfolio creation, printing, graphic design, student IT solutions, technical support, and UI/UX design services.

## Features

- Multi-page responsive website with `index.html`, `about.html`, `services.html`, and `contact.html`
- Dark professional theme with blue and orange accents
- Sticky navigation with mobile menu support
- Dark mode toggle with localStorage persistence
- Contact form with live validation for required fields, email format, and message length
- Scroll-to-top button for improved navigation
- Smooth scroll reveal animations for sections and cards
- Accessible semantic HTML and form labels
- Clean folder structure ready for deployment

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- Responsive Design with Flexbox and CSS Grid

## Setup Instructions

1. Clone or download the project files.
2. Open the project folder in Visual Studio Code or your preferred editor.
3. Open `index.html` in a browser, or use a local development server for best results.

## Folder Structure

```text
querycubix-softworks/
├── index.html
├── about.html
├── services.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
├── screenshots/
├── README.md
└── DOCUMENTATION.md
```

## JavaScript Features

- `themeToggle` toggles light/dark theme and stores the preference with `localStorage`
- `mobileToggle` opens and closes the mobile navigation menu
- `contact-form` validation checks required fields, email format, and message length
- `scrollTopButton` appears while scrolling and scrolls to top smoothly
- `revealOnScroll` adds animation classes as sections enter the viewport

## Responsive Design Explanation

The website uses CSS Grid and Flexbox to adapt layout for desktop, tablet, and mobile. Media queries adjust navigation, card layouts, and text sizes under `768px` for reliable mobile performance.

## Screenshots

Add screenshots of the website in the `screenshots/` directory. Use the following sections to describe each:

- Home page hero and services
- About page company details
- Services page pricing and cards
- Contact page form and information

## Deployment Instructions

### GitHub Pages
1. Commit all project files to a GitHub repository.
2. In the repository settings, choose `Pages`.
3. Set the source branch to `main` or `master` and select the root folder.
4. Save the settings and refresh until the site URL appears.

### Netlify
1. Create a Netlify account.
2. Connect the GitHub repository or drag the project folder into Netlify.
3. Choose the site settings and deploy from the root folder.
4. Access the live site URL provided by Netlify.

## Live Demo

Once deployed, your live site will be available from the URL provided by GitHub Pages or Netlify.

## Author

Querycubix Softworks — built as a professional internship project with clean, beginner-friendly HTML, CSS, and JavaScript.
