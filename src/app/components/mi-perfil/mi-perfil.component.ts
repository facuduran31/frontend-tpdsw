import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Docente } from 'src/app/model/Docente';
import { DialogService } from 'src/app/services/dialog.service';
import { DocentesService } from 'src/app/services/docentes.service';
import { LoginService } from 'src/app/services/login.service';

// Pantalla para que cualquier usuario logueado edite sus datos y cambie su contraseña.
// Usa el mismo endpoint que la edición del encargado: PUT /api/docentes/:legajo.
@Component({
  selector: 'app-mi-perfil',
  templateUrl: './mi-perfil.component.html',
})
export class MiPerfilComponent implements OnInit {
  perfil: Docente = {
    legajo: '',
    nombre: '',
    apellido: '',
    email: '',
    tipoUsuario: 'Docente',
    password: '',
    passwordActual: '',
  };

  // Mientras se espera la respuesta de la API el botón queda deshabilitado (evita el doble envío)
  guardando: boolean = false;

  constructor(
    private loginService: LoginService,
    private docentesService: DocentesService,
    private dialogService: DialogService,
    private router: Router,
  ) {}

  // Los datos del usuario logueado los devuelve GET /api/login/verify
  ngOnInit(): void {
    this.loginService.verifyToken().subscribe({
      next: (usuario) => {
        this.perfil = { ...this.perfil, ...usuario, password: '', passwordActual: '' };
      },
      error: (err) => this.dialogService.errorGenerico(err),
    });
  }

  validar(): string | null {
    const p = this.perfil;
    if (!p.nombre || !p.apellido || !p.email) {
      return 'Complete nombre, apellido y email.';
    }
    if (p.password && !p.passwordActual) {
      return 'Para cambiar la contraseña ingrese también la contraseña actual.';
    }
    return null;
  }

  onSubmit(): void {
    const error = this.validar();
    if (error) {
      this.dialogService.alert(error, 'Revise el formulario');
      return;
    }

    // Si no se escribió una contraseña nueva, no se manda ninguna de las dos
    const datos = { ...this.perfil };
    if (!datos.password) {
      delete datos.password;
      delete datos.passwordActual;
    }

    this.guardando = true;
    this.docentesService.actualizarDocente(this.perfil.legajo, datos).subscribe({
      next: () => {
        this.dialogService
          .alert('Sus datos se guardaron correctamente.', 'Perfil actualizado')
          .then(() => this.router.navigate(['/']));
      },
      // Una contraseña actual incorrecta llega como 400 con el motivo en "mensaje"
      error: (err) => {
        this.guardando = false;
        this.dialogService.errorGenerico(err);
      },
    });
  }
}
