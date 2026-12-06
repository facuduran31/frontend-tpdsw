import { TipoUsuario } from './tipos';

export interface Docente {
  legajo: string;
  nombre: string;
  apellido: string;
  email: string;
  tipoUsuario: TipoUsuario;
  // Solo se manda al crear o al cambiarla; la API nunca la devuelve.
  password?: string;
}
