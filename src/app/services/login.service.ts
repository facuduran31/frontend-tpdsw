import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from 'src/environment/environment';
import { Usuario } from '../model/Usuario';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  private apiURL = environment.url + '/api/login';

  constructor(private http: HttpClient) {}

  // La API devuelve un objeto plano; acá lo convertimos en una instancia de Usuario.
  verifyToken(): Observable<Usuario> {
    return this.http
      .get<Usuario>(this.apiURL + '/verify')
      .pipe(map((u) => new Usuario(u.legajo, u.nombre, u.apellido, u.email, u.tipoUsuario)));
  }

  login(
    email: string,
    password: string,
  ): Observable<{ token: string; usuarioAutenticado: Usuario }> {
    return this.http.post<{ token: string; usuarioAutenticado: Usuario }>(this.apiURL, {
      email,
      password,
    });
  }
}
