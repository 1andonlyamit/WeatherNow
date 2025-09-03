import { Cloud, Sun, CloudRain, CloudSnow } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { DailyForecast } from "@shared/schema";

interface WeatherForecastProps {
  forecast: DailyForecast[];
}

export function WeatherForecast({ forecast }: WeatherForecastProps) {
  const getWeatherIcon = (condition: string) => {
    const lowerCondition = condition.toLowerCase();
    
    if (lowerCondition.includes("clear") || lowerCondition.includes("sunny")) {
      return <Sun className="w-6 h-6 text-primary" />;
    } else if (lowerCondition.includes("rain") || lowerCondition.includes("drizzle")) {
      return <CloudRain className="w-6 h-6 text-primary" />;
    } else if (lowerCondition.includes("snow")) {
      return <CloudSnow className="w-6 h-6 text-primary" />;
    } else if (lowerCondition.includes("cloud")) {
      return <Cloud className="w-6 h-6 text-primary" />;
    } else {
      return <Sun className="w-6 h-6 text-primary" />;
    }
  };

  return (
    <Card className="shadow-lg border border-border overflow-hidden">
      <CardContent className="p-6">
        <h3 className="text-xl font-semibold text-foreground mb-4" data-testid="text-forecast-title">
          7-Day Forecast
        </h3>
        
        <div className="space-y-3">
          {forecast.map((day, index) => (
            <div
              key={day.date}
              className="flex items-center justify-between py-3 border-b border-border last:border-b-0"
              data-testid={`forecast-day-${index}`}
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 text-sm font-medium text-muted-foreground" data-testid={`text-day-${index}`}>
                  {day.day}
                </div>
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  {getWeatherIcon(day.condition)}
                </div>
                <div className="text-sm text-muted-foreground" data-testid={`text-condition-${index}`}>
                  {day.condition}
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-sm text-muted-foreground" data-testid={`text-min-temp-${index}`}>
                  {day.minTemp}°
                </span>
                <span className="text-lg font-semibold" data-testid={`text-max-temp-${index}`}>
                  {day.maxTemp}°
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
