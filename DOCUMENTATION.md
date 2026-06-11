# Internship Documentation for Querycubix Softworks Website

## 1. Project Overview

This project is a modern business website for Querycubix Softworks. It includes a homepage, about page, services page, and contact page built with HTML, CSS, and JavaScript only. The design is responsive, professional, and optimized for desktop and mobile.

## 2. Project Objectives

- Create a multi-page website with clear navigation.
- Implement responsive layouts using CSS Grid and Flexbox.
- Add interactive JavaScript features including dark mode, mobile menu, and form validation.
- Maintain clean code that is beginner-friendly.
- Provide documentation and deployment-ready structure.

## 3. Business Concept

Querycubix Softworks provides digital services for businesses and students. Services include web development, portfolio design, printing, graphic design, technical support, and student IT solutions.

## 4. Website Architecture

The website is divided into four HTML pages:
- `index.html` — Home page with hero, services preview, why choose us, testimonials, and footer.
- `about.html` — Company introduction, mission, vision, technologies, skills, and team.
- `services.html` — Service cards, pricing packages, feature list, and call to action.
- `contact.html` — Contact form, information block, social links, and map placeholder.

CSS and JavaScript are external files:
- `css/style.css`
- `js/script.js`

## 5. Technologies Used

- HTML5 for semantic structure
- CSS3 for responsive styling and animations
- JavaScript for interactivity and form handling
- Google Fonts for typography

## 6. HTML Structure Explanation

Each page uses semantic HTML with sections, headings, navigation, footer, and forms. The navigation uses accessible links, and buttons include `aria-label` attributes. The contact form includes labels attached to inputs for better accessibility.

## 7. CSS Concepts Used

- CSS variables for consistent theming
- Dark and light theme states using `body.light-mode`
- Flexbox for header layout, buttons, and info cards
- CSS Grid for responsive content layout across sections
- Hover effects, card lift animation, and transitions for user interaction
- Media queries for responsive breakpoints, especially at `768px`

## 8. JavaScript Features Implemented

- Dark mode toggle with `localStorage` persistence
- Mobile navigation toggle using `classList.toggle()`
- Contact form validation with real-time error feedback
- Scroll-to-top button with smooth scrolling
- Reveal animations triggered during scroll
- Dynamic DOM updates for social links and year text

## 9. Form Validation Logic

The contact form validation checks:
- Required fields are not empty
- Email is in a valid format
- Message has at least 20 characters

Invalid fields show error text and red borders. A success message appears after valid submission.

## 10. Responsive Design Strategy

The site uses a mobile-first structure and expands with CSS Grid. At smaller widths, navigation collapses into a mobile menu, content stacks vertically, and buttons grow full width when needed.

## 11. Accessibility Considerations

- Semantic HTML elements such as `header`, `nav`, `main`, `section`, and `footer`
- Form labels are associated with input fields
- `aria-label` attributes on buttons and interactive elements
- High contrast accent colors and readable typography
- Keyboard-friendly navigation and clear focus states

## 12. Deployment Process

To deploy the project:
1. Upload the files to a code hosting service like GitHub.
2. Enable GitHub Pages in repository settings and set source to the root branch.
3. For Netlify, connect the repository or drag the folder into Netlify.
4. Deploy from the root directory and access the published URL.

## 13. Testing and Debugging

Test across devices to confirm:
- Navigation links work on all pages
- Mobile menu opens and closes
- Dark mode persists after refresh
- Scroll-to-top button appears and works
- Contact form validation catches errors and shows success
- Layout remains readable at tablet and mobile sizes

## 14. Challenges Faced

- Creating polished interactivity without frameworks
- Ensuring consistent responsive behavior across multiple pages
- Writing expressive but beginner-friendly CSS and JavaScript

## 15. Learning Outcomes

- Strengthened skills in vanilla HTML, CSS, and JavaScript
- Applied responsive design principles and accessibility best practices
- Built a complete website from structure to interaction logic

## 16. Conclusion

This internship project delivers a complete, modern business website ready for deployment. The website is polished, functional, responsive, and aligned with the Querycubix Softworks brand direction.
