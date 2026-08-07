import { Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { firstValueFrom } from 'rxjs';
import { ConfirmDialogComponent } from '../components/confirm-dialog/confirm-dialog.component';

@Injectable({
  providedIn: 'root',
})
export class DialogService {
  constructor(private dialog: MatDialog) {}

  async alert(mensaje: string, titulo = 'Aviso'): Promise<void> {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: { titulo, mensaje, confirmar: false },
    });
    await firstValueFrom(dialogRef.afterClosed());
  }

  async confirm(
    mensaje: string,
    titulo = 'Confirme la acción antes de continuar.',
    textoBoton = 'Eliminar',
  ): Promise<boolean> {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: { titulo, mensaje, confirmar: true, textoBoton },
    });
    const resultado = await firstValueFrom(dialogRef.afterClosed());
    return resultado === true;
  }
}
