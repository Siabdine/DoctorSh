import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-appointments',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './appointments.html'
})
export class Appointments {
bookNewAppointment() {
throw new Error('Method not implemented.');
}
  showNewAppointment = false;
  
  appointments = [
    { id: 1, doctor: 'Dr. Jean Martin', specialty: 'Cardiologue', date: '2025-11-10', time: '10:00', status: 'Confirmé', type: 'Consultation' },
    { id: 2, doctor: 'Dr. Sophie Bernard', specialty: 'Généraliste', date: '2025-11-15', time: '14:30', status: 'En attente', type: 'Suivi' },
    { id: 3, doctor: 'Dr. Pierre Dubois', specialty: 'Dermatologue', date: '2025-10-28', time: '09:00', status: 'Terminé', type: 'Consultation' }
  ];

  newAppointment = {
    doctorId: '',
    date: '',
    time: '',
    reason: ''
  };

  doctors = [
    { id: '1', name: 'Dr. Jean Martin', specialty: 'Cardiologue' },
    { id: '2', name: 'Dr. Sophie Bernard', specialty: 'Généraliste' },
    { id: '3', name: 'Dr. Pierre Dubois', specialty: 'Dermatologue' },
    { id: '4', name: 'Dr. Marie Leroy', specialty: 'Pédiatre' }
  ];

  availableTimes = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'];
upcomingAppointments: any;

  bookAppointment() {
    console.log('Nouveau RDV:', this.newAppointment);
    alert('Rendez-vous demandé avec succès!');
    this.showNewAppointment = false;
    this.newAppointment = { doctorId: '', date: '', time: '', reason: '' };
  }

  cancelAppointment(id: number) {
    if (confirm('Êtes-vous sûr de vouloir annuler ce rendez-vous?')) {
      this.appointments = this.appointments.filter(apt => apt.id !== id);
      alert('Rendez-vous annulé');
    }
  }
}