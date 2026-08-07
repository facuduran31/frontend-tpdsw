import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Laboratorio } from 'src/app/model/Laboratorio';
import { Requerimiento } from 'src/app/model/Requerimiento';
import { LaboratorioService } from 'src/app/services/laboratorios.service';
import { RequerimientosService } from 'src/app/services/requerimientos.service';
import { DialogService } from 'src/app/services/dialog.service';
import { DocentesService } from 'src/app/services/docentes.service';

@Component({
  selector: 'app-ver-requerimiento',
  templateUrl: './ver-requerimiento.component.html',
  styleUrls: ['./ver-requerimiento.component.css'],
})
export class VerRequerimientoComponent implements OnInit {
  idRequerimiento: number = 0;
  laboratorios: Laboratorio[] = [];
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
    private requerimientosService: RequerimientosService,
    private laboratoriosService: LaboratorioService,
    private docentesService: DocentesService,
    private route: ActivatedRoute,
    private dialogService: DialogService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    const routeSnapshot = this.route.snapshot;
    this.idRequerimiento = routeSnapshot.params['id'];
    this.requerimientosService.getRequerimiento(this.idRequerimiento).subscribe(
      (data) => {
        if (data != null) {
          this.requerimiento = data;
          this.getLaboratorios();
          if (this.requerimiento.legajoDocente != null)
            this.getDocente(this.requerimiento.legajoDocente);
        }
      },
      (err) => {
        console.error(err);
      },
    );
  }

  getDocente(legajo: string) {
    this.docentesService.getDocenteByLegajo(legajo).subscribe(
      (docente) => {
        if (docente != null) {
          this.requerimiento.docente = docente.apellido + ', ' + docente.nombre;
        }
      },
      (err) => {
        console.error(err);
      },
    );
  }

  getLaboratorios() {
    this.laboratoriosService.getLaboratorios().subscribe(
      (data) => {
        if (data != null) this.laboratorios = data;
      },
      (err) => {
        console.error(err);
      },
    );
  }

  guardarRequerimiento(requerimiento: Requerimiento) {
    if (requerimiento.idRequerimiento != null) {
      this.requerimientosService
        .actualizarRequerimiento(requerimiento.idRequerimiento, requerimiento)
        .subscribe((data) => {
          const mensaje = data.mailEnviado
            ? 'Estado actualizado y docente notificado.'
            : 'Estado actualizado (sin notificación).';
          this.dialogService.alert(mensaje, 'Estado actualizado');
        });
    }
  }

  openModal() {
    this.dialogService
      .alert(
        'Se ha actualizado el estado de la reserva y se ha notificado al docente.',
        'Cambios guardados',
      )
      .then(() => {
        this.router.navigate(['']);
      });
  }
}
