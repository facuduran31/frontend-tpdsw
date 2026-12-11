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

  // Muestra el mensaje que mandó la API (o uno genérico) sin sacar al usuario de la pantalla.
  async errorGenerico(error?: any): Promise<void> {
    if (error?.status === 401) {
      return;
    }
    // Un 400 de validación trae el detalle por campo: se muestra un renglón por cada problema
    const errores: { campo: string; mensaje: string }[] = error?.error?.errores ?? [];
    if (errores.length > 0) {
      const renglones = errores.map((e) => '• ' + e.mensaje).join('\n');
      await this.alert(renglones, 'Revise el formulario');
      return;
    }
    await this.alert(
      error?.error?.mensaje ?? 'No se ha podido procesar la solicitud.',
      'Se ha producido un error',
    );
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
