import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../environments/envirement';
import { Observable, map } from 'rxjs';

// Weather data interfaces
export interface WeatherData {
  name: string;
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
    pressure: number;
    temp_min: number;
    temp_max: number;
  };
  weather: Array<{
    id: number;
    main: string;
    description: string;
    icon: string;
  }>;
  wind: {
    speed: number;
  };
  sys: {
    country: string;
    sunrise: number;
    sunset: number;
  };
  dt: number;
}

export interface ForecastItem {
  dt: number;
  main: {
    temp: number;
    temp_min: number;
    temp_max: number;
    humidity: number;
  };
  weather: Array<{
    id: number;
    main: string;
    description: string;
    icon: string;
  }>;
  dt_txt: string;
}

export interface ForecastData {
  list: ForecastItem[];
  city: {
    name: string;
    country: string;
  };
}

// City suggestion interface
export interface CitySuggestion {
  name: string;
  country: string;
  state?: string;
  lat: number;
  lon: number;
}

@Injectable({
  providedIn: 'root',
})
export class WeatherService {
  private http = inject(HttpClient);

  // API Configuration
  private readonly API_KEY = environment.openWeatherMapApiKey;
  private readonly BASE_URL = 'https://api.openweathermap.org/data/2.5';
  private readonly GEO_URL = 'https://api.openweathermap.org/geo/1.0';

  // Signals for state management
  currentWeather = signal<WeatherData | null>(null);
  forecast = signal<ForecastItem[]>([]);
  isLoading = signal(false);
  error = signal<string | null>(null);
  favorites = signal<string[]>(this.loadFavorites());

  // Search for city suggestions (autocomplete)
  searchCitySuggestions(query: string): Observable<CitySuggestion[]> {
    const url = `${this.GEO_URL}/direct`;
    const params = {
      q: query,
      limit: '5',
      appid: this.API_KEY
    };
    return this.http.get<CitySuggestion[]>(url, { params });
  }

  // Search for current weather
  searchCity(city: string): Observable<WeatherData> {
    const url = `${this.BASE_URL}/weather`;
    const params = {
      q: city,
      appid: this.API_KEY,
      units: 'metric',
      lang: 'fr'
    };
    return this.http.get<WeatherData>(url, { params });
  }

  // Get 5-day forecast
  getForecast(city: string): Observable<ForecastItem[]> {
    const url = `${this.BASE_URL}/forecast`;
    const params = {
      q: city,
      appid: this.API_KEY,
      units: 'metric',
      lang: 'fr'
    };

    return this.http.get<ForecastData>(url, { params }).pipe(
      map((data) => {
        // Get one forecast per day (at 12:00)
        const dailyForecasts = data.list.filter(item => 
          item.dt_txt.includes('12:00:00')
        );
        return dailyForecasts.slice(0, 5);
      })
    );
  }

  // Get weather icon URL
  getIconUrl(iconCode: string): string {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  }

  // Favorites management
  addFavorite(city: string): void {
    const current = this.favorites();
    if (!current.includes(city)) {
      const updated = [...current, city];
      this.favorites.set(updated);
      this.saveFavorites(updated);
    }
  }

  removeFavorite(city: string): void {
    const updated = this.favorites().filter(c => c !== city);
    this.favorites.set(updated);
    this.saveFavorites(updated);
  }

  isFavorite(city: string): boolean {
    return this.favorites().includes(city);
  }

  private loadFavorites(): string[] {
    const saved = localStorage.getItem('weatherFavorites');
    return saved ? JSON.parse(saved) : [];
  }

  private saveFavorites(cities: string[]): void {
    localStorage.setItem('weatherFavorites', JSON.stringify(cities));
  }
}
