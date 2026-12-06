import { Component, EventEmitter, Input, Output } from '@angular/core';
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
  // El padre es quien borra: la card solo avisa qué id se confirmó eliminar.
  @Output() eliminar = new EventEmitter<number>();

  constructor(private dialogService: DialogService) {}

  async borrarComputadora(id: number) {
    const confirmado = await this.dialogService.confirm(
      '¿Seguro que desea eliminar la computadora?',
    );
    if (confirmado) {
      this.eliminar.emit(id);
    }
  }
}
