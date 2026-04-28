import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class ClimaService {

  private apikey = '772620eddde0c784f26690b8dcb58028';
  private apiUrl = 'https://api.openweathermap.org/data/2.5/weather';
  private apiPrevisao = 'https://api.openweathermap.org/data/2.5/forecast';

  constructor(private http: HttpClient) { }

  buscarClima(cidade: string): Observable<any> {
    return this.http.get<any>(
      `${this.apiUrl}?q=${cidade}&appid=${this.apikey}&units=metric&lang=pt_br`
    );
  }

  buscarPrevisao(cidade: string): Observable<any> {
    return this.http.get<any>(
      `${this.apiPrevisao}?q=${cidade}&appid=${this.apikey}&units=metric&lang=pt_br`
    );
  }

  buscarClimaPorLocalizacao(lat: number, lon: number): Observable<any> {
    return this.http.get<any>(
      `${this.apiUrl}?lat=${lat}&lon=${lon}&appid=${this.apikey}&units=metric&lang=pt_br`
    );
  }

   buscarPrevisaoPorLocalizacao(lat: number, lon: number): Observable<any> {
    return this.http.get<any>(
      `${this.apiPrevisao}?lat=${lat}&lon=${lon}&appid=${this.apikey}&units=metric&lang=pt_br`
    );
  }
}
