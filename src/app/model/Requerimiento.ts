import { EstadoRequerimiento, TipoReserva } from './tipos';

export interface Requerimiento {
  idRequerimiento: number | null;
  tipoRequerimiento: string;
  tipoReserva: TipoReserva | '';
  materia: string;
  estado: EstadoRequerimiento | '';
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
  // Vienen en el listado (join en la consulta).
  nombreDocente?: string;
  apellidoDocente?: string;
  nombreLaboratorio?: string | null;
  // Vienen en el detalle (GET /:id).
  docente?: { legajo: string; nombre: string; apellido: string; email: string };
  laboratorio?: { idLaboratorio: number; nombreLaboratorio: string } | null;
}
