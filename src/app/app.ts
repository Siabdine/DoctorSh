import { Component, signal } from '@angular/core';
import { Router, RouterOutlet, NavigationEnd } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms'; // <-- important
import { Navbar } from './components/navbar/navbar';
import { Footer } from './components/footer/footer';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';
import { Layout } from './components/layout/layout';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  imports: [CommonModule, Navbar, Footer, RouterOutlet,
  HttpClientModule,],
})
export class App {
  showLayout = signal(true); // signal pour afficher navbar/footer

  constructor(private router: Router) {
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(event => {
        const hiddenRoutes = ['/user/page/dashboard','/user/page/profile','/user/page/documents','/user/page/chatbot','/user/page/appointments','/user/page/doctors','/user/page','dashboard-admin' ];
        this.showLayout.set(!hiddenRoutes.includes(event.urlAfterRedirects));
      });
  }
}
