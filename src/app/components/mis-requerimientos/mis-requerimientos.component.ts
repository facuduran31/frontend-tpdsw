import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Requerimiento } from 'src/app/model/Requerimiento';
import { DialogService } from 'src/app/services/dialog.service';
import { RequerimientosService } from 'src/app/services/requerimientos.service';
import { SesionService } from 'src/app/services/sesion.service';

@Component({
  selector: 'app-mis-requerimientos',
  templateUrl: './mis-requerimientos.component.html',
  styleUrls: ['./mis-requerimientos.component.css'],
})
export class MisRequerimientosComponent implements OnInit {
  titulo = 'Todos mis requerimientos';
  estado = '';
  requerimientos: Requerimiento[] = [];
  columnas = ['id', 'tipo', 'estado', 'laboratorio', 'comentario', 'acciones'];

  constructor(
    private requerimientosService: RequerimientosService,
    private dialogService: DialogService,
    private route: ActivatedRoute,
    private router: Router,
    private sesion: SesionService,
  ) {}

  ngOnInit(): void {
    // El estado viene en la URL: /misrequerimientos?estado=Pendiente,Atendido
    this.route.queryParamMap.subscribe((params) => {
      this.estado = params.get('estado') ?? '';
      if (this.estado === 'Pendiente,Atendido') {
        this.titulo = 'Requerimientos en curso';
      } else if (this.estado === 'Finalizado,Cancelado') {
        this.titulo = 'Historial de requerimientos';
      } else {
        this.titulo = 'Todos mis requerimientos';
      }
      this.cargar();
    });
  }

  cargar(): void {
    const legajo = this.sesion.legajo();
    // Sin legajo la sesión está incompleta: se cierra del todo y se vuelve a pedir el ingreso
    if (!legajo) {
      this.sesion.cerrar();
      this.dialogService
        .alert('Su sesión no es válida, por favor inicie sesión nuevamente.', 'Sesión expirada')
        .then(() => this.router.navigate(['/login']));
      return;
    }
    this.requerimientosService.getRequerimientosDeDocente(legajo, this.estado).subscribe({
      next: (res) => (this.requerimientos = res),
      error: (err) => this.dialogService.errorGenerico(err),
    });
  }

  // El docente solo edita mientras el encargado no lo haya tocado.
  puedeEditar(requerimiento: Requerimiento): boolean {
    return requerimiento.estado === 'Pendiente';
  }

  puedeCancelar(requerimiento: Requerimiento): boolean {
    return requerimiento.estado === 'Pendiente' || requerimiento.estado === 'Atendido';
  }

  async cancelar(requerimiento: Requerimiento) {
    const confirmado = await this.dialogService.confirm(
      '¿Seguro que desea cancelar el requerimiento?',
      'Confirme la acción antes de continuar.',
      'Cancelar requerimiento',
    );
    if (confirmado && requerimiento.idRequerimiento) {
      this.requerimientosService.cancelarRequerimiento(requerimiento.idRequerimiento).subscribe({
        next: () => this.cargar(),
        error: (err) => this.dialogService.errorGenerico(err),
      });
    }
  }
}
