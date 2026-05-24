import { Component } from '@angular/core';

interface User {
  id: number;
  nom: string;
  email: string;
  role: string;
  avatar: string;
  nbContributions: number;
}

@Component({
  selector: 'app-list-users',
  templateUrl: './list-users.component.html',
  styleUrl: './list-users.component.css'
})
export class ListUsersComponent {
  users: User[] = [
    {
      id: 1,
      nom: 'Lily Zina',
      email: 'lily.zina@suggestify.tn',
      role: 'Responsable Innovation',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
      nbContributions: 14
    },
    {
      id: 2,
      nom: 'Sami Ben Ali',
      email: 'sami.benali@suggestify.tn',
      role: 'Développeur Fullstack',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
      nbContributions: 9
    },
    {
      id: 3,
      nom: 'Yazid Kordi',
      email: 'yazid.kordi@suggestify.tn',
      role: 'Chef de Produit UI/UX',
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150',
      nbContributions: 11
    },
    {
      id: 4,
      nom: 'Nour El-Houda',
      email: 'nour.houda@suggestify.tn',
      role: 'Administratrice Système',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
      nbContributions: 7
    }
  ];
}
