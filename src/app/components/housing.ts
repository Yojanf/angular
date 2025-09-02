import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { HousingLocationInterface } from './housing-location-interface';

@Injectable({
  providedIn: 'root'
})
export class Housing {

  constructor(private http: HttpClient) {}

  readonly baseUrl = 'https://angular.dev/assets/images/tutorials/common';
  readonly apiUrl = 'http://localhost:3000/locations';

  // Mock data por si la API no está disponible
  housingLocationList: HousingLocationInterface[] = [
    {
      id: 0,
      name: 'Acme Fresh Start Housing',
      city: 'Chicago',
      state: 'IL',
      photo: `${this.baseUrl}/bernard-hermant-CLKGGwIBTaY-unsplash.jpg`,
      availableUnits: 4,
      wifi: true,
      laundry: true,
    },
    {
      id: 1,
      name: 'A113 Transitional Housing',
      city: 'Santa Monica',
      state: 'CA',
      photo: `${this.baseUrl}/brandon-griggs-wR11KBaB86U-unsplash.jpg`,
      availableUnits: 0,
      wifi: false,
      laundry: true,
    },
    // ... resto de objetos igual
  ];

  // --- Métodos con API usando HttpClient ---

  getAllHousingLocations(): Observable<HousingLocationInterface[]> {
    return this.http.get<HousingLocationInterface[]>(this.apiUrl).pipe(
      catchError(() => of(this.housingLocationList)) // fallback a mock data si API falla
    );
  }

  getHousingLocationById(id: number): Observable<HousingLocationInterface | undefined> {
    return this.http.get<HousingLocationInterface>(`${this.apiUrl}/${id}`).pipe(
      catchError(() => {
        // fallback a mock data si API falla
        const found = this.housingLocationList.find(loc => loc.id === id);
        return of(found);
      })
    );
  }

  submitApplication(firstName: string, lastName: string, email: string): void {
    const application = { firstName, lastName, email };
    this.http.post(`${this.apiUrl}/applications`, application)
      .subscribe({
        next: response => console.log('Aplicación enviada:', response),
        error: err => console.error('Error al enviar aplicación:', err)
      });
  }
}
// frontend_angular/src/app/components/housing.ts