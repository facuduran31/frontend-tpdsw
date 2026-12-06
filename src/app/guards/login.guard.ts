import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { TipoUsuario } from '../model/tipos';
import { LoginService } from '../services/login.service';
import { DialogService } from '../services/dialog.service';

function verificarRol(rolEsperado: TipoUsuario) {
  const router = inject(Router);
  const loginService = inject(LoginService);
  const dialogService = inject(DialogService);

  return loginService.verifyToken().pipe(
    map((usuario) => {
      if (usuario.tipoUsuario === rolEsperado) {
        return true;
      }
      dialogService.alert('No tiene permisos para acceder a esta sección', 'Acceso denegado');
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
