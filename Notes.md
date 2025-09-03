# Weather Now Application

## Overview

Weather Now is a modern React-based weather application designed for outdoor enthusiasts to quickly check current weather conditions and forecasts. The application provides real-time weather data, 7-day forecasts, city search capabilities, and recent search history using the Open-Meteo API. It features a responsive design with dark/light theme support and requires no user authentication.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React with JavaScript**: Core frontend framework using functional components and hooks
- **Wouter**: Lightweight routing library for client-side navigation
- **TanStack Query**: Data fetching, caching, and synchronization with server state management
- **Tailwind CSS**: Utility-first CSS framework for responsive styling
- **Shadcn/ui Components**: Pre-built accessible UI components with Radix UI primitives
- **Lucide React**: Icon library for consistent iconography

### Backend Architecture
- **Node.js with Express**: RESTful API server handling weather data requests
- **TypeScript**: Type safety for server-side code
- **In-memory Storage**: Simple storage solution for search history using Map-based storage
- **Drizzle ORM**: Database toolkit configured for PostgreSQL with schema definitions
- **RESTful API Endpoints**: `/api/geocoding`, `/api/weather`, `/api/recent-searches`

### State Management
- **TanStack Query**: Handles server state, caching, and background updates
- **React Hooks**: Local component state management (useState, useEffect)
- **Custom Hooks**: Theme management (`useTheme`) and mobile detection (`useIsMobile`)

### UI/UX Architecture
- **Responsive Design**: Mobile-first approach with Tailwind CSS breakpoints
- **Theme System**: Dark/light mode toggle with localStorage persistence
- **Component-based**: Modular UI components for weather display, search, and forecasts
- **Error Handling**: Graceful error states and user feedback through toast notifications

### Data Flow
1. User searches for cities through geocoding API
2. Location selection triggers weather data fetch
3. Weather data displays current conditions and 7-day forecast
4. Search history stored in-memory for quick access
5. Real-time updates through query invalidation and refetching

## External Dependencies

### Weather APIs
- **Open-Meteo Geocoding API**: City search and location resolution (`https://geocoding-api.open-meteo.com/v1/search`)
- **Open-Meteo Weather API**: Current weather and forecast data (`https://api.open-meteo.com/v1/forecast`)

### Database
- **PostgreSQL**: Configured through Drizzle ORM for user data and search history persistence
- **Neon Database**: Serverless PostgreSQL provider integration

### Third-party Libraries
- **@radix-ui/react-***: Accessible component primitives for UI elements
- **class-variance-authority**: Dynamic class name generation for component variants
- **date-fns**: Date manipulation and formatting utilities
- **cmdk**: Command palette functionality for enhanced search experience

### Development Tools
- **Vite**: Build tool and development server with hot module replacement
- **TypeScript**: Type checking and enhanced developer experience
- **ESBuild**: Fast JavaScript bundler for production builds
- **Replit Integration**: Development environment with runtime error overlay and cartographer plugins