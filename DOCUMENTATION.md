# 🌤️ Application Météo Angular - Documentation Complète

## Table des matières

1. [Introduction](#introduction)
2. [Architecture du projet](#architecture-du-projet)
3. [Configuration initiale](#configuration-initiale)
4. [Service Météo](#service-météo)
5. [Composant de recherche](#composant-de-recherche)
6. [Composant d'affichage météo](#composant-daffichage-météo)
7. [Composant de prévisions](#composant-de-prévisions)
8. [Composant des favoris](#composant-des-favoris)
9. [Page principale Weather](#page-principale-weather)
10. [Styles globaux](#styles-globaux)
11. [Fonctionnalités Angular 20](#fonctionnalités-angular-20)
12. [API OpenWeatherMap](#api-openweathermap)

---

## Introduction

Cette application météo est construite avec **Angular 20** et utilise les dernières fonctionnalités du framework. Elle permet de :

- 🔍 Rechercher la météo de n'importe quelle ville dans le monde
- 🌡️ Afficher les conditions météorologiques actuelles
- 📅 Voir les prévisions sur 5 jours
- ❤️ Sauvegarder des villes favorites
- 🌍 Accéder rapidement aux villes populaires
- 💡 Auto-complétion des noms de villes

---

## Architecture du projet

```
src/
├── app/
│   ├── app.ts                    # Composant racine
│   ├── app.html                  # Template racine (router-outlet)
│   ├── app.css                   # Styles du composant racine
│   ├── app.config.ts             # Configuration de l'application
│   ├── app.routes.ts             # Définition des routes
│   │
│   ├── components/
│   │   ├── weather-search/       # Composant de recherche
│   │   ├── weather-display/      # Affichage météo actuelle
│   │   ├── weather-forecast/     # Prévisions 5 jours
│   │   └── favorites/            # Gestion des favoris
│   │
│   ├── services/
│   │   └── weather.ts            # Service API météo
│   │
│   └── weather/
│       └── weather.ts            # Page principale
│
├── environments/
│   └── envirement.ts             # Variables d'environnement
│
├── index.html                    # Page HTML principale
└── styles.css                    # Styles globaux
```

---

## Configuration initiale

### 1. Fichier d'environnement (`environments/envirement.ts`)

Ce fichier contient la clé API OpenWeatherMap :

```typescript
export const environment = {
  production: false,
  openWeatherMapApiKey: 'VOTRE_CLE_API',
};
```

> 📚 **Explication des mots-clés pour débutants :**
>
> | Mot-clé | Explication simple |
> |---------|-------------------|
> | `export` | Permet de rendre cette variable accessible depuis d'autres fichiers. C'est comme "partager" une variable. |
> | `const` | Déclare une constante (une variable qui ne peut pas être modifiée après sa création). |
> | `environment` | C'est le nom de notre objet. On aurait pu l'appeler autrement, mais c'est une convention Angular. |
> | `{ }` | Les accolades définissent un **objet** en JavaScript. Un objet contient des paires clé-valeur. |
> | `production: false` | Une propriété de l'objet. `production` est la clé, `false` est la valeur (faux = mode développement). |
> | `openWeatherMapApiKey` | Une autre propriété qui stocke notre clé secrète pour l'API météo. |

---

### 2. Configuration de l'application (`app.config.ts`)

```typescript
import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection, LOCALE_ID } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { registerLocaleData } from '@angular/common';
import localeFr from '@angular/common/locales/fr';

import { routes } from './app.routes';

// Enregistrement de la locale française
registerLocaleData(localeFr);

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(),                              // Pour les appels HTTP
    provideBrowserGlobalErrorListeners(),             // Gestion des erreurs
    provideZoneChangeDetection({ eventCoalescing: true }), // Optimisation
    provideRouter(routes),                            // Routage
    { provide: LOCALE_ID, useValue: 'fr' }           // Langue française
  ]
};
```

> 📚 **Explication des mots-clés pour débutants :**
>
> | Mot-clé | Explication simple |
> |---------|-------------------|
> | `import` | Permet d'importer (récupérer) des fonctionnalités depuis d'autres fichiers ou bibliothèques. C'est comme emprunter un outil. |
> | `from '@angular/core'` | Indique d'où vient l'import. `@angular/core` est la bibliothèque principale d'Angular. |
> | `ApplicationConfig` | Un **type** TypeScript qui définit la forme que doit avoir la configuration de notre application. |
> | `provideHttpClient()` | Une fonction qui active la possibilité de faire des requêtes HTTP (appeler des APIs sur Internet). |
> | `provideRouter(routes)` | Active le système de navigation entre les pages de l'application. |
> | `registerLocaleData(localeFr)` | Enregistre les données de langue française (format des dates, nombres, etc.). |
> | `providers` | Un tableau (liste) de services et fonctionnalités à rendre disponibles dans toute l'application. |
> | `LOCALE_ID` | Un identifiant spécial qui dit à Angular quelle langue utiliser. |
> | `useValue: 'fr'` | La valeur à utiliser pour `LOCALE_ID` : 'fr' pour français. |
> | `: ApplicationConfig` | C'est un **type annotation**. Ça dit que `appConfig` doit respecter le format `ApplicationConfig`. |

---

### 3. Routes (`app.routes.ts`)

```typescript
import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./weather/weather').then(m => m.Weather)
    }
];
```

> 📚 **Explication des mots-clés pour débutants :**
>
> | Mot-clé | Explication simple |
> |---------|-------------------|
> | `Routes` | Un type qui définit comment doit être structurée la liste des routes (chemins URL). |
> | `routes` | Le nom de notre tableau de routes. |
> | `path: ''` | Le chemin URL. `''` signifie la page d'accueil (racine du site). |
> | `loadComponent` | Fonction qui charge le composant de manière "paresseuse" (lazy loading). |
> | `() =>` | Une **fonction fléchée** (arrow function). C'est une façon courte d'écrire une fonction. |
> | `import('./weather/weather')` | Import dynamique : le fichier n'est chargé que quand on en a besoin. |
> | `.then(m => m.Weather)` | `.then()` s'exécute après le chargement. `m` est le module, `m.Weather` est le composant dedans. |
> | `=>` | La flèche de la fonction fléchée. Se lit "qui retourne". |

---

## Service Météo

### Fichier : `services/weather.ts`

Le service centralise toute la logique d'appel API et la gestion de l'état.

### Interfaces TypeScript

```typescript
// Données météo actuelles
export interface WeatherData {
  name: string;                    // Nom de la ville
  main: {
    temp: number;                  // Température actuelle
    feels_like: number;            // Température ressentie
    humidity: number;              // Humidité en %
    pressure: number;              // Pression atmosphérique
    temp_min: number;              // Température minimale
    temp_max: number;              // Température maximale
  };
  weather: Array<{
    id: number;
    main: string;                  // État général (Rain, Clear, etc.)
    description: string;           // Description détaillée
    icon: string;                  // Code de l'icône
  }>;
  wind: {
    speed: number;                 // Vitesse du vent en m/s
  };
  sys: {
    country: string;               // Code pays
    sunrise: number;               // Heure lever de soleil (timestamp)
    sunset: number;                // Heure coucher de soleil (timestamp)
  };
  dt: number;                      // Timestamp de la donnée
}

// Élément de prévision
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
  dt_txt: string;                  // Date/heure au format texte
}

// Suggestion de ville (auto-complétion)
export interface CitySuggestion {
  name: string;                    // Nom de la ville
  country: string;                 // Code pays
  state?: string;                  // État/région (optionnel)
  lat: number;                     // Latitude
  lon: number;                     // Longitude
}
```

> 📚 **Explication des mots-clés pour débutants :**
>
> | Mot-clé | Explication simple |
> |---------|-------------------|
> | `interface` | Définit la "forme" d'un objet. C'est comme un plan ou un contrat qui dit quelles propriétés un objet doit avoir. |
> | `export interface` | Rend cette interface utilisable dans d'autres fichiers. |
> | `WeatherData` | Le nom de notre interface. C'est nous qui le choisissons. |
> | `name: string` | Une propriété `name` qui doit être de type `string` (texte). |
> | `string` | Type pour du texte (ex: "Paris", "Hello"). |
> | `number` | Type pour des nombres (ex: 25, 3.14, -10). |
> | `main: { temp: number }` | Un objet imbriqué. `main` contient lui-même des propriétés. |
> | `Array<{ ... }>` | Un tableau (liste) d'objets. Chaque élément du tableau a la forme décrite entre `< >`. |
> | `state?: string` | Le `?` signifie que cette propriété est **optionnelle**. Elle peut ne pas exister. |
> | `//` | Commentaire sur une seule ligne. Le texte après `//` n'est pas exécuté. |

---

### Signaux (State Management)

```typescript
// Signaux pour la gestion réactive de l'état
currentWeather = signal<WeatherData | null>(null);  // Météo actuelle
forecast = signal<ForecastItem[]>([]);              // Prévisions
isLoading = signal(false);                          // État de chargement
error = signal<string | null>(null);                // Message d'erreur
favorites = signal<string[]>(this.loadFavorites()); // Villes favorites
```

> 📚 **Explication des mots-clés pour débutants :**
>
> | Mot-clé | Explication simple |
> |---------|-------------------|
> | `signal()` | Fonction Angular qui crée un **signal** : une variable spéciale qui notifie automatiquement l'interface quand elle change. |
> | `signal<WeatherData \| null>` | Le `<...>` définit le **type** de valeur que le signal peut contenir. |
> | `WeatherData \| null` | Le `\|` signifie "OU". La valeur peut être soit `WeatherData`, soit `null` (rien). |
> | `(null)` | La valeur initiale du signal. Au démarrage, il n'y a pas de données météo. |
> | `signal<ForecastItem[]>` | Signal qui contient un tableau (`[]`) d'éléments `ForecastItem`. |
> | `([])` | Tableau vide comme valeur initiale. |
> | `signal(false)` | Signal qui contient un booléen (`true` ou `false`). TypeScript devine le type automatiquement. |
> | `this.loadFavorites()` | Appelle la méthode `loadFavorites()` de cette classe. `this` fait référence à l'objet actuel. |
> | `string[]` | Un tableau de chaînes de caractères (liste de textes). |

---

### Méthodes du service

#### 1. Recherche de suggestions de villes

```typescript
searchCitySuggestions(query: string): Observable<CitySuggestion[]> {
  const url = `${this.GEO_URL}/direct`;
  const params = {
    q: query,
    limit: '5',
    appid: this.API_KEY
  };
  return this.http.get<CitySuggestion[]>(url, { params });
}
```

> 📚 **Explication des mots-clés pour débutants :**
>
> | Mot-clé | Explication simple |
> |---------|-------------------|
> | `searchCitySuggestions` | Nom de la méthode (fonction dans une classe). On choisit un nom descriptif. |
> | `(query: string)` | **Paramètre** de la fonction. `query` est le nom, `string` est son type. |
> | `: Observable<...>` | Type de **retour** de la fonction. Elle retourne un Observable. |
> | `Observable` | Un objet RxJS qui représente des données qui arrivent dans le futur (comme une promesse). |
> | `Observable<CitySuggestion[]>` | L'Observable va émettre un tableau de suggestions de villes. |
> | `` `${...}` `` | **Template literal** : permet d'insérer des variables dans une chaîne avec `${variable}`. |
> | `this.GEO_URL` | Accède à la propriété `GEO_URL` de cette classe. |
> | `const url` | Déclare une constante locale appelée `url`. |
> | `this.http.get<...>()` | Appelle la méthode `get` du service HTTP pour faire une requête GET. |
> | `{ params }` | Raccourci ES6 pour `{ params: params }`. Passe les paramètres à la requête. |

---

#### 2. Recherche météo actuelle

```typescript
searchCity(city: string): Observable<WeatherData> {
  const url = `${this.BASE_URL}/weather`;
  const params = {
    q: city,
    appid: this.API_KEY,
    units: 'metric',    // Température en Celsius
    lang: 'fr'          // Descriptions en français
  };
  return this.http.get<WeatherData>(url, { params });
}
```

> 📚 **Explication des mots-clés pour débutants :**
>
> | Mot-clé | Explication simple |
> |---------|-------------------|
> | `searchCity(city: string)` | Méthode qui prend un paramètre `city` de type texte. |
> | `: Observable<WeatherData>` | Cette méthode retourne un Observable contenant des données météo. |
> | `params` | Objet contenant les paramètres de la requête URL (ce qui vient après `?` dans l'URL). |
> | `q: city` | `q` est le nom du paramètre pour l'API, `city` est la valeur qu'on envoie. |
> | `appid: this.API_KEY` | Envoie notre clé API pour s'authentifier. |
> | `units: 'metric'` | Demande les températures en Celsius (et non Fahrenheit). |
> | `lang: 'fr'` | Demande les descriptions en français. |
> | `return` | Renvoie une valeur depuis la fonction. |
> | `this.http.get<WeatherData>` | Fait une requête HTTP GET et attend une réponse de type `WeatherData`. |

---

#### 3. Prévisions sur 5 jours

```typescript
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
      // Filtrer pour garder une prévision par jour (à 12h00)
      const dailyForecasts = data.list.filter(item => 
        item.dt_txt.includes('12:00:00')
      );
      return dailyForecasts.slice(0, 5);
    })
  );
}
```

> 📚 **Explication des mots-clés pour débutants :**
>
> | Mot-clé | Explication simple |
> |---------|-------------------|
> | `getForecast` | Nom de la méthode pour obtenir les prévisions. |
> | `.pipe()` | Méthode RxJS pour enchaîner des opérateurs de transformation sur un Observable. |
> | `map()` | Opérateur RxJS qui transforme les données. Comme `Array.map()` mais pour les Observables. |
> | `(data) => { ... }` | Fonction fléchée. `data` est la réponse de l'API. |
> | `data.list` | Accède à la propriété `list` de l'objet `data`. |
> | `.filter()` | Méthode de tableau qui garde uniquement les éléments qui passent un test. |
> | `item => item.dt_txt.includes('12:00:00')` | Fonction qui teste si le texte contient "12:00:00". |
> | `.includes()` | Méthode de string qui vérifie si une chaîne contient une sous-chaîne. |
> | `.slice(0, 5)` | Garde les 5 premiers éléments du tableau (indices 0 à 4). |
> | `return` | Retourne le tableau filtré et tronqué. |

---

#### 4. Gestion des favoris

```typescript
// Ajouter aux favoris
addFavorite(city: string): void {
  const current = this.favorites();
  if (!current.includes(city)) {
    const updated = [...current, city];
    this.favorites.set(updated);
    this.saveFavorites(updated);
  }
}

// Supprimer des favoris
removeFavorite(city: string): void {
  const updated = this.favorites().filter(c => c !== city);
  this.favorites.set(updated);
  this.saveFavorites(updated);
}

// Persistance dans localStorage
private loadFavorites(): string[] {
  const saved = localStorage.getItem('weatherFavorites');
  return saved ? JSON.parse(saved) : [];
}

private saveFavorites(cities: string[]): void {
  localStorage.setItem('weatherFavorites', JSON.stringify(cities));
}
```

> 📚 **Explication des mots-clés pour débutants :**
>
> | Mot-clé | Explication simple |
> |---------|-------------------|
> | `: void` | Indique que la fonction ne retourne rien (elle fait une action sans renvoyer de valeur). |
> | `this.favorites()` | Appelle le signal comme une fonction pour **lire** sa valeur actuelle. |
> | `if (!current.includes(city))` | Si le tableau ne contient PAS déjà cette ville... `!` signifie "non". |
> | `[...current, city]` | **Spread operator** (`...`). Crée un nouveau tableau avec tous les éléments de `current` + `city`. |
> | `this.favorites.set(updated)` | Met à jour la valeur du signal avec `.set()`. |
> | `.filter(c => c !== city)` | Garde tous les éléments SAUF celui qui est égal à `city`. `!==` signifie "différent de". |
> | `private` | Mot-clé qui rend la méthode accessible uniquement à l'intérieur de cette classe. |
> | `localStorage` | API du navigateur pour stocker des données de façon permanente (même après fermeture du navigateur). |
> | `localStorage.getItem('clé')` | Récupère une valeur stockée. Retourne `null` si elle n'existe pas. |
> | `localStorage.setItem('clé', 'valeur')` | Stocke une valeur. Les deux doivent être des strings. |
> | `JSON.parse(saved)` | Convertit une chaîne JSON en objet/tableau JavaScript. |
> | `JSON.stringify(cities)` | Convertit un objet/tableau en chaîne JSON pour le stockage. |
> | `saved ? ... : []` | **Opérateur ternaire**. Si `saved` existe, retourne le résultat de `JSON.parse`, sinon retourne `[]`. |

---

## Composant de recherche

### Fichier : `components/weather-search/weather-search.ts`

### Structure du composant

```typescript
@Component({
  selector: 'app-weather-search',
  imports: [FormsModule],           // Pour ngModel
  templateUrl: './weather-search.html',
  styleUrl: './weather-search.css',
})
export class WeatherSearch {
  weatherService = inject(WeatherService);
  
  searchQuery = signal('');                        // Texte de recherche
  suggestions = signal<CitySuggestion[]>([]);      // Suggestions
  showSuggestions = signal(false);                 // Afficher/masquer
  
  private searchSubject = new Subject<string>();   // Pour debounce
  searchTriggered = output<string>();              // Output vers parent
}
```

> 📚 **Explication des mots-clés pour débutants :**
>
> | Mot-clé | Explication simple |
> |---------|-------------------|
> | `@Component({...})` | **Décorateur** Angular. Marque cette classe comme un composant et configure ses métadonnées. |
> | `selector: 'app-weather-search'` | Le nom de la balise HTML pour utiliser ce composant : `<app-weather-search>`. |
> | `imports: [FormsModule]` | Liste des modules dont ce composant a besoin. `FormsModule` permet d'utiliser `ngModel`. |
> | `templateUrl` | Chemin vers le fichier HTML du composant (le template). |
> | `styleUrl` | Chemin vers le fichier CSS du composant. |
> | `export class` | Définit une classe qui peut être importée ailleurs. |
> | `WeatherSearch` | Nom de la classe du composant. Convention : PascalCase (majuscule à chaque mot). |
> | `inject(WeatherService)` | Fonction moderne pour injecter un service. Remplace l'injection par constructeur. |
> | `signal('')` | Crée un signal avec une chaîne vide comme valeur initiale. |
> | `new Subject<string>()` | Crée un **Subject** RxJS : un type spécial d'Observable où on peut envoyer des valeurs manuellement. |
> | `output<string>()` | Crée un **output** : permet d'envoyer des événements au composant parent. |
> | `private` | Cette propriété n'est accessible que dans cette classe. |

---

### Auto-complétion avec debounce

```typescript
constructor() {
  this.searchSubject.pipe(
    debounceTime(300),                    // Attendre 300ms
    distinctUntilChanged(),               // Ignorer si identique
    filter(query => query.length >= 2),   // Minimum 2 caractères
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
```

> 📚 **Explication des mots-clés pour débutants :**
>
> | Mot-clé | Explication simple |
> |---------|-------------------|
> | `constructor()` | Méthode spéciale appelée automatiquement quand le composant est créé. |
> | `this.searchSubject.pipe(...)` | Enchaîne des opérateurs RxJS sur le Subject. |
> | `debounceTime(300)` | Attend 300 millisecondes de silence avant de continuer. Évite d'envoyer trop de requêtes. |
> | `distinctUntilChanged()` | Ignore la valeur si elle est identique à la précédente. |
> | `filter(query => ...)` | Laisse passer uniquement les valeurs qui passent le test. |
> | `query.length >= 2` | Vérifie que la longueur du texte est au moins 2 caractères. |
> | `switchMap(query => ...)` | Transforme chaque valeur en un nouvel Observable et annule le précédent. |
> | `.subscribe({...})` | S'abonne à l'Observable pour recevoir les valeurs. |
> | `next: (results) => {...}` | Fonction appelée quand des données arrivent avec succès. |
> | `error: () => {...}` | Fonction appelée en cas d'erreur. |
> | `results.length > 0` | Vérifie si le tableau a au moins un élément. |

**Explication du pipeline RxJS :**
1. `debounceTime(300)` : Attend 300ms après la dernière frappe
2. `distinctUntilChanged()` : Ne déclenche pas si la valeur est identique
3. `filter()` : N'exécute que si 2+ caractères
4. `switchMap()` : Annule la requête précédente si nouvelle recherche

---

### Template HTML

```html
<div class="search-container">
  <div class="search-box">
    <div class="input-wrapper">
      <input 
        type="text" 
        placeholder="🔍 Rechercher une ville..." 
        [ngModel]="searchQuery()"
        (ngModelChange)="onInputChange($event)"
        (keypress)="onKeyPress($event)"
        (blur)="hideSuggestions()"
        (focus)="showSuggestions.set(suggestions().length > 0)"
        class="search-input"
        autocomplete="off"
      />
      
      <!-- Liste des suggestions -->
      @if (showSuggestions() && suggestions().length > 0) {
        <ul class="suggestions-list">
          @for (suggestion of suggestions(); track suggestion.lat + suggestion.lon) {
            <li class="suggestion-item" (mousedown)="selectSuggestion(suggestion)">
              <span class="city-name">{{ suggestion.name }}</span>
              <span class="city-details">
                @if (suggestion.state) {
                  {{ suggestion.state }}, 
                }
                {{ suggestion.country }}
              </span>
            </li>
          }
        </ul>
      }
    </div>
    <button (click)="onSearch()" class="search-button">
      Rechercher
    </button>
  </div>
</div>
```

> 📚 **Explication de la syntaxe du template :**
>
> | Syntaxe | Explication simple |
> |---------|-------------------|
> | `[ngModel]="searchQuery()"` | **Property binding** : lie la valeur de l'input au signal (lecture). Les `[]` signifient "envoyer une valeur". |
> | `(ngModelChange)="..."` | **Event binding** : écoute les changements de valeur. Les `()` signifient "écouter un événement". |
> | `$event` | Variable spéciale contenant la valeur de l'événement (ici, le nouveau texte). |
> | `(keypress)` | Événement déclenché quand une touche est pressée. |
> | `(blur)` | Événement déclenché quand l'input perd le focus (clic ailleurs). |
> | `(focus)` | Événement déclenché quand l'input reçoit le focus (clic dedans). |
> | `@if (condition) { }` | Nouvelle syntaxe Angular 17+ pour afficher conditionnellement du contenu. |
> | `@for (item of items; track ...)` | Nouvelle syntaxe pour boucler sur une liste. `track` est obligatoire. |
> | `{{ expression }}` | **Interpolation** : affiche le résultat de l'expression dans le HTML. |
> | `(mousedown)` | Événement quand le bouton de souris est pressé (avant le click complet). |

---

## Composant d'affichage météo

### Fichier : `components/weather-display/weather-display.ts`

```typescript
@Component({
  selector: 'app-weather-display',
  imports: [DatePipe, DecimalPipe],
  templateUrl: './weather-display.html',
  styleUrl: './weather-display.css',
})
export class WeatherDisplay {
  weatherService = inject(WeatherService);

  weather = this.weatherService.currentWeather;
  isLoading = this.weatherService.isLoading;
  error = this.weatherService.error;

  // Signal calculé pour vérifier si favori
  isFavorite = computed(() => {
    const weather = this.weather();
    return weather ? this.weatherService.isFavorite(weather.name) : false;
  });
}
```

> 📚 **Explication des mots-clés pour débutants :**
>
> | Mot-clé | Explication simple |
> |---------|-------------------|
> | `imports: [DatePipe, DecimalPipe]` | Importe des **pipes** (transformateurs). `DatePipe` formate les dates, `DecimalPipe` formate les nombres. |
> | `weather = this.weatherService.currentWeather` | Crée une référence locale au signal du service. Pas de copie, c'est le même signal. |
> | `computed(() => {...})` | Crée un **signal calculé** : sa valeur est automatiquement recalculée quand ses dépendances changent. |
> | `const weather = this.weather()` | Lit la valeur actuelle du signal dans une variable locale. |
> | `weather ? ... : false` | **Opérateur ternaire**. Si `weather` existe (n'est pas null), exécute la première partie, sinon retourne `false`. |
> | `this.weatherService.isFavorite(weather.name)` | Appelle la méthode `isFavorite` du service avec le nom de la ville. |

---

### Template avec les 3 états

```html
<!-- État de chargement -->
@if (isLoading()) {
  <div class="loading-container">
    <div class="loading-spinner"></div>
    <p>Chargement des données météo...</p>
  </div>
}

<!-- État d'erreur -->
@if (error()) {
  <div class="error-container">
    <span class="error-icon">⚠️</span>
    <p>{{ error() }}</p>
  </div>
}

<!-- Données météo -->
@if (weather(); as w) {
  <div class="weather-card">
    <!-- En-tête avec ville et bouton favori -->
    <div class="weather-header">
      <div class="city-info">
        <h2>{{ w.name }}, {{ w.sys.country }}</h2>
        <p class="date">{{ formatTime(w.dt) | date:'EEEE d MMMM yyyy':'':'fr' }}</p>
      </div>
      <button class="favorite-btn" (click)="toggleFavorite()">
        {{ isFavorite() ? '❤️' : '🤍' }}
      </button>
    </div>

    <!-- Affichage principal -->
    <div class="weather-main">
      <img [src]="getIconUrl(w.weather[0].icon)" class="weather-icon">
      <div class="temperature">
        <span class="temp-value">{{ w.main.temp | number:'1.0-0' }}</span>
        <span class="temp-unit">°C</span>
      </div>
      <p class="weather-description">{{ w.weather[0].description }}</p>
    </div>
  </div>
}
```

> 📚 **Explication de la syntaxe du template :**
>
> | Syntaxe | Explication simple |
> |---------|-------------------|
> | `@if (weather(); as w)` | Vérifie si `weather()` existe ET crée une variable locale `w` pour l'utiliser. |
> | `as w` | Alias : au lieu de répéter `weather()` partout, on utilise `w`. |
> | `w.name` | Accède à la propriété `name` de l'objet météo. |
> | `w.sys.country` | Accède à `country` dans l'objet `sys` qui est dans `w`. |
> | `\| date:'EEEE d MMMM yyyy'` | **Pipe** de formatage. Transforme un timestamp en date lisible. |
> | `'EEEE d MMMM yyyy'` | Format : jour de la semaine complet, jour, mois complet, année. |
> | `'':'fr'` | Les deux derniers paramètres : timezone (vide = local) et locale (français). |
> | `\| number:'1.0-0'` | Pipe pour formater un nombre. `1.0-0` = minimum 1 chiffre entier, 0 décimales. |
> | `[src]="getIconUrl(...)"` | Property binding : la source de l'image vient du résultat de la fonction. |
> | `w.weather[0].icon` | Accède au premier élément (`[0]`) du tableau `weather`, puis à sa propriété `icon`. |
> | `isFavorite() ? '❤️' : '🤍'` | Affiche un cœur rouge si favori, sinon un cœur blanc. |

---

## Composant de prévisions

### Fichier : `components/weather-forecast/weather-forecast.ts`

```typescript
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
```

> 📚 **Explication des mots-clés pour débutants :**
>
> | Mot-clé | Explication simple |
> |---------|-------------------|
> | `forecast = this.weatherService.forecast` | Raccourci pour accéder au signal de prévisions depuis le template. |
> | `getIconUrl(iconCode: string): string` | Méthode qui prend un code d'icône et retourne une URL (chaîne). |
> | `return this.weatherService.getIconUrl(iconCode)` | Délègue le travail au service. |
> | `formatDate(timestamp: number): Date` | Convertit un timestamp en objet `Date`. |
> | `new Date(timestamp * 1000)` | Crée un objet Date. On multiplie par 1000 car JavaScript utilise des millisecondes. |
> | `timestamp` | Nombre de secondes depuis le 1er janvier 1970 (format Unix). |

---

### Template

```html
@if (forecast().length > 0) {
  <div class="forecast-container">
    <h3 class="forecast-title">📅 Prévisions sur 5 jours</h3>
    <div class="forecast-grid">
      @for (day of forecast(); track day.dt) {
        <div class="forecast-card">
          <p class="forecast-day">{{ formatDate(day.dt) | date:'EEE':'':'fr' }}</p>
          <p class="forecast-date">{{ formatDate(day.dt) | date:'d MMM':'':'fr' }}</p>
          <img [src]="getIconUrl(day.weather[0].icon)" class="forecast-icon">
          <p class="forecast-temp">{{ day.main.temp | number:'1.0-0' }}°C</p>
          <p class="forecast-desc">{{ day.weather[0].description }}</p>
          <div class="forecast-details">
            <span>💧 {{ day.main.humidity }}%</span>
          </div>
        </div>
      }
    </div>
  </div>
}
```

> 📚 **Explication de la syntaxe du template :**
>
> | Syntaxe | Explication simple |
> |---------|-------------------|
> | `forecast().length > 0` | Vérifie si le tableau de prévisions n'est pas vide. |
> | `@for (day of forecast(); track day.dt)` | Boucle sur chaque jour. `track day.dt` utilise le timestamp comme identifiant unique. |
> | `date:'EEE'` | Format court du jour (Lun, Mar, Mer...). |
> | `date:'d MMM'` | Format : jour + mois abrégé (17 déc). |
> | `day.main.temp` | Température de ce jour de prévision. |
> | `day.main.humidity` | Humidité de ce jour. |

---

### Styles CSS (Grid responsive)

```css
.forecast-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 15px;
}

@media (max-width: 900px) {
  .forecast-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 600px) {
  .forecast-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
```

> 📚 **Explication CSS pour débutants :**
>
> | Propriété | Explication simple |
> |-----------|-------------------|
> | `display: grid` | Active le mode grille CSS pour organiser les éléments enfants. |
> | `grid-template-columns` | Définit le nombre et la taille des colonnes. |
> | `repeat(5, 1fr)` | Crée 5 colonnes de taille égale. `1fr` = 1 fraction de l'espace disponible. |
> | `gap: 15px` | Espace de 15 pixels entre chaque élément de la grille. |
> | `@media (max-width: 900px)` | **Media query** : applique ces styles uniquement si l'écran fait moins de 900px. |

---

## Composant des favoris

### Fichier : `components/favorites/favorites.ts`

```typescript
@Component({
  selector: 'app-favorites',
  imports: [],
  templateUrl: './favorites.html',
  styleUrl: './favorites.css',
})
export class Favorites {
  weatherService = inject(WeatherService);

  favorites = this.weatherService.favorites;
  popularCities = ['Paris', 'London', 'New York', 'Tokyo', 'Sydney'];

  searchCity(city: string): void {
    this.weatherService.isLoading.set(true);
    this.weatherService.error.set(null);

    this.weatherService.searchCity(city).subscribe({
      next: (data) => this.weatherService.currentWeather.set(data),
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
      error: () => this.weatherService.isLoading.set(false)
    });
  }

  removeFavorite(city: string, event: Event): void {
    event.stopPropagation();  // Empêche le déclenchement du click parent
    this.weatherService.removeFavorite(city);
  }
}
```

> 📚 **Explication des mots-clés pour débutants :**
>
> | Mot-clé | Explication simple |
> |---------|-------------------|
> | `imports: []` | Ce composant n'a pas besoin d'importer de modules supplémentaires. |
> | `popularCities = [...]` | Tableau de chaînes contenant les villes populaires prédéfinies. |
> | `searchCity(city: string): void` | Méthode pour rechercher la météo d'une ville. |
> | `this.weatherService.isLoading.set(true)` | Met le signal `isLoading` à `true` pour afficher le chargement. |
> | `this.weatherService.error.set(null)` | Réinitialise le message d'erreur à `null` (pas d'erreur). |
> | `.subscribe({next: ..., error: ...})` | S'abonne à l'Observable. `next` = succès, `error` = échec. |
> | `(data) => this.weatherService.currentWeather.set(data)` | Fonction fléchée courte sans accolades : retourne directement le résultat. |
> | `event: Event` | Paramètre de type `Event` : l'objet événement du navigateur. |
> | `event.stopPropagation()` | Empêche l'événement de "remonter" vers les éléments parents. |

---

### Template

```html
<div class="favorites-container">
  <!-- Section Favoris -->
  <div class="favorites-section">
    <h3>❤️ Villes favorites</h3>
    @if (favorites().length > 0) {
      <ul class="favorites-list">
        @for (city of favorites(); track city) {
          <li class="favorite-item" (click)="searchCity(city)">
            <span class="city-name">{{ city }}</span>
            <button class="remove-btn" (click)="removeFavorite(city, $event)">✕</button>
          </li>
        }
      </ul>
    } @else {
      <p class="empty-message">Aucune ville favorite.</p>
    }
  </div>

  <!-- Section Villes populaires -->
  <div class="popular-section">
    <h3>🌍 Villes populaires</h3>
    <ul class="popular-list">
      @for (city of popularCities; track city) {
        <li class="popular-item" (click)="searchCity(city)">
          {{ city }}
        </li>
      }
    </ul>
  </div>
</div>
```

> 📚 **Explication de la syntaxe du template :**
>
> | Syntaxe | Explication simple |
> |---------|-------------------|
> | `@if (...) { } @else { }` | Condition avec alternative. Si vrai → premier bloc, sinon → bloc `@else`. |
> | `(click)="searchCity(city)"` | Quand on clique, appelle `searchCity` avec la ville en paramètre. |
> | `(click)="removeFavorite(city, $event)"` | Passe aussi l'objet événement pour pouvoir appeler `stopPropagation()`. |
> | `track city` | Utilise la valeur de `city` elle-même comme identifiant unique (car c'est une string). |

---

## Page principale Weather

### Fichier : `weather/weather.ts`

```typescript
@Component({
  selector: 'app-weather',
  imports: [WeatherSearch, WeatherDisplay, WeatherForecast, Favorites],
  templateUrl: './weather.html',
  styleUrl: './weather.css',
})
export class Weather {}
```

> 📚 **Explication des mots-clés pour débutants :**
>
> | Mot-clé | Explication simple |
> |---------|-------------------|
> | `imports: [WeatherSearch, ...]` | Liste des composants enfants utilisés dans le template. |
> | `export class Weather {}` | Classe vide : toute la logique est dans les composants enfants. Ce composant ne fait que les assembler. |

---

### Template avec layout responsive

```html
<div class="weather-app">
  <!-- En-tête -->
  <header class="app-header">
    <h1>🌤️ Application Météo</h1>
    <p>Recherchez la météo de n'importe quelle ville dans le monde</p>
    <app-weather-search></app-weather-search>
  </header>

  <!-- Contenu principal -->
  <main class="app-main">
    <div class="content-grid">
      <!-- Colonne gauche -->
      <div class="main-content">
        <app-weather-display></app-weather-display>
        <app-weather-forecast></app-weather-forecast>
      </div>

      <!-- Colonne droite (sidebar) -->
      <aside class="sidebar">
        <app-favorites></app-favorites>
      </aside>
    </div>
  </main>

  <!-- Pied de page -->
  <footer class="app-footer">
    <p>Données fournies par OpenWeatherMap • Fait avec ❤️ en Angular</p>
  </footer>
</div>
```

> 📚 **Explication du template :**
>
> | Élément | Explication simple |
> |---------|-------------------|
> | `<header>` | Balise HTML sémantique pour l'en-tête de la page. |
> | `<main>` | Contenu principal de la page. |
> | `<aside>` | Contenu secondaire (barre latérale). |
> | `<footer>` | Pied de page. |
> | `<app-weather-search>` | Notre composant de recherche. Le nom vient du `selector` du composant. |

---

### Styles CSS

```css
.weather-app {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
  padding: 20px;
}

.content-grid {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 30px;
  align-items: start;
}

.sidebar {
  position: sticky;
  top: 20px;
}

/* Responsive */
@media (max-width: 1024px) {
  .content-grid {
    grid-template-columns: 1fr;
  }
}
```

> 📚 **Explication CSS pour débutants :**
>
> | Propriété | Explication simple |
> |-----------|-------------------|
> | `min-height: 100vh` | Hauteur minimum = 100% de la hauteur de l'écran. `vh` = viewport height. |
> | `background: linear-gradient(...)` | Dégradé de couleurs. `135deg` = direction diagonale. |
> | `#667eea` | Code couleur hexadécimal (bleu-violet). |
> | `1fr 320px` | Première colonne flexible, deuxième fixe à 320px. |
> | `align-items: start` | Aligne les éléments en haut de leur cellule. |
> | `position: sticky` | L'élément "colle" en haut lors du défilement. |
> | `top: 20px` | Distance du haut quand l'élément est "collé". |

---

## Styles globaux

### Fichier : `styles.css`

```css
/* Import de la police Inter */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

* {
  box-sizing: border-box;
}

html, body {
  margin: 0;
  padding: 0;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background: #f0f4f8;
  -webkit-font-smoothing: antialiased;
}

/* Scrollbar personnalisée */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-thumb {
  background: rgba(99, 102, 241, 0.5);
  border-radius: 4px;
}

/* Focus accessible */
:focus-visible {
  outline: 2px solid #6366f1;
  outline-offset: 2px;
}
```

> 📚 **Explication CSS pour débutants :**
>
> | Propriété | Explication simple |
> |-----------|-------------------|
> | `@import url(...)` | Importe une police Google Fonts depuis Internet. |
> | `*` | Sélecteur universel : cible TOUS les éléments de la page. |
> | `box-sizing: border-box` | Les paddings et bordures sont inclus dans la largeur totale (plus facile à calculer). |
> | `margin: 0; padding: 0` | Supprime les marges par défaut du navigateur. |
> | `font-family: 'Inter', ...` | Police principale + polices de secours si Inter ne charge pas. |
> | `-webkit-font-smoothing` | Améliore le rendu des polices sur Mac/Chrome. |
> | `::-webkit-scrollbar` | Pseudo-élément pour personnaliser la barre de défilement (Chrome/Safari). |
> | `rgba(99, 102, 241, 0.5)` | Couleur avec transparence. `0.5` = 50% opaque. |
> | `:focus-visible` | Style appliqué quand un élément a le focus clavier (accessibilité). |
> | `outline` | Contour visible autour de l'élément focusé. |

---

## Fonctionnalités Angular 20

### 1. Signals (Signaux)

```typescript
// Création d'un signal
const count = signal(0);

// Lecture
console.log(count());  // 0

// Modification
count.set(5);
count.update(v => v + 1);
```

> 📚 **Explication des mots-clés pour débutants :**
>
> | Mot-clé | Explication simple |
> |---------|-------------------|
> | `signal(0)` | Crée un signal avec la valeur initiale `0`. |
> | `count()` | Lit la valeur actuelle du signal. Les `()` sont obligatoires pour lire. |
> | `console.log()` | Affiche un message dans la console du navigateur (F12 → Console). |
> | `count.set(5)` | Remplace la valeur par `5`. |
> | `count.update(v => v + 1)` | Met à jour en fonction de l'ancienne valeur. `v` = ancienne valeur, retourne la nouvelle. |

---

### 2. Computed (Signaux calculés)

```typescript
const firstName = signal('John');
const lastName = signal('Doe');

// Se met à jour automatiquement
const fullName = computed(() => `${firstName()} ${lastName()}`);
```

> 📚 **Explication des mots-clés pour débutants :**
>
> | Mot-clé | Explication simple |
> |---------|-------------------|
> | `computed(() => ...)` | Crée un signal dont la valeur est calculée à partir d'autres signaux. |
> | La fonction `() => ...` | Définit comment calculer la valeur. |
> | `firstName()` | Lit le signal. Angular détecte automatiquement cette dépendance. |
> | Mise à jour automatique | Quand `firstName` ou `lastName` change, `fullName` se recalcule tout seul. |

---

### 3. Nouvelle syntaxe de contrôle de flux

```html
<!-- Ancien (Angular < 17) -->
<div *ngIf="condition">...</div>
<div *ngFor="let item of items">...</div>

<!-- Nouveau (Angular 17+) -->
@if (condition) {
  <div>...</div>
}

@for (item of items; track item.id) {
  <div>{{ item.name }}</div>
}

@empty {
  <p>Aucun élément</p>
}
```

> 📚 **Explication de la syntaxe :**
>
> | Syntaxe | Explication simple |
> |---------|-------------------|
> | `@if (condition) { }` | Affiche le contenu seulement si `condition` est vraie. |
> | `@else { }` | Contenu alternatif si la condition est fausse. |
> | `@for (item of items; track ...) { }` | Boucle sur chaque élément de `items`. |
> | `track item.id` | Identifiant unique pour optimiser les performances. Obligatoire ! |
> | `@empty { }` | Contenu affiché si le tableau est vide. |

---

### 4. inject() au lieu du constructeur

```typescript
// Ancien
constructor(private weatherService: WeatherService) {}

// Nouveau
weatherService = inject(WeatherService);
```

> 📚 **Explication des mots-clés pour débutants :**
>
> | Mot-clé | Explication simple |
> |---------|-------------------|
> | `constructor(...)` | Ancienne méthode : on déclare les dépendances dans les paramètres du constructeur. |
> | `private` | L'ancien mot-clé créait automatiquement une propriété privée. |
> | `inject(WeatherService)` | Nouvelle méthode : on appelle `inject()` directement comme valeur d'une propriété. |
> | Avantage | Plus lisible, fonctionne en dehors du constructeur, plus flexible. |

---

### 5. output() pour les événements

```typescript
// Ancien
@Output() searchTriggered = new EventEmitter<string>();

// Nouveau
searchTriggered = output<string>();
```

> 📚 **Explication des mots-clés pour débutants :**
>
> | Mot-clé | Explication simple |
> |---------|-------------------|
> | `@Output()` | Ancien décorateur pour créer un événement sortant. |
> | `EventEmitter<string>` | Ancien type pour les événements qui émettent des strings. |
> | `output<string>()` | Nouvelle fonction qui crée un output de type string. Plus simple ! |
> | Usage | Dans les deux cas, le parent écoute avec `(searchTriggered)="..."`. |

---

## API OpenWeatherMap

### Endpoints utilisés

| Endpoint | Description | URL |
|----------|-------------|-----|
| Current Weather | Météo actuelle | `/data/2.5/weather` |
| 5 Day Forecast | Prévisions 5 jours | `/data/2.5/forecast` |
| Geocoding | Recherche de villes | `/geo/1.0/direct` |

### Paramètres communs

| Paramètre | Description | Exemple |
|-----------|-------------|---------|
| `q` | Nom de la ville | `Paris` |
| `appid` | Clé API | `abc123...` |
| `units` | Unités | `metric` (Celsius) |
| `lang` | Langue | `fr` (français) |
| `limit` | Nombre max de résultats | `5` |

### Exemple de réponse météo

```json
{
  "name": "Paris",
  "main": {
    "temp": 15.5,
    "feels_like": 14.2,
    "humidity": 65,
    "pressure": 1013
  },
  "weather": [{
    "main": "Clouds",
    "description": "nuageux",
    "icon": "04d"
  }],
  "wind": {
    "speed": 3.5
  },
  "sys": {
    "country": "FR",
    "sunrise": 1702796400,
    "sunset": 1702828800
  }
}
```

> 📚 **Explication du JSON :**
>
> | Propriété | Explication simple |
> |-----------|-------------------|
> | `"name": "Paris"` | Clé-valeur JSON. Nom de la ville. |
> | `"main": {...}` | Objet imbriqué contenant les données principales. |
> | `"temp": 15.5` | Température en Celsius (car on a demandé `units=metric`). |
> | `"weather": [{...}]` | Tableau avec un objet dedans. Les `[]` indiquent un tableau. |
> | `"icon": "04d"` | Code de l'icône. Le `d` = day (jour), `n` = night (nuit). |
> | `1702796400` | Timestamp Unix : nombre de secondes depuis le 1er janvier 1970. |

---

## Résumé

Cette application météo Angular 20 démontre :

✅ **Architecture moderne** avec composants standalone  
✅ **Gestion d'état** avec les Signals  
✅ **Réactivité** avec RxJS (debounce, switchMap)  
✅ **UI/UX soignée** avec CSS moderne (gradients, blur, animations)  
✅ **Responsive design** pour mobile et desktop  
✅ **Persistance** des favoris dans localStorage  
✅ **Internationalisation** en français  
✅ **Accessibilité** avec focus visible  

---

## Lancer l'application

```bash
# Installation des dépendances
npm install

# Démarrage du serveur de développement
npm start

# Accéder à l'application
# http://localhost:4200
```

> 📚 **Explication des commandes :**
>
> | Commande | Explication simple |
> |----------|-------------------|
> | `npm install` | Télécharge toutes les bibliothèques nécessaires listées dans `package.json`. |
> | `npm start` | Lance le serveur de développement Angular. L'application est accessible dans le navigateur. |
> | `http://localhost:4200` | L'adresse pour voir l'application. `localhost` = votre ordinateur, `4200` = le port. |

---

## Glossaire des termes techniques

| Terme | Définition simple |
|-------|-------------------|
| **API** | Interface pour communiquer avec un service externe (ici, OpenWeatherMap). |
| **Composant** | Bloc réutilisable avec son HTML, CSS et logique TypeScript. |
| **Décorateur** | Fonction spéciale commençant par `@` qui ajoute des métadonnées à une classe. |
| **Observable** | Objet qui émet des valeurs dans le temps (pour les requêtes HTTP asynchrones). |
| **Pipe** | Transformateur qui modifie l'affichage d'une valeur dans le template. |
| **Service** | Classe qui contient de la logique partagée entre plusieurs composants. |
| **Signal** | Variable réactive Angular qui notifie automatiquement les changements. |
| **Template** | Le fichier HTML d'un composant. |
| **TypeScript** | Superset de JavaScript avec des types pour éviter les erreurs. |

---

*Documentation créée le 17 décembre 2025 - Mise à jour le 18 décembre 2025*
