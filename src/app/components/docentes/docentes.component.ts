import { Component, OnInit } from '@angular/core';
import { Docente } from 'src/app/model/Docente';
import { DialogService } from 'src/app/services/dialog.service';
import { DocentesService } from 'src/app/services/docentes.service';

@Component({
  selector: 'app-docentes',
  templateUrl: './docentes.component.html',
  styleUrls: ['./docentes.component.css'],
})
export class DocentesComponent implements OnInit {
  docentes: Docente[] = [];
  columnas = ['legajo', 'nombre', 'email', 'tipoUsuario', 'acciones'];

  constructor(
    private docentesService: DocentesService,
    private dialogService: DialogService,
  ) {}

  ngOnInit(): void {
    this.obtenerDocentes();
  }

  obtenerDocentes(): void {
    this.docentesService.getDocentes().subscribe({
      next: (docentes) => (this.docentes = docentes),
      error: (err) => this.dialogService.errorGenerico(err),
    });
  }

  async borrar(docente: Docente) {
    const confirmado = await this.dialogService.confirm(
      `¿Seguro que desea eliminar a ${docente.apellido}, ${docente.nombre}?`,
    );
    if (!confirmado) {
      return;
    }
    // Si tiene requerimientos o es el propio usuario, la API responde 409 con el motivo.
    this.docentesService.eliminarDocente(docente.legajo).subscribe({
      next: () => this.obtenerDocentes(),
      error: (err) => this.dialogService.errorGenerico(err),
    });
  }
}
