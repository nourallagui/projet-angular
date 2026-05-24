import { Component, OnInit } from '@angular/core';
import { Suggestion } from '../../models/suggestion';
import { SuggestionService } from '../../services/suggestion.service';

@Component({
  selector: 'app-list-suggestion',
  templateUrl: './list-suggestion.component.html',
  styleUrl: './list-suggestion.component.css'
})
export class ListSuggestionComponent implements OnInit {
  // Static fallback list (Requirement 2)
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

  suggestions: Suggestion[] = [];
  favorites: string[] = []; // List of favorite suggestion IDs
  
  // Search & Filtering bound variables (Requirement 3 & 5)
  searchTerm: string = '';
  selectedCategory: string = '';
  categories: string[] = ['Technologie', 'Environnement', 'Santé', 'Éducation', 'Loisirs'];

  // Status state variables
  isUsingApi: boolean = false;
  apiError: boolean = false;

  constructor(private suggestionService: SuggestionService) {}

  ngOnInit(): void {
    this.loadFavorites();
    this.loadSuggestions();
  }

  // Load suggestions from Service API (Requirement 10)
  loadSuggestions(): void {
    this.suggestionService.getAll().subscribe({
      next: (data) => {
        this.suggestions = data;
        this.isUsingApi = true;
        this.apiError = false;
      },
      error: (err) => {
        console.warn('API backend non disponible. Utilisation de la liste statique.', err);
        this.suggestions = [...this.staticSuggestions];
        this.isUsingApi = false;
        this.apiError = true;
      }
    });
  }

  // Like a suggestion (Requirement 4)
  like(suggestion: Suggestion): void {
    if (suggestion.statut === 'refusee') return; // Cannot like refused suggestions

    const newLikes = suggestion.nbLikes + 1;
    
    if (this.isUsingApi) {
      this.suggestionService.updateLikes(suggestion.id, newLikes).subscribe({
        next: (updated) => {
          suggestion.nbLikes = updated.nbLikes;
        },
        error: (err) => {
          console.error('Erreur lors du like via API', err);
          suggestion.nbLikes++; // Fallback increment
        }
      });
    } else {
      // Local increment for static fallback
      suggestion.nbLikes++;
    }
  }

  // Favorites List management (Requirement 4)
  loadFavorites(): void {
    const storedFavs = localStorage.getItem('favorites');
    if (storedFavs) {
      this.favorites = JSON.parse(storedFavs);
    }
  }

  toggleFavorite(suggestion: Suggestion): void {
    if (suggestion.statut === 'refusee') return; // Cannot favorite refused suggestions

    const idx = this.favorites.indexOf(suggestion.id);
    if (idx > -1) {
      this.favorites.splice(idx, 1);
    } else {
      this.favorites.push(suggestion.id);
    }
    localStorage.setItem('favorites', JSON.stringify(this.favorites));
  }

  isFavorite(suggestion: Suggestion): boolean {
    return this.favorites.includes(suggestion.id);
  }

  // Delete a suggestion (Requirement 10)
  deleteSuggestion(id: string, event: Event): void {
    event.stopPropagation(); // Avoid navigating to details on card click
    
    if (confirm('Voulez-vous vraiment supprimer cette suggestion ?')) {
      if (this.isUsingApi) {
        this.suggestionService.delete(id).subscribe({
          next: () => {
            this.suggestions = this.suggestions.filter(s => s.id !== id);
            // Remove from favorites if deleted
            this.favorites = this.favorites.filter(favId => favId !== id);
            localStorage.setItem('favorites', JSON.stringify(this.favorites));
          },
          error: (err) => console.error('Erreur lors de la suppression', err)
        });
      } else {
        // Local delete for static fallback
        this.suggestions = this.suggestions.filter(s => s.id !== id);
        this.favorites = this.favorites.filter(favId => favId !== id);
        localStorage.setItem('favorites', JSON.stringify(this.favorites));
      }
    }
  }

  // Clean filters
  resetFilters(): void {
    this.searchTerm = '';
    this.selectedCategory = '';
  }

  // Reactive filtering logic
  get filteredSuggestions(): Suggestion[] {
    return this.suggestions.filter(s => {
      const matchesTitle = s.titre.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesCategory = this.selectedCategory === '' || s.categorie === this.selectedCategory;
      return matchesTitle && matchesCategory;
    });
  }

  // Get favorite suggestions for the sidebar
  get favoriteSuggestions(): Suggestion[] {
    return this.suggestions.filter(s => this.isFavorite(s));
  }
}
