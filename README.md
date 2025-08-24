# Vite SPA Boilerplate

A modern Single Page Application (SPA) boilerplate built with Vite for fast development and optimized production builds.

## Features

- ⚡️ Lightning fast HMR (Hot Module Replacement)
- 📦 Optimized build with Rollup
- 🎨 CSS support with PostCSS
- 🚀 Fast development server
- 📱 Mobile-responsive setup ready
- 🛠️ Modern JavaScript (ES6+)

## Prerequisites

- Node.js (v14.18+ or 16+)
- npm or yarn or pnpm

## Getting Started

### Installation

Clone the repository:

```bash
git clone https://github.com/Yosi2377/vite-spa-boilerplate.git
cd vite-spa-boilerplate
```

Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

### Development

Start the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

The application will be available at `http://localhost:5173`

### Build

Build for production:

```bash
npm run build
# or
yarn build
# or
pnpm build
```

The production-ready files will be in the `dist` directory.

### Preview

Preview the production build locally:

```bash
npm run preview
# or
yarn preview
# or
pnpm preview
```

## Project Structure

```
vite-spa-boilerplate/
├── public/           # Static assets
├── src/              # Source code
│   ├── main.js       # Application entry point
│   ├── style.css     # Global styles
│   └── ...           # Additional components and modules
├── index.html        # HTML entry point
├── package.json      # Project dependencies and scripts
├── vite.config.js    # Vite configuration (if needed)
└── README.md         # Project documentation
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## Customization

### Vite Configuration

You can customize the Vite configuration by creating a `vite.config.js` file in the root directory:

```javascript
import { defineConfig } from 'vite'

export default defineConfig({
  // Your custom configuration
})
```

### Environment Variables

Create a `.env` file in the root directory to define environment variables:

```
VITE_API_URL=https://api.example.com
```

Access them in your code:

```javascript
console.log(import.meta.env.VITE_API_URL)
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For support, please open an issue in the GitHub repository.

---

Built with ❤️ using [Vite](https://vitejs.dev/)