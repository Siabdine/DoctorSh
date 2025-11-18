import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Auth } from '../../services/auth/auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class Register implements OnInit {

  registerForm!: FormGroup;
  isLoading = false;
  errorMessage = '';
  successMessage = '';

  specialites = [
    { id: 1, nom: 'Cardiologie' },
    { id: 2, nom: 'Dermatologie' },
    { id: 3, nom: 'Pédiatrie' },
    { id: 4, nom: 'Médecine générale' }
  ];

  constructor(
    private fb: FormBuilder,
    private auth: Auth,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.registerForm = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telephone: ['', [Validators.required, Validators.pattern(/^[0-9+\s-]+$/)]],
      mot_de_passe: ['', [Validators.required, Validators.minLength(6)]],
      mot_de_passe_confirmation: ['', Validators.required],
      date_naissance: [''],
      role: ['Patient', Validators.required],
      specialite_id: ['']
    }, { validators: this.passwordMatchValidator });

    // Adapter les champs selon le rôle
    this.registerForm.get('role')?.valueChanges.subscribe(role => {
      this.updateValidators(role);
    });
  }

  /** Vérifie que les mots de passe correspondent */
  passwordMatchValidator(form: FormGroup) {
    const password = form.get('mot_de_passe')?.value;
    const confirmPassword = form.get('mot_de_passe_confirmation')?.value;
    return password && confirmPassword && password !== confirmPassword
      ? { passwordMismatch: true }
      : null;
  }

  /** Change les validations selon le rôle choisi */
  updateValidators(role: string) {
    const dateNaissance = this.registerForm.get('date_naissance');
    const specialiteId = this.registerForm.get('specialite_id');

    if (role === 'Patient') {
      dateNaissance?.setValidators([Validators.required]);
      specialiteId?.clearValidators();
      specialiteId?.setValue('');
    } else if (role === 'Medecin') {
      specialiteId?.setValidators([Validators.required]);
      dateNaissance?.clearValidators();
      dateNaissance?.setValue('');
    } else {
      dateNaissance?.clearValidators();
      specialiteId?.clearValidators();
      dateNaissance?.setValue('');
      specialiteId?.setValue('');
    }

    dateNaissance?.updateValueAndValidity();
    specialiteId?.updateValueAndValidity();
  }

  /** Soumission du formulaire */
  onSubmit(): void {
    if (this.registerForm.invalid) {
      this.errorMessage = 'Veuillez remplir correctement tous les champs obligatoires.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    const formData = { ...this.registerForm.value };
    delete formData.mot_de_passe_confirmation; // supprime le champ confirm avant envoi

    this.auth.register(formData).subscribe({
      next: (response: any) => {
        this.successMessage = response.message || 'Inscription réussie ! Redirection...';
        this.isLoading = false;
        setTimeout(() => this.router.navigate(['/login']), 1500);
      },
      error: (error: any) => {
        console.error(error);
        this.errorMessage = error.error?.message || 'Erreur lors de l’inscription.';
        this.isLoading = false;
      }
    });
  }

  /** Redirige vers la page de connexion */
  goToLogin(): void {
    this.router.navigate(['/login']);
  }
}
