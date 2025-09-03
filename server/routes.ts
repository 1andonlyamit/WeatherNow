import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertWeatherSearchSchema, type GeocodingResult, type WeatherData, type CurrentWeather, type DailyForecast } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Geocoding endpoint to search for cities
  app.get("/api/geocoding", async (req, res) => {
    try {
      const { q } = req.query;
      
      if (!q || typeof q !== "string") {
        return res.status(400).json({ error: "Query parameter 'q' is required" });
      }

      const response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=5&language=en&format=json`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch geocoding data");
      }

      const data = await response.json();
      const results: GeocodingResult[] = data.results || [];
      
      res.json({ results });
    } catch (error) {
      console.error("Geocoding error:", error);
      res.status(500).json({ error: "Failed to search for cities" });
    }
  });

  // Weather data endpoint
  app.get("/api/weather", async (req, res) => {
    try {
      const { lat, lon, city, country } = req.query;
      
      if (!lat || !lon || typeof lat !== "string" || typeof lon !== "string") {
        return res.status(400).json({ error: "Latitude and longitude are required" });
      }

      const latitude = parseFloat(lat);
      const longitude = parseFloat(lon);

      if (isNaN(latitude) || isNaN(longitude)) {
        return res.status(400).json({ error: "Invalid latitude or longitude" });
      }

      // Fetch current weather and forecast data from Open-Meteo
      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,pressure_msl,surface_pressure,wind_speed_10m,wind_direction_10m,wind_gusts_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,daylight_duration,sunshine_duration,uv_index_max,precipitation_sum,rain_sum,showers_sum,snowfall_sum,precipitation_hours,precipitation_probability_max,wind_speed_10m_max,wind_gusts_10m_max,wind_direction_10m_dominant&timezone=auto&forecast_days=7`
      );

      if (!weatherResponse.ok) {
        throw new Error("Failed to fetch weather data");
      }

      const weatherData = await weatherResponse.json();
      
      // Map weather codes to conditions
      const getWeatherCondition = (code: number): string => {
        const weatherCodes: { [key: number]: string } = {
          0: "Clear sky",
          1: "Mainly clear",
          2: "Partly cloudy",
          3: "Overcast",
          45: "Fog",
          48: "Depositing rime fog",
          51: "Light drizzle",
          53: "Moderate drizzle",
          55: "Dense drizzle",
          56: "Light freezing drizzle",
          57: "Dense freezing drizzle",
          61: "Slight rain",
          63: "Moderate rain",
          65: "Heavy rain",
          66: "Light freezing rain",
          67: "Heavy freezing rain",
          71: "Slight snow fall",
          73: "Moderate snow fall",
          75: "Heavy snow fall",
          77: "Snow grains",
          80: "Slight rain showers",
          81: "Moderate rain showers",
          82: "Violent rain showers",
          85: "Slight snow showers",
          86: "Heavy snow showers",
          95: "Thunderstorm",
          96: "Thunderstorm with slight hail",
          99: "Thunderstorm with heavy hail"
        };
        return weatherCodes[code] || "Unknown";
      };

      // Format current weather
      const current: CurrentWeather = {
        temperature: Math.round(weatherData.current.temperature_2m),
        condition: getWeatherCondition(weatherData.current.weather_code),
        feelsLike: Math.round(weatherData.current.apparent_temperature),
        humidity: weatherData.current.relative_humidity_2m,
        windSpeed: Math.round(weatherData.current.wind_speed_10m),
        windDirection: weatherData.current.wind_direction_10m,
        pressure: Math.round(weatherData.current.pressure_msl),
        uvIndex: weatherData.daily.uv_index_max[0] || 0,
        visibility: 10, // Open-Meteo doesn't provide visibility, using default
        timestamp: new Date().toISOString(),
      };

      // Format 7-day forecast
      const forecast: DailyForecast[] = weatherData.daily.time.slice(0, 7).map((date: string, index: number) => {
        const dayDate = new Date(date);
        const today = new Date();
        let day: string;
        
        if (index === 0) {
          day = "Today";
        } else if (index === 1) {
          day = "Tomorrow";
        } else {
          day = dayDate.toLocaleDateString("en-US", { weekday: "short" });
        }

        return {
          date,
          day,
          maxTemp: Math.round(weatherData.daily.temperature_2m_max[index]),
          minTemp: Math.round(weatherData.daily.temperature_2m_min[index]),
          condition: getWeatherCondition(weatherData.daily.weather_code[index]),
          precipitation: weatherData.daily.precipitation_sum[index] || 0,
          windSpeed: Math.round(weatherData.daily.wind_speed_10m_max[index]),
        };
      });

      const result: WeatherData = {
        city: (city as string) || "Unknown",
        country: (country as string) || "Unknown",
        latitude,
        longitude,
        current,
        forecast,
      };

      // Store search in memory for recent searches
      if (city && country) {
        try {
          await storage.addWeatherSearch({
            city: city as string,
            country: country as string,
            latitude,
            longitude,
          });
        } catch (error) {
          console.error("Error storing weather search:", error);
          // Don't fail the request if storage fails
        }
      }

      res.json(result);
    } catch (error) {
      console.error("Weather API error:", error);
      res.status(500).json({ error: "Failed to fetch weather data" });
    }
  });

  // Recent searches endpoint
  app.get("/api/recent-searches", async (req, res) => {
    try {
      const searches = await storage.getRecentSearches(5);
      res.json({ searches });
    } catch (error) {
      console.error("Recent searches error:", error);
      res.status(500).json({ error: "Failed to fetch recent searches" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
