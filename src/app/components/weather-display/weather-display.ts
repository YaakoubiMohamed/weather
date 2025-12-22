import { Component, inject, computed } from '@angular/core';
import { WeatherService } from '../../services/weather';
import { DatePipe, DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-weather-display',
  imports: [DatePipe, DecimalPipe],
  templateUrl: './weather-display.html',
  styleUrl: './weather-display.css',
})
export class WeatherDisplay {
  weatherService = inject(WeatherService);

  // Computed signals for template
  weather = this.weatherService.currentWeather;
  isLoading = this.weatherService.isLoading;
  error = this.weatherService.error;

  // Check if current city is favorite
  isFavorite = computed(() => {
    const weather = this.weather();
    return weather ? this.weatherService.isFavorite(weather.name) : false;
  });

  getIconUrl(iconCode: string): string {
    return this.weatherService.getIconUrl(iconCode);
  }

  toggleFavorite(): void {
    const weather = this.weather();
    if (!weather) return;

    if (this.isFavorite()) {
      this.weatherService.removeFavorite(weather.name);
    } else {
      this.weatherService.addFavorite(weather.name);
    }
  }

  formatTime(timestamp: number): Date {
    return new Date(timestamp * 1000);
  }
}
