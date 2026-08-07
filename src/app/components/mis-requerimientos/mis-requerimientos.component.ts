import { Component, Input, OnInit } from '@angular/core';
import { Requerimiento } from 'src/app/model/Requerimiento';
import { RequerimientosService } from 'src/app/services/requerimientos.service';
import { DialogService } from 'src/app/services/dialog.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-mis-requerimientos',
  templateUrl: './mis-requerimientos.component.html',
  styleUrls: ['./mis-requerimientos.component.css'],
})
export class MisRequerimientosComponent implements OnInit {
  estadoRequerimientos: string = '';
  requerimientos: Requerimiento[] = [];
  columnas = ['id', 'estado', 'comentario', 'acciones'];

  constructor(
    private requerimientosService: RequerimientosService,
    private dialogService: DialogService,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    let legajo = localStorage.getItem('legajo');

    if (legajo) {
      this.requerimientosService
        .getRequerimientoByIdDocente(+legajo)
        .subscribe((requerimientos) => {
          console.log(requerimientos);
          if (requerimientos) {
            this.estadoRequerimientos =
              this.route.snapshot.paramMap.get('estado') || '';
            if (this.estadoRequerimientos == 'Pendiente') {
              this.requerimientos = requerimientos.filter(
                (requerimiento) =>
                  requerimiento.estado === this.estadoRequerimientos ||
                  requerimiento.estado == 'Atendido',
              );
            } else {
              this.requerimientos = requerimientos.filter(
                (requerimiento) =>
                  requerimiento.estado === this.estadoRequerimientos,
              );
            }
          }
        });
    }
  }

  async openModal(requerimiento: Requerimiento) {
    const confirmado = await this.dialogService.confirm(
      '¿Seguro que desea eliminar el requerimiento?',
    );
    if (confirmado && requerimiento.idRequerimiento) {
      this.requerimientosService
        .eliminarRequerimiento(requerimiento.idRequerimiento)
        .subscribe(
          (res) => {
            this.ngOnInit();
          },
          (err) => {
            console.log(err);
          },
        );
    }
  }
}
