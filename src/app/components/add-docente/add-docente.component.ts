import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Docente } from 'src/app/model/Docente';
import { DialogService } from 'src/app/services/dialog.service';
import { DocentesService } from 'src/app/services/docentes.service';

@Component({
  selector: 'app-add-docente',
  templateUrl: './add-docente.component.html',
  styleUrls: ['./add-docente.component.css'],
})
export class AddDocenteComponent implements OnInit {
  docente: Docente = {
    legajo: '',
    nombre: '',
    apellido: '',
    email: '',
    tipoUsuario: 'Docente',
    password: '',
  };

  isEdit: boolean = false;

  // Mientras se espera la respuesta de la API el botón queda deshabilitado (evita el doble envío)
  guardando: boolean = false;

  constructor(
    private docentesService: DocentesService,
    private route: ActivatedRoute,
    private dialogService: DialogService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    const legajo = this.route.snapshot.params['legajo'];
    if (legajo) {
      this.isEdit = true;
      this.docentesService.getDocenteByLegajo(legajo).subscribe({
        next: (docente) => (this.docente = { ...docente, password: '' }),
        error: (err) => this.dialogService.errorGenerico(err),
      });
    }
  }

  validar(): string | null {
    const d = this.docente;
    if (!d.legajo || !d.nombre || !d.apellido || !d.email) {
      return 'Complete legajo, nombre, apellido y email.';
    }
    if (!this.isEdit && !d.password) {
      return 'La contraseña es obligatoria al crear un usuario.';
    }
    return null;
  }

  onSubmit(): void {
    const error = this.validar();
    if (error) {
      this.dialogService.alert(error, 'Revise el formulario');
      return;
    }

    // En edición, una contraseña vacía no se manda para que la API no la cambie.
    const datos = { ...this.docente };
    if (!datos.password) {
      delete datos.password;
    }

    this.guardando = true;
    this.docentesService.guardarDocente(datos, this.isEdit).subscribe({
      next: () => {
        const mensaje = this.isEdit
          ? 'Se ha editado con éxito el usuario'
          : 'Se ha creado con éxito el usuario';
        this.dialogService
          .alert(mensaje, this.isEdit ? 'Edición completa' : 'Carga completa')
          .then(() => this.router.navigate(['/docentes']));
      },
      // Legajo o email repetidos llegan como 409 con el motivo en "mensaje".
      error: (err) => {
        this.guardando = false;
        this.dialogService.errorGenerico(err);
      },
    });
  }
}
