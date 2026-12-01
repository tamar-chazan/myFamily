import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class Service1 {
  private http = inject(HttpClient);

  getSomething(): Observable<any> {
    return this.http.get<any>(
      'https://localhost:7236/WeatherForecast'
    );
  }
}
