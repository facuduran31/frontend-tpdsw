import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MaquinaVirtual } from '../model/MaquinaVirtual';
import { environment } from 'src/environment/environment';

@Injectable({
  providedIn: 'root',
})
export class MaquinasVirtualesService {
  private apiUrl = environment.url + '/api/maquinasvirtuales';

  constructor(private http: HttpClient) {}

  guardarMaquinaVirtual(
    maquinaVirtual: MaquinaVirtual,
    isEdit: boolean,
  ): Observable<{ id: number }> {
    if (isEdit == true) {
      return this.actualizarMaquinaVirtual(
        maquinaVirtual.idMaquinaVirtual,
        maquinaVirtual,
      );
    } else {
      return this.crearMaquinaVirtual(maquinaVirtual);
    }
  }

  getMaquinasVirtuales(): Observable<MaquinaVirtual[] | null> {
    return this.http.get<MaquinaVirtual[]>(this.apiUrl);
  }

  getMaquinaVirtual(id: number): Observable<MaquinaVirtual | null> {
    return this.http.get<MaquinaVirtual>(`${this.apiUrl}/${id}`);
  }

  crearMaquinaVirtual(
    maquinaVirtual: MaquinaVirtual,
  ): Observable<{ id: number }> {
    return this.http.post<{ id: number }>(this.apiUrl, maquinaVirtual);
  }

  actualizarMaquinaVirtual(
    id: number,
    maquinaVirtual: MaquinaVirtual,
  ): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, maquinaVirtual);
  }

  eliminarMaquinaVirtual(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
