import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Computadora } from 'src/app/model/Computadora';
import { ArchivosService } from 'src/app/services/archivos.service';
import { ComputadorasService } from 'src/app/services/computadoras.service';
import { DialogService } from 'src/app/services/dialog.service';
import { environment } from 'src/environment/environment';

@Component({
  selector: 'app-add-computadora',
  templateUrl: './add-computadora.component.html',
  styleUrls: ['./add-computadora.component.css'],
})
export class AddComputadoraComponent implements OnInit {
  computadora: Computadora = {
    idComputadora: 0,
    imagen: null,
    procesador: '',
    descripcionRam: '',
    descripcionAlmacenamiento: '',
    laboratorioIdLaboratorio: 0,
  };

  // Archivo elegido en el input; si no se eligió ninguno queda en null y no se sube nada.
  archivo: File | null = null;

  isEdit: boolean = false;

  // Mientras se espera la respuesta de la API el botón queda deshabilitado (evita el doble envío)
  guardando: boolean = false;

  imgURL: string = 'assets/img/noimage.jpg';

  constructor(
    private computadorasService: ComputadorasService,
    private archivosService: ArchivosService,
    private route: ActivatedRoute,
    private dialogService: DialogService,
    private router: Router,
  ) {}

  openComputadoraGuardadoModal(isEdit: boolean): void {
    const mensaje = isEdit
      ? 'Se ha editado con éxito la computadora'
      : 'Se ha creado con éxito la computadora';
    this.dialogService.alert(mensaje, isEdit ? 'Edición completa' : 'Carga completa').then(() => {
      this.router.navigate(['/laboratorios/' + this.route.snapshot.params['id']]);
    });
  }

  ngOnInit(): void {
    this.computadora.laboratorioIdLaboratorio = Number(this.route.snapshot.params['id']);

    const idComputadora = this.route.snapshot.params['idComputadora'];
    if (idComputadora) {
      this.isEdit = true;
      this.loadComputadora(Number(idComputadora));
    }
  }

  private loadComputadora(idComputadora: number) {
    this.computadorasService.getComputadora(idComputadora).subscribe({
      next: (computadora) => {
        if (computadora != null) {
          this.computadora = computadora;
          if (this.computadora.imagen) {
            this.imgURL = environment.url + '/' + this.computadora.imagen;
          }
        }
      },
      error: (err) => this.dialogService.errorGenerico(err),
    });
  }

  // Se llama con (change) del input file: guarda el archivo y muestra una vista previa.
  selectImage(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.archivo = input.files[0];
      const reader = new FileReader();
      reader.onload = () => (this.imgURL = reader.result as string);
      reader.readAsDataURL(this.archivo);
    }
  }

  // idImagenNueva: la imagen recién subida para esta computadora, si hay una.
  // imagenAnterior: la ruta que tenía antes, para dejarla como estaba si el guardado falla.
  guardarComputadora(idImagenNueva: number | null = null, imagenAnterior: string | null = null): void {
    this.computadorasService.guardarComputadora(this.computadora, this.isEdit).subscribe({
      next: () => this.openComputadoraGuardadoModal(this.isEdit),
      error: (err) => {
        this.guardando = false;
        // La imagen ya se había subido pero la computadora no se guardó: se borra para no dejarla huérfana
        if (idImagenNueva !== null) {
          this.archivosService.eliminarImagen(idImagenNueva).subscribe();
          this.computadora.imagen = imagenAnterior;
        }
        this.dialogService.errorGenerico(err);
      },
    });
  }

  onSubmit(): void {
    this.guardando = true;
    if (!this.archivo) {
      this.guardarComputadora();
      return;
    }
    // Primero se sube la imagen; si falla no se guarda la computadora.
    // La imagen que tenía antes (al editar) la borra la API cuando la computadora se guarda con la nueva.
    this.archivosService.subirImagen(this.archivo).subscribe({
      next: (respuesta) => {
        const imagenAnterior = this.computadora.imagen;
        this.computadora.imagen = respuesta.imagen;
        this.guardarComputadora(respuesta.id, imagenAnterior);
      },
      error: (err) => {
        this.guardando = false;
        this.dialogService.errorGenerico(err);
      },
    });
  }
}
