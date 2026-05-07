import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {
  private apiKey = '281eebbcca4e4dabe7a17bfb90761aaa'; // <-- REEMPLAZA ESTO LUEGO
  private baseUrl = 'https://api.openweathermap.org/data/2.5';

  constructor(private http: HttpClient) { }

  getWeather(city: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/weather?q=${city}&appid=${this.apiKey}`)
      .pipe(catchError(this.handleError));
  }

  getForecast(city: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/forecast?q=${city}&appid=${this.apiKey}`)
      .pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse) {
    let mensaje = 'Ocurrió un error inesperado';
    if (error.status === 404) {
      mensaje = 'No pudimos encontrar esa ciudad. Intenta con otra.';
    } else if (error.status === 401) {
      mensaje = 'API Key inválida. Revisa tu configuración.';
    } else if (error.status === 0) {
      mensaje = 'No hay conexión a internet.';
    }
    return throwError(() => new Error(mensaje));
  }
}