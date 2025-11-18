// 2. PAGE PROFIL - profile.component.ts
// ============================================

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.html'
})
export class Profile {
  profileData = {
    firstName: 'Marie',
    lastName: 'Dubois',
    email: 'marie.dubois@email.com',
    phone: '+229 97 12 34 56',
    dateOfBirth: '1990-05-15',
    address: 'Cotonou, Bénin',
    bloodType: 'A+',
    allergies: 'Pénicilline',
    emergencyContact: 'Jean Dubois - +229 97 65 43 21'
  };

  selectedFile: File | null = null;
  previewUrl: string | null = null;

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
    if (this.selectedFile) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.previewUrl = e.target.result;
      };
      reader.readAsDataURL(this.selectedFile);
    }
  }

  saveProfile() {
    console.log('Profil sauvegardé:', this.profileData);
    alert('Profil mis à jour avec succès!');
  }
}

