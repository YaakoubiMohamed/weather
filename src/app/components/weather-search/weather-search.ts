import { Component, inject, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { WeatherService, CitySuggestion } from '../../services/weather';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap, filter } from 'rxjs/operators';

@Component({
  selector: 'app-weather-search',
  imports: [FormsModule],
  templateUrl: './weather-search.html',
  styleUrl: './weather-search.css',
})
export class WeatherSearch {
  weatherService = inject(WeatherService);
  
  searchQuery = signal('');
  suggestions = signal<CitySuggestion[]>([]);
  showSuggestions = signal(false);
  
  // Subject for debouncing search input
  private searchSubject = new Subject<string>();
  
  // Output to notify parent when search is triggered
  searchTriggered = output<string>();

  constructor() {
    // Setup autocomplete with debounce
    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      filter(query => query.length >= 2),
      switchMap(query => this.weatherService.searchCitySuggestions(query))
    ).subscribe({
      next: (results) => {
        this.suggestions.set(results);
        this.showSuggestions.set(results.length > 0);
      },
      error: () => {
        this.suggestions.set([]);
        this.showSuggestions.set(false);
      }
    });
  }

  onInputChange(value: string): void {
    this.searchQuery.set(value);
    if (value.length >= 2) {
      this.searchSubject.next(value);
    } else {
      this.suggestions.set([]);
      this.showSuggestions.set(false);
    }
  }

  selectSuggestion(suggestion: CitySuggestion): void {
    const cityName = suggestion.state 
      ? `${suggestion.name}, ${suggestion.state}, ${suggestion.country}`
      : `${suggestion.name}, ${suggestion.country}`;
    
    this.searchQuery.set(suggestion.name);
    this.showSuggestions.set(false);
    this.suggestions.set([]);
    
    // Trigger search with selected city
    this.searchCityWeather(suggestion.name);
  }

  onSearch(): void {
    const city = this.searchQuery().trim();
    if (!city) return;
    
    this.showSuggestions.set(false);
    this.searchCityWeather(city);
  }

  private searchCityWeather(city: string): void {
    this.weatherService.isLoading.set(true);
    this.weatherService.error.set(null);

    // Fetch current weather
    this.weatherService.searchCity(city).subscribe({
      next: (data) => {
        this.weatherService.currentWeather.set(data);
        this.searchTriggered.emit(city);
      },
      error: () => {
        this.weatherService.error.set('Ville non trouvée. Vérifiez le nom et réessayez.');
        this.weatherService.currentWeather.set(null);
        this.weatherService.isLoading.set(false);
      }
    });

    // Fetch forecast
    this.weatherService.getForecast(city).subscribe({
      next: (data) => {
        this.weatherService.forecast.set(data);
        this.weatherService.isLoading.set(false);
      },
      error: () => {
        this.weatherService.forecast.set([]);
        this.weatherService.isLoading.set(false);
      }
    });
  }

  onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      this.onSearch();
    }
  }

  hideSuggestions(): void {
    // Delay to allow click on suggestion
    setTimeout(() => this.showSuggestions.set(false), 200);
  }
}