import { apiRequest } from "./queryClient";
import type { WeatherData, GeocodingResult } from "@shared/schema";

export interface GeocodingResponse {
  results: GeocodingResult[];
}

export interface RecentSearchesResponse {
  searches: Array<{
    id: string;
    city: string;
    country: string;
    latitude: number;
    longitude: number;
    searched_at: Date | null;
  }>;
}

export async function searchCities(query: string): Promise<GeocodingResult[]> {
  const response = await apiRequest("GET", `/api/geocoding?q=${encodeURIComponent(query)}`);
  const data: GeocodingResponse = await response.json();
  return data.results;
}

export async function getWeatherData(
  latitude: number,
  longitude: number,
  city: string,
  country: string
): Promise<WeatherData> {
  const response = await apiRequest(
    "GET",
    `/api/weather?lat=${latitude}&lon=${longitude}&city=${encodeURIComponent(city)}&country=${encodeURIComponent(country)}`
  );
  return response.json();
}

export async function getRecentSearches(): Promise<RecentSearchesResponse> {
  const response = await apiRequest("GET", "/api/recent-searches");
  return response.json();
}
