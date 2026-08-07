import { Component, OnInit } from '@angular/core';
import { MaquinaVirtual } from '../../model/MaquinaVirtual';
import { MaquinasVirtualesService } from '../../services/maquinas-virtuales.service';
import { Router } from '@angular/router';
import { DialogService } from 'src/app/services/dialog.service';

@Component({
  selector: 'app-maquinas-virtuales',
  templateUrl: './maquinas-virtuales.component.html',
  styleUrls: ['./maquinas-virtuales.component.css'],
})
export class MaquinasVirtualesComponent implements OnInit {
  maquinasVirtuales: MaquinaVirtual[] = [];
  columnas = ['id', 'sistemaOperativo', 'materias', 'programas', 'acciones'];

  constructor(
    private maquinasService: MaquinasVirtualesService,
    private router: Router,
    private dialogService: DialogService,
  ) {}

  ngOnInit(): void {
    this.obtenerMaquinasVirtuales();
  }

  sesionExpirada(): void {
    this.dialogService
      .alert('Su sesión ha expirado, por favor inicie sesión nuevamente.', 'Sesión expirada')
      .then(() => this.router.navigate(['']));
  }

  async openModal(maquinaVirtual: MaquinaVirtual) {
    const confirmado = await this.dialogService.confirm(
      '¿Seguro que desea eliminar la máquina virtual?',
    );
    if (confirmado) {
      this.borrarMaquinaVirtual(maquinaVirtual);
    }
  }

  borrarMaquinaVirtual(maquinaVirtual: MaquinaVirtual): void {
    this.maquinasService
      .eliminarMaquinaVirtual(maquinaVirtual.idMaquinaVirtual)
      .subscribe(
        (maquinaVirtual) => {
          this.obtenerMaquinasVirtuales();
        },
        (error) => {
          console.log('Error al borrar la máquina virtual:', error);
        },
      );
  }

  obtenerMaquinasVirtuales(): void {
    this.maquinasService.getMaquinasVirtuales().subscribe(
      (maquinas) => {
        if (maquinas === null) {
          this.sesionExpirada();
          this.router.navigate(['']);
        } else {
          this.maquinasVirtuales = maquinas;
        }
      },
      (error) => {
        if (error.status === 401) {
          this.sesionExpirada();
          this.router.navigate(['']);
        } else {
          console.log('Error al obtener las máquinas virtuales:', error);
        }
      },
    );
  }
}
