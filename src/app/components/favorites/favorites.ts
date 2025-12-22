import { Component, inject } from '@angular/core';
import { WeatherService } from '../../services/weather';

@Component({
  selector: 'app-favorites',
  imports: [],
  templateUrl: './favorites.html',
  styleUrl: './favorites.css',
})
export class Favorites {
  weatherService = inject(WeatherService);

  favorites = this.weatherService.favorites;

  // Popular cities to show as quick access
  popularCities = ['Paris', 'London', 'New York', 'Tokyo', 'Sydney'];

  searchCity(city: string): void {
    this.weatherService.isLoading.set(true);
    this.weatherService.error.set(null);

    this.weatherService.searchCity(city).subscribe({
      next: (data) => {
        this.weatherService.currentWeather.set(data);
      },
      error: () => {
        this.weatherService.error.set('Impossible de charger les données.');
        this.weatherService.isLoading.set(false);
      }
    });

    this.weatherService.getForecast(city).subscribe({
      next: (data) => {
        this.weatherService.forecast.set(data);
        this.weatherService.isLoading.set(false);
      },
      error: () => {
        this.weatherService.isLoading.set(false);
      }
    });
  }

  removeFavorite(city: string, event: Event): void {
    event.stopPropagation();
    this.weatherService.removeFavorite(city);
  }
}
