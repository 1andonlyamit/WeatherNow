import { Cloud, Sun, CloudRain, Wind, Droplets, Gauge, Eye } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { CurrentWeather } from "@shared/schema";

interface CurrentWeatherProps {
  weather: CurrentWeather;
  city: string;
  country: string;
}

export function CurrentWeatherDisplay({ weather, city, country }: CurrentWeatherProps) {
  const getWeatherIcon = (condition: string) => {
    const lowerCondition = condition.toLowerCase();
    
    if (lowerCondition.includes("clear") || lowerCondition.includes("sunny")) {
      return <Sun className="w-12 h-12 text-primary" />;
    } else if (lowerCondition.includes("rain") || lowerCondition.includes("drizzle")) {
      return <CloudRain className="w-12 h-12 text-primary" />;
    } else if (lowerCondition.includes("cloud")) {
      return <Cloud className="w-12 h-12 text-primary" />;
    } else {
      return <Sun className="w-12 h-12 text-primary" />;
    }
  };

  const getUVLevel = (uvIndex: number): string => {
    if (uvIndex <= 2) return "Low";
    if (uvIndex <= 5) return "Moderate";
    if (uvIndex <= 7) return "High";
    if (uvIndex <= 10) return "Very High";
    return "Extreme";
  };

  const formatTimestamp = (timestamp: string): string => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffMinutes < 1) return "Just now";
    if (diffMinutes < 60) return `${diffMinutes} minute${diffMinutes === 1 ? "" : "s"} ago`;
    
    const diffHours = Math.floor(diffMinutes / 60);
    if (diffHours < 24) return `${diffHours} hour${diffHours === 1 ? "" : "s"} ago`;
    
    return date.toLocaleDateString();
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Main weather card */}
      <Card className="shadow-lg border border-border overflow-hidden">
        <CardContent className="p-6 md:p-8">
          {/* Location and timestamp */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-semibold text-foreground" data-testid="text-current-location">
                {city}, {country}
              </h2>
              <p className="text-muted-foreground" data-testid="text-last-updated">
                Updated {formatTimestamp(weather.timestamp)}
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-muted-foreground" />
            </div>
          </div>

          {/* Main weather display */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              {/* Weather icon */}
              <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center">
                {getWeatherIcon(weather.condition)}
              </div>
              
              {/* Temperature and condition */}
              <div>
                <div className="text-5xl font-bold text-foreground" data-testid="text-current-temperature">
                  {weather.temperature}°C
                </div>
                <div className="text-xl text-muted-foreground" data-testid="text-current-condition">
                  {weather.condition}
                </div>
              </div>
            </div>
            
            {/* Feels like */}
            <div className="text-right">
              <div className="text-sm text-muted-foreground">Feels like</div>
              <div className="text-2xl font-medium text-foreground" data-testid="text-feels-like">
                {weather.feelsLike}°C
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Weather details grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Humidity */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                <Droplets className="w-5 h-5 text-accent" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Humidity</div>
                <div className="text-lg font-semibold" data-testid="text-humidity">
                  {weather.humidity}%
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Wind Speed */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
                <Wind className="w-5 h-5 text-secondary" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Wind</div>
                <div className="text-lg font-semibold" data-testid="text-wind-speed">
                  {weather.windSpeed} km/h
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Pressure */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Gauge className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Pressure</div>
                <div className="text-lg font-semibold" data-testid="text-pressure">
                  {weather.pressure} hPa
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* UV Index */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-destructive/10 rounded-lg flex items-center justify-center">
                <Sun className="w-5 h-5 text-destructive" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">UV Index</div>
                <div className="text-lg font-semibold" data-testid="text-uv-index">
                  {weather.uvIndex} {getUVLevel(weather.uvIndex)}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function MapPin({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
    </svg>
  );
}
