import { useState } from "react";
import { Cloud, RefreshCw, AlertTriangle, X } from "lucide-react";
import { WeatherSearch } from "@/components/weather-search";
import { CurrentWeatherDisplay } from "@/components/current-weather";
import { WeatherForecast } from "@/components/weather-forecast";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useQuery } from "@tanstack/react-query";
import { getWeatherData } from "@/lib/weather-api";
import type { GeocodingResult, WeatherData } from "@shared/schema";

export default function Home() {
  const [selectedLocation, setSelectedLocation] = useState<GeocodingResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Weather data query
  const {
    data: weatherData,
    isLoading,
    refetch,
    error: queryError,
  } = useQuery({
    queryKey: ["/api/weather", selectedLocation?.latitude, selectedLocation?.longitude],
    queryFn: () =>
      selectedLocation
        ? getWeatherData(
            selectedLocation.latitude,
            selectedLocation.longitude,
            selectedLocation.name,
            selectedLocation.country
          )
        : Promise.reject(new Error("No location selected")),
    enabled: !!selectedLocation,
  });

  const handleLocationSelect = (location: GeocodingResult) => {
    setSelectedLocation(location);
    setError(null);
  };

  const handleRefresh = () => {
    if (selectedLocation) {
      refetch();
    }
  };

  const handleCloseError = () => {
    setError(null);
  };

  // Handle query errors
  const displayError = error || (queryError && "Failed to fetch weather data. Please try again.");

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-accent/10">
      {/* Header */}
      <header className="bg-card/80 backdrop-blur-sm border-b border-border sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Cloud className="w-5 h-5 text-primary-foreground" />
              </div>
              <h1 className="text-2xl font-bold text-foreground" data-testid="text-app-title">
                Weather Now
              </h1>
            </div>
            
            <div className="flex items-center space-x-2">
              {selectedLocation && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleRefresh}
                  disabled={isLoading}
                  data-testid="button-refresh-weather"
                  className="p-2"
                >
                  <RefreshCw className={`w-5 h-5 ${isLoading ? "animate-spin" : ""}`} />
                  <span className="sr-only">Refresh weather</span>
                </Button>
              )}
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="container mx-auto px-4 py-8">
        {/* Search section */}
        <section className="mb-8">
          <WeatherSearch onLocationSelect={handleLocationSelect} isLoading={isLoading} />
        </section>

        {/* Error display */}
        {displayError && (
          <div className="max-w-md mx-auto mb-8">
            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription className="flex items-center justify-between">
                <span data-testid="text-error-message">{displayError}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleCloseError}
                  data-testid="button-close-error"
                  className="ml-2 p-1 h-auto"
                >
                  <X className="w-4 h-4" />
                </Button>
              </AlertDescription>
            </Alert>
          </div>
        )}

        {/* Loading state */}
        {isLoading && selectedLocation && (
          <div className="max-w-md mx-auto text-center" data-testid="loading-weather">
            <div className="inline-flex items-center px-4 py-2 font-medium text-muted-foreground">
              <div className="animate-spin -ml-1 mr-3 h-5 w-5 border-2 border-primary border-t-transparent rounded-full" />
              Loading weather data...
            </div>
          </div>
        )}

        {/* Weather display */}
        {weatherData && !isLoading && (
          <div className="space-y-6">
            <CurrentWeatherDisplay
              weather={weatherData.current}
              city={weatherData.city}
              country={weatherData.country}
            />
            <WeatherForecast forecast={weatherData.forecast} />
          </div>
        )}

        {/* Empty state */}
        {!selectedLocation && !isLoading && (
          <div className="max-w-md mx-auto text-center py-12" data-testid="empty-state">
            <div className="w-16 h-16 bg-muted/50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Cloud className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">
              Search for a city to get started
            </h3>
            <p className="text-muted-foreground">
              Enter a city name above to view current weather conditions and forecast
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-card/50 border-t border-border mt-12">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              Weather data provided by Open-Meteo API • Built for outdoor enthusiasts
            </p>
            {weatherData && (
              <div className="flex items-center justify-center space-x-4 mt-2">
                <span className="text-xs text-muted-foreground" data-testid="text-footer-last-updated">
                  Last updated: {new Date(weatherData.current.timestamp).toLocaleTimeString()}
                </span>
              </div>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
