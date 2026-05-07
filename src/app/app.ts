
import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { WeatherService } from './core/services/weather';
import { KelvinCelsiusPipe } from './shared/pipes/kelvin-celsius-pipe';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, KelvinCelsiusPipe],
  templateUrl: './app.html',  // <--- CORREGIDO: Apunta a tu archivo real
  styleUrls: ['./app.css']    // <--- CORREGIDO: Apunta a tu archivo real
})
export class App {            // <--- CORREGIDO: Tu main.ts busca "App", no "AppComponent"
  ciudadBusqueda: string = '';
  climaActual: any = null;
  pronostico: any = null;
  
  isLoading: boolean = false;
  errorMessage: string = '';
  
  ultimasBusquedas: string[] = [];

  // Busca tu constructor actual y déjalo así:
  constructor(
    private weatherService: WeatherService,
    private cdr: ChangeDetectorRef  // <-- Lo inyectamos aquí
  ) {}

  buscarClima() {
    if (!this.ciudadBusqueda.trim()) return;

    this.isLoading = true;
    this.errorMessage = '';
    this.climaActual = null;

    this.weatherService.getWeather(this.ciudadBusqueda).subscribe({
      next: (data) => {
        this.climaActual = data;
        this.isLoading = false;
        this.gestionarCache(this.ciudadBusqueda);
        
        // ✨ LA MAGIA: Forzamos la actualización de la pantalla
        this.cdr.detectChanges(); 
      },
      error: (err: Error) => {
        this.errorMessage = err.message;
        this.isLoading = false;
        
        // ✨ LA MAGIA: También lo forzamos si hay un error
        this.cdr.detectChanges(); 
      }
    });

    this.weatherService.getForecast(this.ciudadBusqueda).subscribe({
      next: (data) => {
        this.pronostico = data;
        this.cdr.detectChanges(); // Lo agregamos aquí también por si acaso
      },
      error: () => console.log('Error al cargar pronóstico')
    });
  }

  gestionarCache(ciudad: string) {
    const index = this.ultimasBusquedas.findIndex(c => c.toLowerCase() === ciudad.toLowerCase());
    if (index === -1) {
      this.ultimasBusquedas.unshift(ciudad);
      if (this.ultimasBusquedas.length > 5) {
        this.ultimasBusquedas.pop();
      }
    }
  }

  buscarDesdeCache(ciudad: string) {
    this.ciudadBusqueda = ciudad;
    this.buscarClima();
  }
}