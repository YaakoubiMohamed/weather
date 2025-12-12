import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Weather } from '../../services/weather';

@Component({
  selector: 'app-weather-search',
  imports: [FormsModule],
  templateUrl: './weather-search.html',
  styleUrl: './weather-search.css',
})
export class WeatherSearch {

  private weatherSverice = inject(Weather);
  ville : string = '';

  onSearchChange(newValue: string) {
    this.ville = newValue;
    console.log("Ville recherchée :", this.ville);
    this.weatherSverice.searchVille(this.ville).subscribe({
      next: (data: any) => {
        console.log("Données météo reçues :", data);
      },
      error: (error) => {
        console.error("Erreur lors de la récupération des données météo :", error);
      }
    });

    this.weatherSverice.getWeklyForecast(this.ville).subscribe({
      next: (data: any) => {
        console.log("Prévisions hebdomadaires reçues :", data);
      },
      error: (error: any) => {
        console.log("Erreur lors de la récupération des prévisions hebdomadaires :", error);  
      }
    })
  }
}