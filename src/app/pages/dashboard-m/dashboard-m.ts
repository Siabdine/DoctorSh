import { Component, OnInit } from '@angular/core';
import { Auth } from '../../services/auth/auth';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
    selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard-m.html',
  styleUrls: ['./dashboard-m.css']
})
export class DoctorDashboardComponent implements OnInit {
  currentUser: any;
  stats: any[] = [];
  todaysAppointments: any[] = [];
  recentActivities: any[] = [];

  constructor(private auth: Auth) {}

  ngOnInit() {
    this.currentUser = this.auth.getUser();

    // Stats pour médecin
    this.stats = [
      { label: 'Patients', value: this.currentUser.patients.length, color: 'indigo', icon: 'users' },
      { label: 'RDV Aujourd\'hui', value: this.currentUser.todaysAppointments.length, color: 'emerald', icon: 'calendar' },
      { label: 'Messages', value: this.currentUser.messages.length, color: 'yellow', icon: 'chat' },
      { label: 'RDV Confirmés', value: this.currentUser.confirmedAppointments.length, color: 'blue', icon: 'check' }
    ];

    this.todaysAppointments = this.currentUser.todaysAppointments;
    this.recentActivities = this.currentUser.recentActivities;
  }

  navigateTo(route: string) {
    // Logique de navigation
  }

  getIcon(name: string) {
    // Retourne le SVG ou icône correspondant
  }
}
