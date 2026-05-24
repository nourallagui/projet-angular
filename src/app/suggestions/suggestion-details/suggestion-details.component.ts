import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Suggestion } from '../../models/suggestion';
import { SuggestionService } from '../../services/suggestion.service';

@Component({
  selector: 'app-suggestion-details',
  templateUrl: './suggestion-details.component.html',
  styleUrl: './suggestion-details.component.css'
})
export class SuggestionDetailsComponent implements OnInit {
  suggestion: Suggestion | null = null;
  isLoading: boolean = true;
  errorMessage: string = '';
  isFavorite: boolean = false;

  // Fallback static list (matching the ones in list-suggestion)
  staticSuggestions: Suggestion[] = [
    {
      id: 'static-1',
      titre: 'Création d’un FabLab communautaire',
      description: 'Mettre en place un espace de fabrication numérique partagé équipé d’imprimantes 3D, découpeuses laser et matériel électronique pour tous.',
      categorie: 'Technologie',
      date: '2026-05-01',
      statut: 'approuvee',
      nbLikes: 42
    },
    {
      id: 'static-2',
      titre: 'Potager urbain partagé',
      description: 'Aménager un espace vert collaboratif sur les toits de la mairie pour sensibiliser à la permaculture et cultiver des légumes de saison.',
      categorie: 'Environnement',
      date: '2026-05-04',
      statut: 'en attente',
      nbLikes: 19
    },
    {
      id: 'static-3',
      titre: 'Rénovation de la bibliothèque de quartier',
      description: 'Moderniser les espaces de lecture, rafraîchir les peintures et installer un coin café pour rendre la bibliothèque municipale plus vivante.',
      categorie: 'Loisirs',
      date: '2026-05-12',
      statut: 'refusee',
      nbLikes: 5
    },
    {
      id: 'static-4',
      titre: 'Ateliers de codage gratuits pour enfants',
      description: 'Initier les enfants de 8 à 12 ans à la programmation informatique avec Scratch et de petits robots éducatifs durant les vacances scolaires.',
      categorie: 'Éducation',
      date: '2026-05-15',
      statut: 'approuvee',
      nbLikes: 33
    }
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private suggestionService: SuggestionService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadSuggestion(id);
    } else {
      this.errorMessage = "Identifiant de suggestion invalide.";
      this.isLoading = false;
    }
  }

  loadSuggestion(id: string): void {
    this.isLoading = true;
    this.suggestionService.getById(id).subscribe({
      next: (data) => {
        this.suggestion = data;
        this.isLoading = false;
        this.checkIfFavorite();
      },
      error: (err) => {
        console.warn('API non disponible pour charger le détail. Recherche dans le fallback statique.', err);
        // Fallback search
        const found = this.staticSuggestions.find(s => s.id === id);
        if (found) {
          this.suggestion = { ...found };
        } else {
          this.errorMessage = "Suggestion introuvable.";
        }
        this.isLoading = false;
        this.checkIfFavorite();
      }
    });
  }

  // Like action from detail screen
  like(): void {
    if (!this.suggestion || this.suggestion.statut === 'refusee') return;

    const newLikes = this.suggestion.nbLikes + 1;
    this.suggestionService.updateLikes(this.suggestion.id, newLikes).subscribe({
      next: (updated) => {
        if (this.suggestion) this.suggestion.nbLikes = updated.nbLikes;
      },
      error: () => {
        // Fallback offline like
        if (this.suggestion) this.suggestion.nbLikes++;
      }
    });
  }

  // Favorite actions from detail screen
  checkIfFavorite(): void {
    if (!this.suggestion) return;
    const storedFavs = localStorage.getItem('favorites');
    if (storedFavs) {
      const favs: string[] = JSON.parse(storedFavs);
      this.isFavorite = favs.includes(this.suggestion.id);
    }
  }

  toggleFavorite(): void {
    if (!this.suggestion || this.suggestion.statut === 'refusee') return;

    const storedFavs = localStorage.getItem('favorites') || '[]';
    const favs: string[] = JSON.parse(storedFavs);
    const idx = favs.indexOf(this.suggestion.id);

    if (idx > -1) {
      favs.splice(idx, 1);
      this.isFavorite = false;
    } else {
      favs.push(this.suggestion.id);
      this.isFavorite = true;
    }
    localStorage.setItem('favorites', JSON.stringify(favs));
  }

  goBack(): void {
    this.router.navigate(['/listSuggestion']);
  }
}
