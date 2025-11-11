# Essay Architects - College Essay Coaching Website

A modern, responsive website for Helena Bresnick's college essay coaching services. Built with React, Vite, and Tailwind CSS.

## Features

- **Single-Page Application (SPA)** with client-side navigation
- **Fully Responsive Design** works on desktop, tablet, and mobile
- **Multiple Pages:**
  - Home - Main landing page with overview
  - About - Background and coaching philosophy
  - Services - Detailed pricing and packages
  - Process - Step-by-step coaching workflow
  - FAQ - Common questions
  - Contact - Contact form and information
- **Modern UI** with Tailwind CSS styling
- **Lucide Icons** for professional iconography

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm (comes with Node.js)

### Installation

Dependencies are already installed. If you need to reinstall them:

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

This will start the website at `http://localhost:5173` (or another port if 5173 is in use).

The development server includes:
- Hot Module Replacement (HMR) for instant updates
- Fast refresh for React components
- Detailed error messages

### Build for Production

Create an optimized production build:

```bash
npm run build
```

The built files will be in the `dist` directory, ready to deploy.

### Preview Production Build

Test the production build locally:

```bash
npm run preview
```

## Project Structure

```
helenawebsite/
├── src/
│   ├── App.jsx           # Main React component with all pages
│   ├── main.jsx          # Entry point
│   └── index.css         # Tailwind CSS imports and global styles
├── public/               # Static assets
├── index.html            # HTML template
├── package.json          # Dependencies and scripts
├── vite.config.js        # Vite configuration
├── tailwind.config.js    # Tailwind CSS configuration
└── postcss.config.js     # PostCSS configuration
```

## Customization

### Update Contact Information

Edit the contact details in `src/App.jsx`:
- Email: Search for `helena@essayarchitects.com`
- Phone: Search for `617-555-0123`

### Modify Pricing

Update pricing in the `ServicesPage` and `HomePage` components in `src/App.jsx`.

### Add/Edit Content

All content is in the `src/App.jsx` file, organized by page components:
- `HomePage()`
- `AboutPage()`
- `ServicesPage()`
- `ProcessPage()`
- `FAQPage()`
- `ContactPage()`

### Styling

The site uses Tailwind CSS utility classes. Modify classes directly in `src/App.jsx` or extend the theme in `tailwind.config.js`.

## Deployment

This site can be deployed to various platforms:

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

### GitHub Pages, Cloudflare Pages, etc.
Simply upload the contents of the `dist` directory after running `npm run build`.

## Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library
- **PostCSS** - CSS processing

## Browser Support

Modern browsers including:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## License

Private project for Helena Bresnick Essay Coaching.
