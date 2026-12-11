import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MaquinaVirtual } from 'src/app/model/MaquinaVirtual';
import { MaquinasVirtualesService } from 'src/app/services/maquinas-virtuales.service';
import { DialogService } from 'src/app/services/dialog.service';

@Component({
  selector: 'app-add-maquina-virtual',
  templateUrl: './add-maquina-virtual.component.html',
  styleUrls: ['./add-maquina-virtual.component.css'],
})
export class AddMaquinaVirtualComponent implements OnInit {
  maquinaVirtual: MaquinaVirtual = {
    idMaquinaVirtual: -1,
    sistemaOperativo: '',
    materias: '',
    programas: '',
  };

  isEdit: boolean = false;

  // Mientras se espera la respuesta de la API el botón queda deshabilitado (evita el doble envío)
  guardando: boolean = false;

  constructor(
    private maquinasService: MaquinasVirtualesService,
    private route: ActivatedRoute,
    private dialogService: DialogService,
    private router: Router,
  ) {}

  openMaquinaGuardadaModal(isEdit: boolean): void {
    const mensaje = isEdit
      ? 'Se ha editado con éxito la máquina virtual'
      : 'Se ha creado con éxito la máquina virtual';
    this.dialogService.alert(mensaje, isEdit ? 'Edición completa' : 'Carga completa').then(() => {
      this.router.navigate(['/maquinasvirtuales']);
    });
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
      const idMaquinaVirtual = Number(routeSnapshot.params['id']);
      this.loadMaquinaVirtual(idMaquinaVirtual);
    }
  }

  private loadMaquinaVirtual(idMaquinaVirtual: number) {
    this.maquinasService.getMaquinaVirtual(idMaquinaVirtual).subscribe({
      next: (maquinaVirtual) => {
        if (maquinaVirtual != null) {
          this.maquinaVirtual = maquinaVirtual;
        }
      },
      error: (err) => this.dialogService.errorGenerico(err),
    });
  }

  onSubmit(): void {
    this.guardando = true;
    this.maquinasService
      .guardarMaquinaVirtual(this.maquinaVirtual, this.isEdit)
      .subscribe({
        next: () => this.openMaquinaGuardadaModal(this.isEdit),
        error: (err) => {
          this.guardando = false;
          this.dialogService.errorGenerico(err);
        },
      });
  }
}
