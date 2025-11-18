import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';

import { Auth } from '../../services/auth/auth';

@Component({
  selector: 'app-navbar',
  standalone : true,
  imports: [RouterModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar  {
  mobileMenuOpen = false;
  open = false;
  
  toggle() {
    this.open = !this.open;
  }
  


}
