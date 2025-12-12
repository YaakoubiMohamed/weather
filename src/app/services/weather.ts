import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/envirement';
import { switchMap } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class Weather {

   private http = inject(HttpClient);
    
    // OpenWeatherMap API Configuration
    private readonly API_KEY = environment.openWeatherMapApiKey;
    private readonly BASE_URL = 'https://api.openweathermap.org/data/2.5';
    private readonly forecast_URL = 'https://api.openweathermap.org/data/3.0/onecall';
  

  searchVille(ville: string) {
    console.log("Recherche de la ville :", ville);
    const url = `${this.BASE_URL}/weather?q=${ville}&appid=${this.API_KEY}&units=metric&lang=fr`;
    return this.http.get(url);
  }

  getWeklyForecast(ville: string):any {
    console.log("Récupération des prévisions hebdomadaires pour la ville :", ville);
    const url = `${this.BASE_URL}/forecast`;
    const params = {
      q: ville,
      appid: this.API_KEY,
      units: 'metric',
      lang: 'fr'
    }

    return this.http.get(url, { params }).pipe(
      map((data: any) => {        
        console.log("data récupérées :", data);
        
      })
    );
  }
}
