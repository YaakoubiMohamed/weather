import { Component, inject } from '@angular/core';
import { WeatherService } from '../../services/weather';
import { DatePipe, DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-weather-forecast',
  imports: [DatePipe, DecimalPipe],
  templateUrl: './weather-forecast.html',
  styleUrl: './weather-forecast.css',
})
export class WeatherForecast {
  weatherService = inject(WeatherService);

  forecast = this.weatherService.forecast;

  getIconUrl(iconCode: string): string {
    return this.weatherService.getIconUrl(iconCode);
  }

  formatDate(timestamp: number): Date {
    return new Date(timestamp * 1000);
  }
}
