import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Post {
  autor: string;
  fotoAutor: string;
  conteudo: string;
  imagem?: string;
}

@Component({
  selector: 'app-feed',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './feed.component.html',
  styleUrls: ['./feed.component.css']
})
export class FeedComponent {
  posts: Post[] = [
    {
      autor: 'Ana Souza',
      fotoAutor: 'https://via.placeholder.com/40',
      conteudo: 'Descobri esse novo produto incrível!',
      imagem: 'https://via.placeholder.com/600x300'
    },
    {
      autor: 'Carlos Pereira',
      fotoAutor: 'https://via.placeholder.com/40',
      conteudo: 'Recomendo muito essa loja, ótimo atendimento!',
      imagem: 'https://via.placeholder.com/600x300'
    }
  ];
}
