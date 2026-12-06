import { Component, OnInit } from '@angular/core';
import { Requerimiento } from 'src/app/model/Requerimiento';
import { RequerimientosService } from 'src/app/services/requerimientos.service';

@Component({
  selector: 'app-ver-requerimientos',
  templateUrl: './ver-requerimientos.component.html',
  styleUrls: ['./ver-requerimientos.component.css'],
})
export class VerRequerimientosComponent implements OnInit {
  requerimientos: Requerimiento[] = [];
  columnas = ['id', 'estado', 'docente', 'tipo', 'acciones'];

  constructor(
    private requerimientosService: RequerimientosService,
  ) {}

  ngOnInit(): void {
    this.requerimientosService.getRequerimientos().subscribe(
      (res) => {
        if (res != null) this.requerimientos = res;
      },
      (err) => console.error(err),
    );
  }
}
