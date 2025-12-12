import { Component } from '@angular/core';
import { WeatherSearch } from '../components/weather-search/weather-search';
import { WeatherDisplay } from '../components/weather-display/weather-display';
import { WeatherForecast } from '../components/weather-forecast/weather-forecast';
import { Favorites } from '../components/favorites/favorites';

@Component({
  selector: 'app-weather',
  imports: [WeatherSearch, WeatherDisplay, WeatherForecast, Favorites],
  templateUrl: './weather.html',
  styleUrl: './weather.css',
})
export class Weather {

}
