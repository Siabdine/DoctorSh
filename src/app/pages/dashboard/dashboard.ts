import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Auth } from '../../services/auth/auth';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard implements OnInit {
  activeRoute = 'dashboard';
  currentUser: any;


  stats = [
    { label: 'Consultations', value: '0', icon: 'calendar', color: 'emerald' },
    { label: 'Ordonnances', value: '3', icon: 'document', color: 'blue' },
    { label: 'Rapports', value: '8', icon: 'chart', color: 'purple' },
    { label: 'Messages', value: '12', icon: 'chat', color: 'orange' }
  ];

  upcomingAppointments = [
    { doctor: 'Dr. Jean Martin', specialty: 'Cardiologue', date: '2025-11-10', time: '10:00', status: 'Confirmé' },
    { doctor: 'Dr. Sophie Bernard', specialty: 'Généraliste', date: '2025-11-15', time: '14:30', status: 'En attente' }
  ];

  recentActivities = [
    { type: 'appointment', message: 'Consultation avec Dr. Martin confirmée', time: '2 heures', icon: 'check' },
    { type: 'prescription', message: 'Nouvelle ordonnance disponible', time: '1 jour', icon: 'document' },
    { type: 'message', message: 'Réponse du Dr. Bernard', time: '3 jours', icon: 'mail' }
  ];

  menuItems = [
    { label: 'Tableau de bord', route: 'dashboard', icon: this.getIcon('home') },
    { label: 'Mon Profil', route: 'profile', icon: this.getIcon('user') },
    { label: 'Prendre RDV', route: 'appointments', icon: this.getIcon('calendar') },
    { label: 'Nos Docteurs', route: 'doctors', icon: this.getIcon('users') },
    { label: 'ChatBot', route: 'chatbot', icon: this.getIcon('chat') },
    { label: 'Mes Documents', route: 'documents', icon: this.getIcon('folder') }
  ];
  sidebarOpen: any;
  isMobile: any;

  constructor(private router: Router, private auth: Auth) { }

  ngOnInit() {
    // Récupère l'utilisateur connecté
    this.currentUser = this.auth.getUser();
    this.auth.currentUser.subscribe(user => {
      this.currentUser = user;
    });
  }

  navigateTo(route: string) {
    this.activeRoute = route;
    this.router.navigate([`/${route}`]);
  }

  getIcon(type: string): string {
    const icons: any = {
      home: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>',
      user: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>',
      calendar: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>',
      users: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>',
      chat: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path></svg>',
      folder: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"></path></svg>',
      check: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>',
      document: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>',
      mail: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>'
    };
    return icons[type] || '';
  }

  logout() {
    this.router.navigate(['/login']);
  }
}
