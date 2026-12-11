import { Injectable } from '@angular/core';

// Único lugar que toca el localStorage: el token y el legajo se guardan y se borran juntos,
// así la sesión nunca queda a medias. Solo se borran las claves de esta aplicación.
@Injectable({
  providedIn: 'root',
})
export class SesionService {
  iniciar(token: string, legajo: string): void {
    localStorage.setItem('token', token);
    localStorage.setItem('legajo', legajo);
  }

  token(): string | null {
    return localStorage.getItem('token');
  }

  legajo(): string | null {
    return localStorage.getItem('legajo');
  }

  cerrar(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('legajo');
  }
}
