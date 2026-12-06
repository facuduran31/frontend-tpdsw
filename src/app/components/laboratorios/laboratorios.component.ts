import { Component, OnInit } from '@angular/core';
import { Laboratorio } from 'src/app/model/Laboratorio';
import { DialogService } from 'src/app/services/dialog.service';
import { LaboratorioService } from 'src/app/services/laboratorios.service';

@Component({
  selector: 'app-laboratorios',
  templateUrl: './laboratorios.component.html',
  styleUrls: ['./laboratorios.component.css'],
})
export class LaboratoriosComponent implements OnInit {
  constructor(
    private dialogService: DialogService,
    private laboratoriosService: LaboratorioService,
  ) {}

  laboratorios: Laboratorio[] = [];
  columnas = ['id', 'nombre', 'acciones'];

  ngOnInit(): void {
    this.obtenerLaboratorios();
  }

  async openModal(laboratorio: Laboratorio) {
    const confirmado = await this.dialogService.confirm(
      '¿Seguro que desea eliminar el laboratorio?',
    );
    if (confirmado) {
      this.borrarLaboratorio(laboratorio);
    }
  }

  borrarLaboratorio(laboratorio: Laboratorio): void {
    this.laboratoriosService
      .eliminarLaboratorio(laboratorio.idLaboratorio)
      .subscribe({
        next: () => this.obtenerLaboratorios(),
        error: (err) => this.dialogService.errorGenerico(err),
      });
  }

  obtenerLaboratorios(): void {
    this.laboratoriosService.getLaboratorios().subscribe({
      next: (laboratorios) => (this.laboratorios = laboratorios ?? []),
      error: (err) => this.dialogService.errorGenerico(err),
    });
  }
}
