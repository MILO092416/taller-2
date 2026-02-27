import { Component } from '@angular/core';
import { Cursos } from './components/cursos/cursos';
import { ListCursos } from './components/list-cursos/list-cursos';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Cursos, ListCursos],
  templateUrl: './app.html',
})
export class App {}