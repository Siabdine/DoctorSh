// home.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

interface Service {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home {

    constructor(private router: Router) {}

  services: Service[] = [
    {
      icon: 'emergency',
      title: 'Urgences',
      description: 'Service d\'urgences disponible 24h/24 avec une équipe qualifiée'
    },
    {
      icon: 'cardiology',
      title: 'Cardiologie',
      description: 'Expertise en maladies cardiovasculaires avec équipements modernes'
    },
    {
      icon: 'pediatrics',
      title: 'Pédiatrie',
      description: 'Soins spécialisés pour enfants dans un environnement adapté'
    },
    {
      icon: 'radiology',
      title: 'Radiologie',
      description: 'Technologies d\'imagerie médicale de pointe'
    },
    {
      icon: 'surgery',
      title: 'Chirurgie',
      description: 'Interventions chirurgicales avec techniques minimalement invasives'
    },
    {
      icon: 'maternity',
      title: 'Maternité',
      description: 'Accompagnement complet de la grossesse à l\'accouchement'
    }
  ];

  stats = [
    { number: '15000+', label: 'Patients par an' },
    { number: '200+', label: 'Professionnels' },
    { number: '50+', label: 'Spécialités' },
    { number: '24/7', label: 'Disponibilité' }
  ];

  onBookAppointment(): void {
    console.log('Prise de rendez-vous');
  }

  onEmergency(): void {
    console.log('Urgences');
  }

  onViewServices(): void {
    console.log('Voir les services');
  }
  goOnLogin(){
    this.router.navigate(['/login'])
  }
}