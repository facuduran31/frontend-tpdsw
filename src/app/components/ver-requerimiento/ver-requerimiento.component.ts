import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Laboratorio } from 'src/app/model/Laboratorio';
import { Requerimiento } from 'src/app/model/Requerimiento';
import { LaboratorioService } from 'src/app/services/laboratorios.service';
import { RequerimientosService } from 'src/app/services/requerimientos.service';
import { DialogService } from 'src/app/services/dialog.service';

@Component({
  selector: 'app-ver-requerimiento',
  templateUrl: './ver-requerimiento.component.html',
  styleUrls: ['./ver-requerimiento.component.css'],
})
export class VerRequerimientoComponent implements OnInit {
  idRequerimiento: number = 0;
  requerimiento: Requerimiento | null = null;
  laboratorios: Laboratorio[] = [];

  // Datos del formulario "Atender" (se mandan a PATCH /:id/atender).
  estadoNuevo: 'Atendido' | 'Finalizado' = 'Atendido';
  comentario = '';
  idLaboratorio: number | null = null;

  // Resultado de la última atención: se muestra en pantalla si se avisó por mail al docente.
  mailEnviado: boolean | null = null;

  // Mientras se espera la respuesta de la API el botón queda deshabilitado (evita el doble envío)
  guardando: boolean = false;

  constructor(
    private requerimientosService: RequerimientosService,
    private laboratoriosService: LaboratorioService,
    private route: ActivatedRoute,
    private dialogService: DialogService,
  ) {}

  ngOnInit(): void {
    this.idRequerimiento = Number(this.route.snapshot.params['id']);
    this.cargarRequerimiento();
    this.laboratoriosService.getLaboratorios().subscribe({
      next: (data) => (this.laboratorios = data ?? []),
      error: (err) => this.dialogService.errorGenerico(err),
    });
  }

  cargarRequerimiento(): void {
    this.requerimientosService.getRequerimiento(this.idRequerimiento).subscribe({
      next: (data) => {
        this.requerimiento = data;
        this.estadoNuevo = data.estado === 'Atendido' ? 'Finalizado' : 'Atendido';
        this.comentario = data.comentarioEncargado ?? '';
        this.idLaboratorio = data.laboratorio?.idLaboratorio ?? null;
      },
      error: (err) => this.dialogService.errorGenerico(err),
    });
  }

  // Se puede atender mientras no esté cerrado ni cancelado.
  puedeAtender(): boolean {
    return this.requerimiento?.estado === 'Pendiente' || this.requerimiento?.estado === 'Atendido';
  }

  esReserva(): boolean {
    return this.requerimiento?.tipoRequerimiento === 'Reserva de laboratorio';
  }

  atender(): void {
    this.guardando = true;
    this.requerimientosService
      .atenderRequerimiento(this.idRequerimiento, {
        estado: this.estadoNuevo,
        comentarioEncargado: this.comentario,
        idLaboratorio: this.esReserva() ? this.idLaboratorio : null,
      })
      .subscribe({
        next: (res) => {
          this.guardando = false; // acá se queda en la misma pantalla, así que se libera el botón
          this.mailEnviado = res.mailEnviado;
          this.cargarRequerimiento();
          this.dialogService.alert(
            res.mailEnviado
              ? 'Estado actualizado y docente notificado por mail.'
              : 'Estado actualizado. El aviso por mail al docente no se envió.',
            'Estado actualizado',
          );
        },
        error: (err) => {
          this.guardando = false;
          this.dialogService.errorGenerico(err);
        },
      });
  }
}
