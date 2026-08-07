import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Laboratorio } from 'src/app/model/Laboratorio';
import { LaboratorioService } from 'src/app/services/laboratorios.service';
import { DialogService } from 'src/app/services/dialog.service';

@Component({
  selector: 'app-add-laboratorio',
  templateUrl: './add-laboratorio.component.html',
  styleUrls: ['./add-laboratorio.component.css'],
})
export class AddLaboratorioComponent implements OnInit {
  laboratorio: Laboratorio = {
    idLaboratorio: 0,
    nombreLaboratorio: '',
  };

  isEdit: boolean = false;

  constructor(
    private laboratoriosService: LaboratorioService,
    private route: ActivatedRoute,
    private dialogService: DialogService,
    private router: Router,
  ) {}

  openLaboratorioGuardadoModal(isEdit: boolean): void {
    const mensaje = isEdit
      ? 'Se ha editado con éxito el laboratorio'
      : 'Se ha creado con éxito el laboratorio';
    this.dialogService.alert(mensaje, isEdit ? 'Edición completa' : 'Carga completa').then(() => {
      this.router.navigate(['/laboratorios']);
      this.laboratorio.nombreLaboratorio = '';
    });
  }

  openErrorModal(): void {
    this.dialogService
      .alert('No se ha podido procesar la solicitud.', 'Se ha producido un error')
      .then(() => this.router.navigate(['']));
  }

  ngOnInit(): void {
    const routeSnapshot = this.route.snapshot;
    if (
      routeSnapshot.url.length > 0 &&
      routeSnapshot.url[1].path === 'editar'
    ) {
      this.isEdit = true;
    }

    if (this.isEdit) {
      const idLaboratorio = Number(routeSnapshot.params['id']);
      this.loadLaboratorio(idLaboratorio);
    }
  }

  private loadLaboratorio(idLaboratorio: number) {
    this.laboratoriosService.getLaboratorio(idLaboratorio).subscribe(
      (laboratorio) => {
        if (laboratorio != null) {
          this.laboratorio = laboratorio;
        }
      },
      (error) => {
        console.error('Error al obtener el laboratorio:', error);
      },
    );
  }

  onSubmit(): void {
    this.laboratoriosService
      .guardarLaboratorio(this.laboratorio, this.isEdit)
      .subscribe(
        (response) => {
          this.openLaboratorioGuardadoModal(this.isEdit);
        },
        (error) => {
          this.openErrorModal();
        },
      );
  }
}
