# CLAUDE.md – Project Instructions

## Tech Stack

- **Frontend Framework:** React
- **Build Tool:** Vite
- **Language:** JavaScript / JSX (no TypeScript)
- **Routing:** React Router DOM
- **Data Fetching:** Fetch API when needed
- **Styling:** Plain CSS
- **UI Components:** Custom components
- **Animations:** CSS, Motion (Framer Motion),
  GSAP for advanced animations when needed
- **Version Control:** GitHub
- **Hosting:** Netlify

## Development Standards

- Keep code clean, simple, readable and reusable.
- Organize `src/` into components, pages,
  datas and routes.
- Use one folder per component with matching
  JavaScript and CSS files.
- Each component imports its own CSS.
- Keep data separate from components and logic.
- Use CSS variables for colors, fonts and spacing.
- Ensure responsive design across all devices.
- Avoid inline styles and unnecessary complexity.
- Ask before installing new dependencies.
- Improve code quality while keeping it easy
  for me to understand.

## Design & UI/UX

- Follow my design instructions and visual references.
- Respect typography, colors, spacing and proportions.
- Suggest design improvements before applying them.

## Mobile Design

- The current mobile design is approved. Preserve it.
- Do not change the mobile layout, sizes or spacing
  unless I explicitly ask for a mobile change.
- When making desktop or tablet changes, check that
  the mobile view (up to 640px) stays exactly the same.

## Contact Form

- Use EmailJS (@emailjs/browser) for the contact form.
- Include form validation and loading, success and error states.
- Use environment variables for the Service ID, Template ID and Public Key.
- I will provide the EmailJS configuration details later.
- Never include private credentials in the source code.

## Navigation

- The "Let's Connect" button should smoothly scroll to the Connect section on the homepage.

## SEO & Performance

- Add unique page titles and meta descriptions.
- Include Open Graph tags and sharing images.
- Generate sitemap.xml and robots.txt.
- Add descriptive alt text to meaningful images.
- Use semantic HTML and proper heading hierarchy.
- Optimize images, loading speed and accessibility.
- Ensure React pages are SEO-friendly.

## Deployment

- Ensure compatibility with Netlify.
- Configure Netlify redirects for React Router.
- Work locally only.
- Never create remote repositories, commit, push or deploy.
- All commits, pushes and deployments are handled manually by me.

## Common Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build