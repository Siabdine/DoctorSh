import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'; // 👈 1. Importer HttpClient
import { Observable } from 'rxjs'; // 👈 2. Importer Observable
import { map } from 'rxjs/operators'; // 👈 3. Importer l'opérateur 'map'
import { API_URL } from '../../env/env';

/**
 * Interface pour la charge utile de la requête
 * Correspond au JSON : { "message": "..." }
 */
interface ChatRequest {
  message: string;
}

/**
 * Interface pour la réponse du serveur
 * Correspond au JSON : { "reply": "..." }
 */
interface ChatResponse {
  reply: string;
}

@Injectable({
  providedIn: 'root',
})
export class Chatbot {
  // L'URL de votre API Laravel (basée sur votre contrôleur)
  // Assumons que votre route est '/api/ask'
  private chatApiUrl = `${API_URL}/chatbot/ask`;

  // 4. Injecter HttpClient dans le constructeur
  constructor(private http: HttpClient) {}

  /**
   * Envoie un message au backend du chatbot et retourne la réponse.
   * @param message Le message texte de l'utilisateur
   * @returns Un Observable contenant la chaîne de réponse de l'IA
   */
  public sendMessage(message: string): Observable<string> {
    // 5. Créer le corps de la requête
    const payload: ChatRequest = {
      message: message,
    };

    // 6. Effectuer la requête POST
    return this.http.post<ChatResponse>(this.chatApiUrl, payload).pipe(
      // 7. Extraire uniquement la propriété 'reply' de la réponse JSON
      map((response) => response.reply)
    );
  }
}