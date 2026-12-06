import { Component, OnInit } from '@angular/core';
import { Requerimiento } from 'src/app/model/Requerimiento';
import { DialogService } from 'src/app/services/dialog.service';
import { RequerimientosService } from 'src/app/services/requerimientos.service';

@Component({
  selector: 'app-ver-requerimientos',
  templateUrl: './ver-requerimientos.component.html',
  styleUrls: ['./ver-requerimientos.component.css'],
})
export class VerRequerimientosComponent implements OnInit {
  requerimientos: Requerimiento[] = [];
  columnas = ['id', 'estado', 'docente', 'laboratorio', 'tipo', 'acciones'];
  // '' significa "Todos": no se manda el filtro a la API.
  estadoFiltro = '';

  constructor(
    private requerimientosService: RequerimientosService,
    private dialogService: DialogService,
  ) {}

  ngOnInit(): void {
    this.cargar();
  }

  // El filtro lo resuelve la API: GET /api/requerimientos?estado=...
  cargar(): void {
    this.requerimientosService.getRequerimientos(this.estadoFiltro).subscribe({
      next: (res) => (this.requerimientos = res),
      error: (err) => this.dialogService.errorGenerico(err),
    });
  }
}
