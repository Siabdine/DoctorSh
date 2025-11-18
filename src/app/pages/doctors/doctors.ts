import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-doctors',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './doctors.html'
})
export class Doctors {
  searchTerm = '';
  selectedSpecialty = '';
  selectedDoctor: any = null;

  specialties = ['Tous', 'Cardiologie', 'Pédiatrie', 'Dermatologie', 'Généraliste', 'Orthopédie'];

  doctors = [
    {
      id: 1,
      name: 'Dr. Jean Martin',
      specialty: 'Cardiologie',
      experience: '15 ans',
      rating: 4.8,
      reviews: 127,
      availability: 'Disponible',
      image: 'JM',
      description: 'Spécialiste en cardiologie interventionnelle avec une expertise en électrophysiologie.',
      education: 'Université de Paris - Cardiologue certifié',
      languages: ['Français', 'Anglais']
    },
    {
      id: 2,
      name: 'Dr. Sophie Bernard',
      specialty: 'Généraliste',
      experience: '10 ans',
      rating: 4.9,
      reviews: 203,
      availability: 'Disponible',
      image: 'SB',
      description: 'Médecin généraliste passionnée par la médecine préventive et le suivi familial.',
      education: 'Université de Lyon - Médecine générale',
      languages: ['Français', 'Anglais', 'Espagnol']
    },
    {
      id: 3,
      name: 'Dr. Pierre Dubois',
      specialty: 'Dermatologie',
      experience: '12 ans',
      rating: 4.7,
      reviews: 98,
      availability: 'Occupé',
      image: 'PD',
      description: 'Expert en dermatologie esthétique et traitement des affections cutanées.',
      education: 'Université de Bordeaux - Dermatologue',
      languages: ['Français']
    },
    {
      id: 4,
      name: 'Dr. Marie Leroy',
      specialty: 'Pédiatrie',
      experience: '8 ans',
      rating: 5.0,
      reviews: 156,
      availability: 'Disponible',
      image: 'ML',
      description: 'Pédiatre dévouée spécialisée dans le développement de l\'enfant.',
      education: 'Université de Lille - Pédiatrie',
      languages: ['Français', 'Anglais']
    },
    {
      id: 5,
      name: 'Dr. Ahmed Hassan',
      specialty: 'Orthopédie',
      experience: '20 ans',
      rating: 4.6,
      reviews: 89,
      availability: 'Disponible',
      image: 'AH',
      description: 'Chirurgien orthopédiste spécialisé en traumatologie sportive.',
      education: 'Université de Marseille - Orthopédie',
      languages: ['Français', 'Anglais', 'Arabe']
    }
  ];

  get filteredDoctors() {
    return this.doctors.filter(doc => {
      const matchesSearch = doc.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                          doc.specialty.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesSpecialty = !this.selectedSpecialty || this.selectedSpecialty === 'Tous' || 
                               doc.specialty === this.selectedSpecialty;
      return matchesSearch && matchesSpecialty;
    });
  }

  viewDoctorDetails(doctor: any) {
    this.selectedDoctor = doctor;
  }

  closeDetails() {
    this.selectedDoctor = null;
  }

  bookAppointment(doctor: any) {
    alert(`Redirection vers la prise de RDV avec ${doctor.name}`);
  }
}