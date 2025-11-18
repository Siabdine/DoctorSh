import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../../services/auth/auth';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-login',
  standalone: true,
  imports:[ReactiveFormsModule, CommonModule,],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login implements OnInit {

  loginForm!: FormGroup;
  isLoading = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private auth: Auth,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      login: ['', Validators.required],  // email ou téléphone
      mot_de_passe: ['', Validators.required]
    });
  }

  onSubmit(): void {
  if (this.loginForm.invalid) {
    this.errorMessage = 'Veuillez remplir tous les champs.';
    return;
  }

  this.isLoading = true;
  this.errorMessage = '';

  const formData = {
    email: this.loginForm.value.login,       // map login → email
    mot_de_passe: this.loginForm.value.mot_de_passe
  };

  this.auth.login(formData).subscribe({
    next: (response: any) => {
      // stocker token JWT
      localStorage.setItem('token', response.access_token); // ✅ access_token
      localStorage.setItem('currentUser', JSON.stringify(response.user));

      // rediriger vers dashboard
      this.router.navigate(['user/page/dashboard']);
      this.isLoading = false;
    },
    error: (error: any) => {
      this.errorMessage = error?.error?.message || 'Erreur de connexion';
      this.isLoading = false;
    }
  });
}


  goToRegister(): void {
    this.router.navigate(['/register']);
  }
}
