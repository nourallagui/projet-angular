import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Suggestion } from '../models/suggestion';

@Injectable({
  providedIn: 'root'
})
export class SuggestionService {
  private apiUrl = 'http://localhost:3000/suggestions';

  constructor(private http: HttpClient) {}

  // GET all suggestions
  getAll(): Observable<Suggestion[]> {
    return this.http.get<Suggestion[]>(this.apiUrl);
  }

  // GET suggestion by ID
  getById(id: string): Observable<Suggestion> {
    return this.http.get<Suggestion>(`${this.apiUrl}/${id}`);
  }

  // POST add suggestion
  add(suggestion: Omit<Suggestion, 'id'>): Observable<Suggestion> {
    return this.http.post<Suggestion>(this.apiUrl, suggestion);
  }

  // PUT update suggestion
  update(id: string, suggestion: Suggestion): Observable<Suggestion> {
    return this.http.put<Suggestion>(`${this.apiUrl}/${id}`, suggestion);
  }

  // DELETE suggestion
  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // PATCH update nbLikes
  updateLikes(id: string, nbLikes: number): Observable<Suggestion> {
    return this.http.patch<Suggestion>(`${this.apiUrl}/${id}`, { nbLikes });
  }
}
