import { Component, Input, OnInit } from '@angular/core';
import { Computadora } from 'src/app/model/Computadora';
import { ComputadorasService } from 'src/app/services/computadoras.service';
import { DialogService } from 'src/app/services/dialog.service';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.css'],
})
export class CardComponent {
  @Input() id: number = 0;
  @Input() titulo: string = '';
  @Input() descripciones: string[] = [];
  @Input() imagen: string = '';
  @Input() isEditable: boolean = true;

  constructor(
    private dialogService: DialogService,
    private computadoraService: ComputadorasService,
  ) {}

  async borrarComputadora(id: number) {
    const confirmado = await this.dialogService.confirm(
      '¿Seguro que desea eliminar la computadora?',
    );
    if (confirmado) {
      this.computadoraService.eliminarComputadora(id).subscribe(() => {
        window.location.reload();
      });
    }
  }

  openModal(id: any) {
    this.borrarComputadora(id);
  }
}
