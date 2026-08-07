import { Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { ConfirmDialogComponent } from '../components/confirm-dialog/confirm-dialog.component';

@Injectable({
  providedIn: 'root',
})
export class DialogService {
  constructor(
    private dialog: MatDialog,
    private router: Router,
  ) {}

  async alert(mensaje: string, titulo = 'Aviso'): Promise<void> {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: { titulo, mensaje, confirmar: false },
    });
    await firstValueFrom(dialogRef.afterClosed());
  }

  async errorGenerico(error?: { status?: number }): Promise<void> {
    if (error?.status === 401) {
      return;
    }
    await this.alert('No se ha podido procesar la solicitud.', 'Se ha producido un error');
    this.router.navigate(['']);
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
