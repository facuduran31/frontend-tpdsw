import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Computadora } from '../model/Computadora';
import { environment } from 'src/environment/environment';

@Injectable({
  providedIn: 'root',
})
export class ComputadorasService {
  private apiUrl = environment.url + '/api/computadoras';

  constructor(private http: HttpClient) {}

  guardarComputadora(
    Computadora: Computadora,
    isEdit: boolean,
  ): Observable<{ id: number }> {
    if (isEdit == true) {
      return this.actualizarComputadora(Computadora.idComputadora, Computadora);
    } else {
      return this.crearComputadora(Computadora);
    }
  }

  getComputadora(id: number): Observable<Computadora | null> {
    return this.http.get<Computadora>(`${this.apiUrl}/${id}`);
  }

  crearComputadora(Computadora: Computadora): Observable<{ id: number }> {
    return this.http.post<{ id: number }>(this.apiUrl, Computadora);
  }

  actualizarComputadora(id: number, Computadora: Computadora): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, Computadora);
  }

  eliminarComputadora(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
