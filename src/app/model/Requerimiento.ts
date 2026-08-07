export interface Requerimiento {
  idRequerimiento: number | null;
  tipoRequerimiento: string;
  tipoReserva: string;
  materia: string;
  estado: string;
  comentarioEncargado: string;
  legajoEncargado: string | null;
  legajoDocente: string | null;
  hdmi: boolean;
  proyector: boolean;
  zapatilla: boolean;
  vga: boolean;
  mouse: boolean;
  idLaboratorio: number | null;
  descripcion: string;
  fechaInicio: string | null;
  fechaFin: string | null;
  horaInicio: string | null;
  horaFin: string | null;
  docente: string;
}
