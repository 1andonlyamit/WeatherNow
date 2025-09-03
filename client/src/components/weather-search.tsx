import { useState, useEffect } from "react";
import { Search, MapPin, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { searchCities, getRecentSearches } from "@/lib/weather-api";
import type { GeocodingResult } from "@shared/schema";

interface WeatherSearchProps {
  onLocationSelect: (location: GeocodingResult) => void;
  isLoading: boolean;
}

export function WeatherSearch({ onLocationSelect, isLoading }: WeatherSearchProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [debouncedQuery, setDebouncedQuery] = useState("");

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Search cities query
  const { data: searchResults = [], isLoading: isSearching } = useQuery({
    queryKey: ["/api/geocoding", debouncedQuery],
    queryFn: () => searchCities(debouncedQuery),
    enabled: debouncedQuery.length >= 2,
  });

  // Recent searches query
  const { data: recentSearches } = useQuery({
    queryKey: ["/api/recent-searches"],
    queryFn: getRecentSearches,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    setShowSuggestions(value.length >= 2);
  };

  const handleLocationSelect = (location: GeocodingResult) => {
    setSearchQuery(`${location.name}, ${location.country}`);
    setShowSuggestions(false);
    onLocationSelect(location);
  };

  const handleInputFocus = () => {
    if (searchQuery.length >= 2) {
      setShowSuggestions(true);
    }
  };

  const handleInputBlur = () => {
    // Delay hiding suggestions to allow for click events
    setTimeout(() => setShowSuggestions(false), 200);
  };

  return (
    <div className="relative max-w-md mx-auto">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="w-5 h-5 text-muted-foreground" />
        </div>
        <Input
          type="text"
          placeholder="Search for a city..."
          value={searchQuery}
          onChange={handleInputChange}
          onFocus={handleInputFocus}
          onBlur={handleInputBlur}
          disabled={isLoading}
          data-testid="input-city-search"
          className="w-full pl-10 pr-4 py-3 text-lg"
        />
        {(isSearching || isLoading) && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
            <div className="animate-spin w-4 h-4 border-2 border-primary border-t-transparent rounded-full" />
          </div>
        )}
      </div>

      {/* Search suggestions and recent searches */}
      {showSuggestions && (searchResults.length > 0 || recentSearches?.searches.length) && (
        <Card className="absolute top-full left-0 right-0 mt-2 z-50 shadow-lg">
          <CardContent className="p-2">
            {searchResults.length > 0 && (
              <div>
                <div className="px-2 py-1 text-xs font-medium text-muted-foreground border-b border-border mb-1">
                  Search Results
                </div>
                {searchResults.map((location) => (
                  <Button
                    key={`${location.latitude}-${location.longitude}`}
                    variant="ghost"
                    className="w-full justify-start p-2 h-auto"
                    onClick={() => handleLocationSelect(location)}
                    data-testid={`button-location-${location.id}`}
                  >
                    <MapPin className="w-4 h-4 mr-2 text-muted-foreground" />
                    <div className="text-left">
                      <div className="font-medium">{location.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {location.admin1 && `${location.admin1}, `}{location.country}
                      </div>
                    </div>
                  </Button>
                ))}
              </div>
            )}

            {searchQuery.length < 2 && recentSearches?.searches.length && (
              <div>
                <div className="px-2 py-1 text-xs font-medium text-muted-foreground border-b border-border mb-1">
                  Recent Searches
                </div>
                {recentSearches.searches.slice(0, 3).map((search) => (
                  <Button
                    key={search.id}
                    variant="ghost"
                    className="w-full justify-start p-2 h-auto"
                    onClick={() => handleLocationSelect({
                      id: parseInt(search.id),
                      name: search.city,
                      country: search.country,
                      latitude: search.latitude,
                      longitude: search.longitude,
                    })}
                    data-testid={`button-recent-${search.id}`}
                  >
                    <Clock className="w-4 h-4 mr-2 text-muted-foreground" />
                    <div className="text-left">
                      <div className="font-medium">{search.city}</div>
                      <div className="text-xs text-muted-foreground">{search.country}</div>
                    </div>
                  </Button>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
