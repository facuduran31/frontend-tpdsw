import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { LoginService } from 'src/app/services/login.service';
import { DialogService } from 'src/app/services/dialog.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  email: string = '';
  password: string = '';

  constructor(
    private loginService: LoginService,
    private router: Router,
    private dialogService: DialogService,
  ) {
    this.validarSesionActiva();
  }

  login() {
    this.loginService.login(this.email, this.password).subscribe({
      next: (response) => {
        localStorage.setItem('token', response.token);
        localStorage.setItem('legajo', response.usuarioAutenticado.legajo);
        this.validarSesionActiva();
      },
      error: (err) =>
        this.dialogService.alert(
          err.error?.mensaje ?? 'El email o la contraseña son incorrectos.',
          'Error al iniciar sesión',
        ),
    });
  }

  // Si ya hay una sesión válida, va directo al panel que corresponde al rol.
  validarSesionActiva() {
    if (localStorage.getItem('token') == null) {
      return;
    }
    this.loginService.verifyToken().subscribe({
      next: (usuario) =>
        this.router.navigate([usuario.esEncargado() ? '/panelencargado' : '/paneldocente']),
      error: () => localStorage.clear(),
    });
  }
}
