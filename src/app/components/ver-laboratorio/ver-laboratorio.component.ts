import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Computadora } from 'src/app/model/Computadora';
import { ComputadorasService } from 'src/app/services/computadoras.service';
import { DialogService } from 'src/app/services/dialog.service';
import { LaboratorioService } from 'src/app/services/laboratorios.service';
import { environment } from 'src/environment/environment';

@Component({
  selector: 'app-ver-laboratorio',
  templateUrl: './ver-laboratorio.component.html',
  styleUrls: ['./ver-laboratorio.component.css'],
})
export class VerLaboratorioComponent implements OnInit {
  computadoras: Computadora[] = [];
  imageBaseUrl = environment.url;
  idLaboratorio = 0;
  nombreLaboratorio = '';
  cargado = false;

  constructor(
    private route: ActivatedRoute,
    private laboratorioService: LaboratorioService,
    private computadorasService: ComputadorasService,
    private dialogService: DialogService,
  ) {}

  ngOnInit(): void {
    this.idLaboratorio = Number(this.route.snapshot.params['id']);
    // El nombre es solo el título. Si el laboratorio no existe, el error lo avisa cargarComputadoras
    // (la API responde 404 en los dos pedidos), así no se abren dos diálogos iguales.
    this.laboratorioService.getLaboratorio(this.idLaboratorio).subscribe({
      next: (laboratorio) => (this.nombreLaboratorio = laboratorio?.nombreLaboratorio ?? ''),
      error: () => (this.nombreLaboratorio = ''),
    });
    this.cargarComputadoras();
  }

  cargarComputadoras(): void {
    this.laboratorioService.getComputadorasByLaboratorioId(this.idLaboratorio).subscribe({
      next: (computadoras) => {
        this.computadoras = computadoras ?? [];
        this.cargado = true;
      },
      error: (err) => this.dialogService.errorGenerico(err),
    });
  }

  // Handler del @Output eliminar de la card: borra y recarga la lista.
  borrarComputadora(id: number): void {
    this.computadorasService.eliminarComputadora(id).subscribe({
      next: () => this.cargarComputadoras(),
      error: (err) => this.dialogService.errorGenerico(err),
    });
  }
}
