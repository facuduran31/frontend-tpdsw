import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environment/environment';

@Injectable({
  providedIn: 'root',
})
export class ArchivosService {
  private apiUrl = environment.url + '/api/archivos';

  constructor(private http: HttpClient) {}

  // Sube una imagen (campo "file") y devuelve la ruta que hay que guardar en la computadora.
  subirImagen(archivo: File): Observable<{ imagen: string }> {
    const formData = new FormData();
    formData.append('file', archivo);
    return this.http.post<{ imagen: string }>(this.apiUrl, formData);
  }
}
