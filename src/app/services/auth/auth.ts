import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { API_URL } from '../../env/env';

@Injectable({
  providedIn: 'root'
})
export class Auth {

  private apiUrl = API_URL; 
  private currentUserSubject: BehaviorSubject<any>;
  public currentUser: Observable<any>;

  constructor(private http: HttpClient) {
    const savedUser = localStorage.getItem('currentUser');
    this.currentUserSubject = new BehaviorSubject<any>(savedUser ? JSON.parse(savedUser) : null);
    this.currentUser = this.currentUserSubject.asObservable();
  }

  // Permet d’accéder facilement à l’utilisateur actuel
  public get currentUserValue() {
    return this.currentUserSubject.value;
  }

  // ✅ Inscription
  register(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, data);
  }

  // ✅ Connexion
  login(credentials: { email: string; mot_de_passe: string }): Observable<any> {
    return this.http.post<{ access_token: string; user: any }>(`${this.apiUrl}/login`, credentials).pipe(
      tap((response) => {
        if (response.access_token) {
          // Stocker le token et l'utilisateur dans le localStorage
          localStorage.setItem('token', response.access_token);
          localStorage.setItem('currentUser', JSON.stringify(response.user));

          // Mettre à jour le BehaviorSubject pour que tous les abonnés soient notifiés
          this.currentUserSubject.next(response.user);
        }
      })
    );
  }

  // ✅ Déconnexion
  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
  }

  // ✅ Vérifie si un utilisateur est connecté
  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  // ✅ Récupère le token d’authentification
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  // ✅ Récupère les infos du user connecté
  getUser(): any {
    return this.currentUserValue; // ✅ utilise le BehaviorSubject pour rester synchro
  }

  // ✅ Exemple : route protégée (profile)
  getProfile(): Observable<any> {
    const token = this.getToken();
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return this.http.get(`${this.apiUrl}/user`, { headers });
  }
}
