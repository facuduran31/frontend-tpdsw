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

  getDocentes(): Observable<Docente[] | null> {
    return this.http.get<Docente[]>(this.apiUrl);
  }

  getDocenteByLegajo(legajo: string): Observable<Docente | null> {
    return this.http.get<Docente>(`${this.apiUrl}/${legajo}`);
  }
}
