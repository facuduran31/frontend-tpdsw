import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { LoginService } from '../services/login.service';

function verificarRol(rolEsperado: string) {
  const router = inject(Router);
  const loginService = inject(LoginService);
  const token = localStorage.getItem('token') || '';

  return loginService.verifyToken(token).pipe(
    map((response) => {
      if (response.usuarioAutenticado.tipoUsuario === rolEsperado) {
        return true;
      }
      alert('No tiene permisos para acceder a esta sección');
      return router.parseUrl('/');
    }),
    catchError(() => {
      localStorage.removeItem('token');
      return of(router.parseUrl('/login'));
    }),
  );
}

export const verifyTokenDocente = () => verificarRol('Docente');

export const verifyTokenEncargado = () => verificarRol('Encargado');
