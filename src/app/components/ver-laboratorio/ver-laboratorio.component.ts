import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Computadora } from 'src/app/model/Computadora';
import { LaboratorioService } from 'src/app/services/laboratorios.service';
import { environment } from 'src/environment/environment';

@Component({
  selector: 'app-ver-laboratorio',
  templateUrl: './ver-laboratorio.component.html',
  styleUrls: ['./ver-laboratorio.component.css'],
})
export class VerLaboratorioComponent implements OnInit {
  @Input() computadoras: Computadora[] = [];

  imageBaseUrl = environment.url;

  constructor(
    private route: ActivatedRoute,
    private laboratorioService: LaboratorioService,
  ) {}

  ngOnInit(): void {
    const idLaboratorio = this.route.snapshot.params['id'];
    this.laboratorioService
      .getComputadorasByLaboratorioId(idLaboratorio)
      .subscribe(
        (computadoras) => {
          if (computadoras != null) {
            this.computadoras = computadoras;
          }
        },
        (error) => {
          console.log(error);
        },
      );
  }
}
