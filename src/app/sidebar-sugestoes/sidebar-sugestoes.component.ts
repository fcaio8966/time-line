import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar-sugestoes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sidebar-sugestoes.component.html',
  styleUrls: ['./sidebar-sugestoes.component.css']
})
export class SidebarSugestoesComponent {
  sugestoes = [
    { nome: 'João Silva', foto: 'https://via.placeholder.com/40' },
    { nome: 'Maria Oliveira', foto: 'https://via.placeholder.com/40' },
    { nome: 'Tech Store', foto: 'https://via.placeholder.com/40' }
  ];
}
