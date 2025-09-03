# Weather Now - React Weather Application

A modern, responsive weather application built for outdoor enthusiasts to quickly check current weather conditions and forecasts using the Open-Meteo API.

## Features

- **Real-time Weather Data**: Get current weather conditions for any city worldwide
- **7-Day Forecast**: View extended weather forecasts to plan outdoor activities
- **City Search**: Fast and intuitive city search with autocomplete suggestions
- **Recent Searches**: Quick access to previously searched locations
- **Responsive Design**: Optimized for both desktop and mobile devices
- **Dark/Light Theme**: Toggle between themes for comfortable viewing
- **Error Handling**: Graceful error handling for network issues and invalid searches
- **No Authentication**: Uses public Open-Meteo API requiring no registration

## Technology Stack

### Frontend
- **React** with JavaScript (as strictly requested)
- **Tailwind CSS** for styling
- **Wouter** for routing
- **TanStack Query** for data fetching and caching
- **Lucide React** for icons
- **Shadcn/ui** for UI components

### Backend
- **Node.js** with Express.js
- **Open-Meteo API** for weather data
- **TypeScript** for type safety
- **In-memory storage** for search history

## API Integration

The application integrates with two Open-Meteo APIs:

1. **Geocoding API**: For city search and location resolution
   - Endpoint: `https://geocoding-api.open-meteo.com/v1/search`
   - No authentication required

2. **Weather Forecast API**: For current weather and forecast data
   - Endpoint: `https://api.open-meteo.com/v1/forecast`
   - Provides current conditions and 7-day forecast

## Setup Instructions

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd weather-now
