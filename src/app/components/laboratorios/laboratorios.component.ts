import { Component, OnInit } from '@angular/core';
import { Laboratorio } from 'src/app/model/Laboratorio';
import { DialogService } from 'src/app/services/dialog.service';
import { LaboratorioService } from 'src/app/services/laboratorios.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-laboratorios',
  templateUrl: './laboratorios.component.html',
  styleUrls: ['./laboratorios.component.css'],
})
export class LaboratoriosComponent implements OnInit {
  constructor(
    private router: Router,
    private dialogService: DialogService,
    private laboratoriosService: LaboratorioService,
  ) {}

  laboratorios: Laboratorio[] = [];
  columnas = ['id', 'nombre', 'acciones'];

  ngOnInit(): void {
    this.obtenerLaboratorios();
  }

  sesionExpirada(): void {
    this.dialogService
      .alert('Su sesión ha expirado, por favor inicie sesión nuevamente.', 'Sesión expirada')
      .then(() => this.router.navigate(['']));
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
      .subscribe(
        (maquinaVirtual) => {
          this.obtenerLaboratorios();
        },
        (error) => {
          console.log('Error al borrar el laboratorio:', error);
        },
      );
  }

  obtenerLaboratorios(): void {
    this.laboratoriosService.getLaboratorios().subscribe(
      (laboratorios) => {
        if (laboratorios === null) {
          this.sesionExpirada();
          this.router.navigate(['']);
        } else {
          this.laboratorios = laboratorios;
        }
      },
      (error) => {
        if (error.status === 401) {
          this.sesionExpirada();
          this.router.navigate(['']);
        } else {
          console.log('Error al obtener los laboratorios:', error);
        }
      },
    );
  }
}
