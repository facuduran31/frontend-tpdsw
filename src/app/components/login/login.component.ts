import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { LoginService } from 'src/app/services/login.service';
import { DialogService } from 'src/app/services/dialog.service';
import { SesionService } from 'src/app/services/sesion.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  email: string = '';
  password: string = '';

  // Mientras se espera la respuesta de la API el botón queda deshabilitado (evita el doble envío)
  guardando: boolean = false;

  constructor(
    private loginService: LoginService,
    private router: Router,
    private dialogService: DialogService,
    private sesion: SesionService,
  ) {
    this.validarSesionActiva();
  }

  login() {
    // El Enter de los campos también llama a login(): si ya hay un pedido en curso, no se manda otro
    if (this.guardando) {
      return;
    }
    this.guardando = true;
    this.loginService.login(this.email, this.password).subscribe({
      next: (response) => {
        this.sesion.iniciar(response.token, response.usuarioAutenticado.legajo);
        this.validarSesionActiva();
      },
      error: (err) => {
        this.guardando = false;
        this.dialogService.alert(
          err.error?.mensaje ?? 'El email o la contraseña son incorrectos.',
          'Error al iniciar sesión',
        );
      },
    });
  }

  // Si ya hay una sesión válida, va directo al panel que corresponde al rol.
  validarSesionActiva() {
    if (this.sesion.token() == null) {
      return;
    }
    this.loginService.verifyToken().subscribe({
      next: (usuario) =>
        this.router.navigate([usuario.esEncargado() ? '/panelencargado' : '/paneldocente']),
      error: (err) => {
        this.guardando = false;
        // Solo un 401 significa que la sesión ya no sirve. Un corte de red o la API caída no la borran.
        if (err.status === 401) {
          this.sesion.cerrar();
          return;
        }
        this.dialogService.alert(
          'No se pudo verificar la sesión. Revise la conexión y vuelva a intentar.',
          'Sin conexión con el servidor',
        );
      },
    });
  }
}
