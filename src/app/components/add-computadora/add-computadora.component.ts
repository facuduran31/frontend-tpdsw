import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Computadora } from 'src/app/model/Computadora';
import { ComputadorasService } from 'src/app/services/computadoras.service';
import { DialogService } from 'src/app/services/dialog.service';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environment/environment';

@Component({
  selector: 'app-add-computadora',
  templateUrl: './add-computadora.component.html',
  styleUrls: ['./add-computadora.component.css'],
})
export class AddComputadoraComponent implements OnInit {
  computadora: Computadora = {
    idComputadora: 0,
    imagen: '',
    procesador: '',
    descripcionRam: '',
    descripcionAlmacenamiento: '',
    laboratorio_idLaboratorio: 0,
  };

  images = '';

  isEdit: boolean = false;

  imgURL: string = '../../assets/img/noimage.jpg';

  constructor(
    private computadorasService: ComputadorasService,
    private route: ActivatedRoute,
    private dialogService: DialogService,
    private router: Router,
    private http: HttpClient,
  ) {}

  openComputadoraGuardadoModal(isEdit: boolean): void {
    const mensaje = isEdit
      ? 'Se ha editado con éxito el computadora'
      : 'Se ha creado con éxito el computadora';
    this.dialogService.alert(mensaje, isEdit ? 'Edición completa' : 'Carga completa').then(() => {
      this.router.navigate(['/laboratorios/' + this.route.snapshot.params['id']]);
    });
  }

  openErrorModal(): void {
    this.dialogService
      .alert('No se ha podido procesar la solicitud.', 'Se ha producido un error')
      .then(() => this.router.navigate(['']));
  }

  ngOnInit(): void {
    this.computadora.laboratorio_idLaboratorio = Number(
      this.route.snapshot.params['id'],
    );

    const routeSnapshot = this.route.snapshot;
    if (
      routeSnapshot.url.length > 0 &&
      routeSnapshot.url[2].path === 'editar'
    ) {
      this.isEdit = true;
    }

    if (this.isEdit) {
      const idComputadora = Number(routeSnapshot.url[3].path);
      this.loadComputadora(idComputadora);
    }
  }

  private loadComputadora(idComputadora: number) {
    this.computadorasService.getComputadora(idComputadora).subscribe(
      (computadora) => {
        if (computadora != null) {
          this.computadora = computadora;
          // Si hay una imagen cargada, mostrarla
          if (this.computadora.imagen) {
            this.imgURL = environment.url + '/' + this.computadora.imagen;
          }
        }
      },
      (error) => {
        console.error('Error al obtener el computadora:', error);
      },
    );
  }

  selectImage(event: any) {
    if (event.target.files.length > 0) {
      const file = event.target.files[0];
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event: any) => {
        this.imgURL = event.target.result;
      };
      this.images = file;
    }
  }

  guardarComputadora(): void {
    if (this.computadora != null) {
      this.computadorasService
        .guardarComputadora(this.computadora, this.isEdit)
        .subscribe(
          (response) => {
            this.openComputadoraGuardadoModal(this.isEdit);
          },
          (error) => {
            this.openErrorModal();
            console.log(error, this.computadora);
          },
        );
    }
  }

  onSubmit(): void {
    const formData = new FormData();
    formData.append('file', this.images);
    this.http.post(environment.url + '/file', formData).subscribe(
      (response: any) => {
        this.computadora.imagen = response;
        console.log(this.computadora);
        this.guardarComputadora();
      },
      (error) => {
        this.guardarComputadora();
        console.log(error);
      },
    );
  }
}
