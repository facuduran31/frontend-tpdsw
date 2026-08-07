import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Requerimiento } from '../model/Requerimiento';
import { environment } from 'src/environment/environment';

@Injectable({
  providedIn: 'root',
})
export class RequerimientosService {
  private apiUrl = environment.url + '/api/requerimientos';

  constructor(private http: HttpClient) {}

  guardarRequerimiento(
    requerimiento: Requerimiento,
    isEdit: boolean,
  ): Observable<{ id: number }> {
    if (isEdit == true && requerimiento.idRequerimiento) {
      return this.actualizarRequerimiento(
        requerimiento.idRequerimiento,
        requerimiento,
      );
    } else {
      return this.crearRequerimiento(requerimiento);
    }
  }

  getRequerimientos(): Observable<Requerimiento[] | null> {
    return this.http.get<Requerimiento[]>(this.apiUrl);
  }

  getRequerimiento(id: number): Observable<Requerimiento | null> {
    return this.http.get<Requerimiento>(`${this.apiUrl}/${id}`);
  }

  getRequerimientoByIdDocente(id: number): Observable<Requerimiento[] | null> {
    return this.http.get<Requerimiento[]>(`${this.apiUrl}/docente/${id}`);
  }

  crearRequerimiento(requerimiento: Requerimiento): Observable<{ id: number }> {
    requerimiento.legajoDocente = localStorage.getItem('legajo');
    requerimiento.estado = 'Pendiente';
    return this.http.post<{ id: number }>(this.apiUrl, requerimiento);
  }

  actualizarRequerimiento(
    id: number,
    requerimiento: Requerimiento,
  ): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, requerimiento);
  }

  eliminarRequerimiento(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
