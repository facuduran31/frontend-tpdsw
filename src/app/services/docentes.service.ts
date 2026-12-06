import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Docente } from '../model/Docente';
import { Observable } from 'rxjs';
import { environment } from 'src/environment/environment';

@Injectable({
  providedIn: 'root',
})
export class DocentesService {
  private apiUrl = environment.url + '/api/docentes';

  constructor(private http: HttpClient) {}

  guardarDocente(docente: Docente, isEdit: boolean): Observable<any> {
    if (isEdit) {
      return this.actualizarDocente(docente.legajo, docente);
    } else {
      return this.crearDocente(docente);
    }
  }

  getDocentes(): Observable<Docente[]> {
    return this.http.get<Docente[]>(this.apiUrl);
  }

  getDocenteByLegajo(legajo: string): Observable<Docente> {
    return this.http.get<Docente>(`${this.apiUrl}/${legajo}`);
  }

  crearDocente(docente: Docente): Observable<{ id: number }> {
    return this.http.post<{ id: number }>(this.apiUrl, docente);
  }

  actualizarDocente(legajo: string, docente: Docente): Observable<Docente> {
    return this.http.put<Docente>(`${this.apiUrl}/${legajo}`, docente);
  }

  eliminarDocente(legajo: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${legajo}`);
  }
}
