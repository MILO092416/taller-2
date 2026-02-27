import { Injectable } from '@angular/core';

export interface Curso {
  nombre: string;
  duracion: number;
  nivel: 'Basico' | 'Intermedio' | 'Avanzado';
  activo: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class CursoService {

  private _cursos: Curso[] = [];

  get cursos() {
    return this._cursos;
  }

  agregarCurso(curso: Curso) {
    this._cursos.push(curso);
  }

  activarCurso(index: number) {
    this._cursos[index].activo = true;
  }

  desactivarCurso(index: number) {
    this._cursos[index].activo = false;
  }

  eliminarCurso(index: number) {
    this._cursos.splice(index, 1);
  }
}

