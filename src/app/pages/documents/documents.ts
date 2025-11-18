import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-documents',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './documents.html'
})
export class Documents {
  documents = [
    { id: 1, name: 'Ordonnance - Dr. Martin', type: 'PDF', date: '2025-11-05', size: '245 KB', category: 'Ordonnances' },
    { id: 2, name: 'Résultats analyses sanguines', type: 'PDF', date: '2025-11-01', size: '1.2 MB', category: 'Résultats' },
    { id: 3, name: 'Radiographie thoracique', type: 'Image', date: '2025-10-28', size: '3.5 MB', category: 'Imagerie' },
    { id: 4, name: 'Compte-rendu consultation', type: 'PDF', date: '2025-10-25', size: '180 KB', category: 'Rapports' },
    { id: 5, name: 'Certificat médical', type: 'PDF', date: '2025-10-20', size: '95 KB', category: 'Certificats' }
  ];

  categories = ['Tous', 'Ordonnances', 'Résultats', 'Imagerie', 'Rapports', 'Certificats'];
  selectedCategory = 'Tous';

  get filteredDocuments() {
    if (this.selectedCategory === 'Tous') {
      return this.documents;
    }
    return this.documents.filter(doc => doc.category === this.selectedCategory);
  }

  downloadDocument(doc: any) {
    alert(`Téléchargement de: ${doc.name}`);
  }

  viewDocument(doc: any) {
    alert(`Ouverture de: ${doc.name}`);
  }

  getIconForType(type: string): string {
    if (type === 'PDF') {
      return '📄';
    } else if (type === 'Image') {
      return '🖼️';
    }
    return '📁';
  }
}
