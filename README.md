# 🛒 FreshMarket - Modern Grocery E-commerce Platform

A full-stack Next.js application for a modern grocery delivery service with advanced features like real-time cart management, user authentication, product search, and responsive design.

![FreshMarket Logo](public/placeholder-logo.svg)

## ✨ Features

### 🛍️ Core E-commerce Features
- **Product Catalog** - Browse and search through fresh groceries
- **Shopping Cart** - Real-time cart management with persistent storage
- **User Authentication** - Secure login/register with OTP verification
- **Product Categories** - Organized product browsing by categories
- **Flash Sales** - Time-limited offers and promotions
- **Featured Products** - Curated product recommendations

### 🎨 Modern UI/UX
- **Responsive Design** - Mobile-first approach with Tailwind CSS
- **Dark/Light Mode** - Theme switching with system preference detection
- **Interactive Components** - Smooth animations with Framer Motion
- **Accessibility** - WCAG compliant with keyboard navigation
- **Modern UI Components** - Built with Radix UI primitives

### 🔧 Technical Features
- **Next.js 14** - Latest React framework with App Router
- **TypeScript** - Full type safety and better developer experience
- **Server Components** - Optimized performance with React Server Components
- **API Routes** - RESTful API endpoints for all functionality
- **Context Management** - React Context for state management
- **Form Handling** - React Hook Form with Zod validation

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm, yarn, or pnpm
- Docker (optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd freshMarket_v0.0.3
   ```

2. **Install dependencies**
   ```bash
   # Using npm
   npm install
   
   # Using pnpm (recommended)
   pnpm install
   
   # Using yarn
   yarn install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your configuration
   ```

4. **Start development server**
   ```bash
   npm run dev
   # or
   pnpm dev
   # or
   yarn dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🐳 Docker Setup

### Using Makefile (Recommended)
```bash
# Development with Docker
make docker-dev

# Production with Docker
make docker-prod

# Production with Nginx
make docker-nginx
```

### Using Docker Compose
```bash
# Development
docker-compose --profile dev up --build

# Production
docker-compose --profile prod up --build

# Production with Nginx
docker-compose --profile nginx up --build
```

## 📁 Project Structure

```
freshMarket_v0.0.3/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── auth/         # Authentication endpoints
│   │   ├── cart/         # Cart management
│   │   ├── categories/   # Category management
│   │   ├── products/     # Product management
│   │   └── offers/       # Offers and promotions
│   ├── categories/       # Categories page
│   ├── product/          # Product detail pages
│   ├── profile/          # User profile
│   └── search/           # Search functionality
├── components/           # React components
│   ├── auth/            # Authentication components
│   ├── cart/            # Cart components
│   ├── layout/          # Layout components
│   ├── product/         # Product components
│   ├── sections/        # Page sections
│   └── ui/              # Reusable UI components
├── contexts/            # React contexts
├── hooks/              # Custom React hooks
├── lib/                # Utility libraries
├── public/             # Static assets
└── styles/             # Global styles
```

## 🛠️ Available Scripts

### Development
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

### Using Makefile
```bash
make help            # Show all available commands
make install         # Install dependencies
make dev            # Start development server
make build          # Build for production
make start          # Start production server
make test           # Run tests
make lint           # Run linting
make clean          # Clean build artifacts
```

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file in the root directory:

```env
# Application
NODE_ENV=development
NEXT_TELEMETRY_DISABLED=1

# Database (if using external database)
DATABASE_URL=your_database_url

# Authentication
JWT_SECRET=your_jwt_secret
NEXTAUTH_SECRET=your_nextauth_secret

# External APIs (if applicable)
API_BASE_URL=your_api_base_url
```

### Next.js Configuration
The application uses a custom `next.config.mjs` with:
- ESLint and TypeScript errors ignored during builds
- Unoptimized images for better compatibility
- Standalone output for Docker deployment

## 🎨 UI Components

### Built with Radix UI
- **Accessible** - WCAG compliant components
- **Customizable** - Easy to theme and style
- **Unstyled** - Full control over appearance
- **Composable** - Flexible component composition

### Key Components
- `ProductCard` - Product display with actions
- `CartDrawer` - Shopping cart interface
- `SearchBar` - Product search functionality
- `CategoryCard` - Category navigation
- `FilterSidebar` - Product filtering
- `SortDropdown` - Product sorting options

## 🔐 Authentication

### Features
- **Email/Password** - Traditional authentication
- **OTP Verification** - SMS/Email verification
- **Session Management** - Secure session handling
- **Protected Routes** - Route-level protection

### Implementation
- Context-based state management
- Local storage for persistence
- JWT token handling
- Automatic token refresh

## 🛒 Shopping Cart

### Features
- **Real-time Updates** - Instant cart synchronization
- **Persistent Storage** - Cart persists across sessions
- **Quantity Management** - Add/remove/update quantities
- **Price Calculation** - Automatic total calculation
- **Guest Cart** - Cart without account

### Implementation
- React Context for state management
- Local storage for persistence
- Optimistic updates for better UX
- Error handling and rollback

## 🔍 Search & Filtering

### Search Features
- **Full-text Search** - Search across product names and descriptions
- **Category Filtering** - Filter by product categories
- **Price Range** - Filter by price range
- **Sorting Options** - Sort by price, name, popularity
- **Search Suggestions** - Auto-complete search

### Implementation
- Client-side search with debouncing
- URL-based filter state
- Responsive search interface
- Search result highlighting

## 📱 Responsive Design

### Breakpoints
- **Mobile** - 320px and up
- **Tablet** - 768px and up
- **Desktop** - 1024px and up
- **Large Desktop** - 1280px and up

### Mobile Features
- Touch-friendly interactions
- Swipe gestures for carousels
- Mobile-optimized navigation
- Responsive images and layouts

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Configure environment variables
3. Deploy automatically on push

### Docker Deployment
```bash
# Build and run with Docker
make docker-build
make docker-run

# Or use Docker Compose
docker-compose --profile prod up --build
```

### Manual Deployment
```bash
# Build the application
npm run build

# Start production server
npm start
```

## 🧪 Testing

### Running Tests
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Test Structure
- **Unit Tests** - Component and utility testing
- **Integration Tests** - API endpoint testing
- **E2E Tests** - Full user journey testing

## 📊 Performance

### Optimizations
- **Next.js Image Optimization** - Automatic image optimization
- **Code Splitting** - Automatic code splitting
- **Server Components** - Reduced client-side JavaScript
- **Static Generation** - Pre-rendered pages where possible
- **Caching** - Strategic caching implementation

### Monitoring
- **Web Vitals** - Core Web Vitals tracking
- **Performance Metrics** - Real-time performance monitoring
- **Error Tracking** - Comprehensive error logging

## 🔒 Security

### Security Features
- **Input Validation** - Zod schema validation
- **XSS Protection** - Content Security Policy
- **CSRF Protection** - Cross-site request forgery protection
- **Rate Limiting** - API rate limiting
- **Secure Headers** - Security headers implementation

### Best Practices
- Environment variable protection
- Secure authentication flows
- Input sanitization
- HTTPS enforcement
- Regular dependency updates

## 🤝 Contributing

### Development Workflow
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new features
5. Submit a pull request

### Code Standards
- TypeScript for type safety
- ESLint for code quality
- Prettier for code formatting
- Conventional commits for commit messages

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Next.js Team** - For the amazing React framework
- **Vercel** - For hosting and deployment platform
- **Radix UI** - For accessible component primitives
- **Tailwind CSS** - For utility-first CSS framework
- **Framer Motion** - For smooth animations

## 📞 Support

For support and questions:
- Create an issue on GitHub
- Check the documentation
- Review the troubleshooting guide

---

**Built with ❤️ using Next.js, TypeScript, and modern web technologies**
