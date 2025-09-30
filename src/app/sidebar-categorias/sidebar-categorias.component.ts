import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar-categorias',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sidebar-categorias.component.html',
  styleUrls: ['./sidebar-categorias.component.css']
})
export class SidebarCategoriasComponent {
  categorias = ['Tecnologia', 'Moda', 'Esportes', 'Beleza', 'Decoração', 'Automotivo'];
}
