import { Component, OnInit } from '@angular/core';
import { MaquinaVirtual } from '../../model/MaquinaVirtual';
import { MaquinasVirtualesService } from '../../services/maquinas-virtuales.service';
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
    private dialogService: DialogService,
  ) {}

  ngOnInit(): void {
    this.obtenerMaquinasVirtuales();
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
      .subscribe({
        next: () => this.obtenerMaquinasVirtuales(),
        error: (err) => this.dialogService.errorGenerico(err),
      });
  }

  obtenerMaquinasVirtuales(): void {
    this.maquinasService.getMaquinasVirtuales().subscribe({
      next: (maquinas) => (this.maquinasVirtuales = maquinas ?? []),
      error: (err) => this.dialogService.errorGenerico(err),
    });
  }
}
