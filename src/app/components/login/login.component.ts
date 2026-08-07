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
  constructor(
    private loginService: LoginService,
    private router: Router,
    private dialogService: DialogService,
  ) {
    this.validarSesionActiva();
  }

  email: string = '';
  password: string = '';
  token: string = '';

  login() {
    this.loginService.login(this.email, this.password).subscribe(
      (response) => {
        this.token = response.token;
        localStorage.setItem('token', this.token);
        localStorage.setItem('legajo', response.usuarioAutenticado.legajo);
        this.validarSesionActiva();
      },
      (error) => {
        console.log(error);
        this.openModal();
      },
    );
  }

  openModal() {
    this.dialogService
      .alert(
        'El email o la contraseña son incorrectos, por favor verifique los datos ingresados.',
        'Error al iniciar sesión',
      )
      .then(() => this.router.navigate(['']));
  }

  sesionExpirada(): void {
    this.dialogService
      .alert('Su sesión ha expirado, por favor inicie sesión nuevamente.', 'Sesión expirada')
      .then(() => this.router.navigate(['']));
  }

  validarSesionActiva() {
    const token = localStorage.getItem('token');
    if (token != null) {
      this.loginService.verifyToken(token).subscribe((response) => {
        if (response.isTokenExpirado == true) {
          this.router.navigate(['']);
        } else {
          if (response.usuarioAutenticado.tipoUsuario === 'Encargado') {
            this.router.navigate(['/panelencargado']);
          } else {
            this.router.navigate(['/paneldocente']);
          }
        }
      });
    } else {
      this.router.navigate(['']);
    }
  }
}
