# Resume Website

A modern, responsive resume website built with React, Vite, and TailwindCSS.

## Features

- 🎨 Modern and clean UI design
- 🌓 Dark/Light mode toggle
- 📱 Fully responsive (mobile, tablet, desktop)
- ⚡ Fast performance with Vite
- 🎯 Smooth scrolling navigation
- 📧 Contact form
- 💼 Projects showcase
- 🛠️ Skills section with progress bars

## Components

- **Navbar**: Fixed navigation with smooth scroll and mobile menu
- **Hero**: Eye-catching hero section with CTA buttons
- **About**: Personal introduction and what you do
- **Skills**: Technical skills with progress indicators
- **Projects**: Portfolio projects showcase
- **Contact**: Contact form and information

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Customization

1. **Personal Information**: Update the content in each component file:
   - `src/components/Hero.jsx` - Name, title, and description
   - `src/components/About.jsx` - About section content
   - `src/components/Skills.jsx` - Your skills and technologies
   - `src/components/Projects.jsx` - Your projects
   - `src/components/Contact.jsx` - Contact information

2. **Colors**: Modify the color scheme in `tailwind.config.js`

3. **Theme**: The dark/light mode toggle is handled automatically through the ThemeContext

## Technologies Used

- React 18
- Vite
- TailwindCSS
- PostCSS
- Autoprefixer

## License

MIT

