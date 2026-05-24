export interface Suggestion {
  id: string;
  titre: string;
  description: string;
  categorie: string;
  date: string;       // YYYY-MM-DD
  statut: string;     // 'en attente' | 'approuvee' | 'refusee'
  nbLikes: number;
}
