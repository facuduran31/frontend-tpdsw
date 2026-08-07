import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Laboratorio } from '../model/Laboratorio';
import { Computadora } from '../model/Computadora';
import { environment } from 'src/environment/environment';

@Injectable({
  providedIn: 'root',
})
export class LaboratorioService {
  private apiUrl = environment.url + '/api/laboratorios';

  constructor(private http: HttpClient) {}

  guardarLaboratorio(
    laboratorio: Laboratorio,
    isEdit: boolean,
  ): Observable<{ id: number }> {
    if (isEdit == true) {
      return this.actualizarLaboratorio(laboratorio.idLaboratorio, laboratorio);
    } else {
      return this.crearLaboratorio(laboratorio);
    }
  }

  getLaboratorios(): Observable<Laboratorio[] | null> {
    return this.http.get<Laboratorio[]>(this.apiUrl);
  }

  getLaboratorio(id: number): Observable<Laboratorio | null> {
    return this.http.get<Laboratorio>(`${this.apiUrl}/${id}`);
  }

  getComputadorasByLaboratorioId(id: number): Observable<Computadora[] | null> {
    return this.http.get<Computadora[]>(`${this.apiUrl}/${id}/computadoras`);
  }

  crearLaboratorio(Laboratorio: Laboratorio): Observable<{ id: number }> {
    return this.http.post<{ id: number }>(this.apiUrl, Laboratorio);
  }

  actualizarLaboratorio(id: number, Laboratorio: Laboratorio): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, Laboratorio);
  }

  eliminarLaboratorio(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
