// app.routes.ts
import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Services } from './pages/services/services';
import { Login } from './pages/login/login';
import { Apropos } from './pages/apropos/apropos';
import { Dashboard } from './pages/dashboard/dashboard';
import { Register } from './pages/register/register';
import { Profile } from './pages/profile/profile';
import { Appointments } from './pages/appointments/appointments';
import { Doctors } from './pages/doctors/doctors';
import { Chatbot } from './pages/chatbot/chatbot';
import { Documents } from './pages/documents/documents';
import { Layout } from './components/layout/layout';
import { Inscription } from './pages/inscription/inscription';  
import { AuthGuard } from '../../src/app/guards/auth-guard';
export const routes: Routes = [
  // Pages publiques
  {
    path: '',
    component: Home
  },
  {
    path: 'services',
    component: Services
  },
  {
    path: 'login',
    component: Login
  },
  {
    path: 'apropos',
    component: Apropos
  },
  {
    path: 'commencez',
    component: Register  // Page d'inscription pour les nouveaux utilisateurs
  },
  {
    path :'register',
    component:Register
  },
  {
    path :'inscription',
    component:Inscription
  },


  // Espace patient (Dashboard)

  {
    path: 'user/page',
    component: Layout,  // Mes documents médicaux
    canActivate: [AuthGuard],
    children: [
      {
        path: 'dashboard',
        component: Dashboard,
      },
      {
        path: 'profile',
        component: Profile  // Mon profil - Édition des informations + photo
      },
      {
        path: 'appointments',
        component: Appointments  // Prendre RDV et voir mes rendez-vous
      },
      {
        path: 'doctors',
        component: Doctors  // Voir tous les docteurs avec filtres
      },
      {
        path: 'chatbot',
        component: Chatbot  // Assistant santé ChatBot
      },
      {
        path: 'documents',
        component: Documents  // Mes documents médicaux
      },
    ]
  },
  // Redirection par défaut
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full'
  }
];