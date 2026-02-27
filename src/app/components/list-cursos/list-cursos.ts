import { Component } from '@angular/core';
import { CursoService } from '../../services/curso.services';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-list-cursos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './list-cursos.html',
  styleUrls: ['./list-cursos.css'],
})
export class ListCursos {

  constructor(public cursoService: CursoService) {}

}
