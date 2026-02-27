import { Component } from '@angular/core';
import { CursoService } from '../../services/curso.services';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cursos',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './cursos.html',
  styleUrls: ['./cursos.css'],
})
export class Cursos {

  nombre = '';
  duracion = 0;
  nivel: 'Basico' | 'Intermedio' | 'Avanzado' = 'Basico';
  activo = true;

  constructor(private cursoService: CursoService) {}

  registrarCurso() {
    const nuevoCurso = {
      nombre: this.nombre,
      duracion: this.duracion,
      nivel: this.nivel,
      activo: this.activo,
    };

    this.cursoService.agregarCurso(nuevoCurso);

    this.nombre = '';
    this.duracion = 0;
    this.nivel = 'Basico';
    this.activo = true;
  }
}