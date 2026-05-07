import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'kelvinCelsius',
  standalone: true // Muy importante en Angular 17+
})
export class KelvinCelsiusPipe implements PipeTransform {
  transform(value: number | undefined): string {
    if (value === undefined) return '';
    const celsius = value - 273.15;
    return `${celsius.toFixed(1)}°C`;
  }
}