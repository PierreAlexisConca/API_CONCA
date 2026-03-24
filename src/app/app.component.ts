import { Component, OnInit } from '@angular/core';
import { ApiService } from './services/api.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {

  titulo: string = 'Listado de Posts desde API';

  posts: any[] = [];
  error: string = '';

  // Paginación
  paginaActual: number = 1;
  itemsPorPagina: number = 5;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.cargarPosts();
  }

  cargarPosts() {
    this.apiService.getPosts().subscribe({
      next: (data: any) => {
        this.posts = data;
        this.error = '';
      },
      error: (err) => {
        console.error('Error al obtener datos de la API', err);
        this.error = 'No se pudieron cargar los datos 😢';
      }
    });
  }

  // 🔹 Calcula el total de páginas
  get totalPaginas(): number {
    return Math.ceil(this.posts.length / this.itemsPorPagina);
  }

  // 🔹 Devuelve solo los datos de la página actual
  
  get postsPaginados() {
    const inicio = (this.paginaActual - 1) * this.itemsPorPagina;
    return this.posts.slice(inicio, inicio + this.itemsPorPagina);
  }

  // 🔹 Avanza de página correctamente
siguientePagina() {
  console.log("CLICK SIGUIENTE"); // 👈 prueba

  if (this.paginaActual < this.totalPaginas) {
    this.paginaActual++;
  }
}
  // 🔹 Retrocede de página correctamente
  paginaAnterior() {
    if (this.paginaActual > 1) {
      this.paginaActual--;
    }
  }
}