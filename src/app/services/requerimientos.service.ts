import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Requerimiento } from '../model/Requerimiento';
import { EstadoRequerimiento } from '../model/tipos';
import { environment } from 'src/environment/environment';

// Lo que el encargado manda al atender un requerimiento (PATCH /:id/atender).
export interface AtenderRequerimiento {
  estado: 'Atendido' | 'Finalizado';
  comentarioEncargado?: string;
  idLaboratorio?: number | null;
}

@Injectable({
  providedIn: 'root',
})
export class RequerimientosService {
  private apiUrl = environment.url + '/api/requerimientos';

  constructor(private http: HttpClient) {}

  guardarRequerimiento(
    requerimiento: Partial<Requerimiento>,
    id: number | null,
  ): Observable<any> {
    if (id) {
      return this.actualizarRequerimiento(id, requerimiento);
    } else {
      return this.crearRequerimiento(requerimiento);
    }
  }

  // estado puede ser uno o varios separados por coma ("Pendiente,Atendido"); vacío trae todos.
  getRequerimientos(estado: string = ''): Observable<Requerimiento[]> {
    return this.http.get<Requerimiento[]>(this.apiUrl, { params: this.filtro(estado) });
  }

  getRequerimiento(id: number): Observable<Requerimiento> {
    return this.http.get<Requerimiento>(`${this.apiUrl}/${id}`);
  }

  getRequerimientosDeDocente(legajo: string, estado: string = ''): Observable<Requerimiento[]> {
    return this.http.get<Requerimiento[]>(`${this.apiUrl}/docente/${legajo}`, {
      params: this.filtro(estado),
    });
  }

  crearRequerimiento(requerimiento: Partial<Requerimiento>): Observable<{ id: number }> {
    return this.http.post<{ id: number }>(this.apiUrl, requerimiento);
  }

  actualizarRequerimiento(id: number, requerimiento: Partial<Requerimiento>): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, requerimiento);
  }

  atenderRequerimiento(
    id: number,
    datos: AtenderRequerimiento,
  ): Observable<{ requerimiento: Requerimiento; mailEnviado: boolean }> {
    return this.http.patch<{ requerimiento: Requerimiento; mailEnviado: boolean }>(
      `${this.apiUrl}/${id}/atender`,
      datos,
    );
  }

  cancelarRequerimiento(id: number): Observable<any> {
    return this.http.patch(`${this.apiUrl}/${id}/cancelar`, {});
  }

  private filtro(estado: string): HttpParams {
    return estado ? new HttpParams().set('estado', estado) : new HttpParams();
  }
}
