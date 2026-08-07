import { Component, OnInit } from '@angular/core';
import { Requerimiento } from '../../model/Requerimiento';
import { RequerimientosService } from 'src/app/services/requerimientos.service';
import { DialogService } from 'src/app/services/dialog.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-add-requerimiento',
  templateUrl: './add-requerimiento.component.html',
  styleUrls: ['./add-requerimiento.component.css'],
})
export class AddRequerimientoComponent implements OnInit {
  isEdit: boolean = false;

  requerimiento: Requerimiento = {
    idRequerimiento: null,
    tipoRequerimiento: '',
    tipoReserva: '',
    estado: '',
    comentarioEncargado: '',
    legajoEncargado: null,
    legajoDocente: null,
    hdmi: false,
    vga: false,
    mouse: false,
    idLaboratorio: null,
    descripcion: '',
    materia: '',
    fechaInicio: null,
    fechaFin: null,
    horaInicio: null,
    horaFin: null,
    proyector: false,
    zapatilla: false,
    docente: '',
  };

  constructor(
    private requerimientoService: RequerimientosService,
    private dialogService: DialogService,
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    const routeSnapshot = this.route.snapshot;
    if (
      routeSnapshot.url.length > 0 &&
      routeSnapshot.url[1].path === 'editar'
    ) {
      this.isEdit = true;
    }

    if (this.isEdit) {
      const idRequerimiento = Number(routeSnapshot.params['id']);
      this.loadRequerimiento(idRequerimiento);
    }
  }

  loadRequerimiento(idRequerimiento: number) {
    this.requerimientoService.getRequerimiento(idRequerimiento).subscribe(
      (response) => {
        if (response) {
          this.requerimiento = response;
        }
      },
      (error) => this.openErrorModal(),
    );
  }

  openRequerimientoGuardadoModal(isEdit: boolean): void {
    const mensaje = isEdit
      ? 'Se ha editado con éxito el requerimiento'
      : 'Se ha creado con éxito el requerimiento';
    this.dialogService
      .alert(mensaje, isEdit ? 'Edición completa' : 'Carga completa')
      .then(() => this.router.navigate(['/']));
  }

  openErrorModal(): void {
    this.dialogService
      .alert('No se ha podido procesar la solicitud.', 'Se ha producido un error')
      .then(() => this.router.navigate(['']));
  }

  validar(): string | null {
    if (!this.requerimiento.tipoRequerimiento) {
      return 'Seleccione un tipo de requerimiento.';
    }

    if (this.requerimiento.tipoRequerimiento === 'Otro') {
      return this.requerimiento.descripcion ? null : 'Describa su requerimiento.';
    }

    if (!this.requerimiento.tipoReserva) {
      return 'Seleccione un tipo de reserva.';
    }
    if (!this.requerimiento.fechaInicio) {
      return 'Ingrese la fecha de la reserva.';
    }
    if (!this.requerimiento.materia) {
      return 'Ingrese la materia.';
    }
    if (!this.requerimiento.horaInicio || !this.requerimiento.horaFin) {
      return 'Ingrese la hora de inicio y de fin.';
    }
    if (this.requerimiento.horaFin <= this.requerimiento.horaInicio) {
      return 'La hora de fin debe ser posterior a la hora de inicio.';
    }

    const esAnualOCuatrimestral =
      this.requerimiento.tipoReserva === 'Anual' ||
      this.requerimiento.tipoReserva === 'Cuatrimestral';
    if (esAnualOCuatrimestral) {
      if (!this.requerimiento.fechaFin) {
        return 'Ingrese la fecha de fin de la reserva.';
      }
      if (this.requerimiento.fechaFin < this.requerimiento.fechaInicio) {
        return 'La fecha de fin debe ser posterior a la fecha de inicio.';
      }
    }

    return null;
  }

  submit() {
    const error = this.validar();
    if (error) {
      this.dialogService.alert(error, 'Revise el formulario');
      return;
    }

    this.requerimientoService
      .guardarRequerimiento(this.requerimiento, this.isEdit)
      .subscribe(
        (response) => this.openRequerimientoGuardadoModal(this.isEdit),
        (error) => this.openErrorModal(),
      );
  }
}
